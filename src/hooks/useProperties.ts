import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { contractsService } from '@/services/contracts';

import { TypedContract, ContractRow } from '@/types/contract';

export interface Property {
  id: string; // Derived from address or latest contract ID
  address: string;
  postcode?: string;
  status: 'occupied' | 'vacant';
  image?: string; // Not currently persisted in contracts, placeholder
  contracts: any[];
}

export function useProperties() {
  const { user } = useAuth();
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchProperties = useCallback(async () => {
    if (!user?.id) return;
    
    try {
      setLoading(true);
      const { data: contracts } = await contractsService.getContracts(user.id);
      
      if (contracts) {
        // Group contracts by address to derive "Properties"
        const propMap = new Map<string, Property>();

        contracts.forEach((contract) => {
          const address = contract.property_address || 'Propriedade sem endereço';
          // Use address as unique key
          
          if (!propMap.has(address)) {
            // Try to extract details from JSON
            // We cast to TypedContract to access the typed JSON fields
            const typedContract = contract as unknown as TypedContract;
            const terms = typedContract.contract_terms;
            // @ts-ignore - propertyDetails is dynamic in JSON
            const details = (terms as any)?.propertyDetails;

            propMap.set(address, {
              id: contract.id, // Use one contract ID as anchor, or address
              address: address,
              postcode: details?.postalCode,
              status: 'vacant', // Default to vacant
              contracts: [],
            });
          }

          const prop = propMap.get(address)!;
          prop.contracts.push(contract);

          // If ANY contract for this address is active, the property is Occupied
          if (contract.status === 'active') {
            prop.status = 'occupied';
          }
        });

        setProperties(Array.from(propMap.values()));
      }
    } catch (err) {
      console.error('Failed to fetch properties:', err);
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  useEffect(() => {
    fetchProperties();
  }, [fetchProperties]);

  const addProperty = async (newProperty: { address: string; postcode?: string; status?: string; image?: string }) => {
    if (!user?.id) return;

    // To "Add a Property" without a dedicated table, we create a Draft Contract
    // This acts as a placeholder for the property.
    await contractsService.createContract({
      user_id: user.id,
      contract_type: 'habitacional', // Default
      status: 'draft',
      property_address: newProperty.address,
      contract_terms: {
        propertyDetails: {
          address: newProperty.address,
          postalCode: newProperty.postcode,
          typology: 'T2', // Default
        }
      }
    });
    
    // Refresh list
    await fetchProperties();
  };

  return {
    properties,
    loading,
    addProperty,
    refresh: fetchProperties
  };
}
