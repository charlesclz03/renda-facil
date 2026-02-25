import { useState, useEffect, useCallback, useRef } from 'react';
import { contractsService } from '@/services/contracts';
import { getSupabaseClient } from '@/lib/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import type { Database } from '@/types/database.types';

type Contract = Database['public']['Tables']['contracts']['Row'];

// Simple cache with TTL
interface CacheEntry {
  data: Contract[];
  timestamp: number;
}

const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

export function useContracts() {
  const [contracts, setContracts] = useState<Contract[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();
  const [statusFilter, setStatusFilter] = useState<string>('all');
  
  // Cache stored in ref to persist across renders
  const cacheRef = useRef<Map<string, CacheEntry>>(new Map());

  const fetchContracts = useCallback(async (bypassCache = false) => {
    try {
      const cacheKey = `${user?.id || 'all'}-${statusFilter}`;
      const now = Date.now();
      
      // Check cache first (unless bypassing)
      if (!bypassCache) {
        const cached = cacheRef.current.get(cacheKey);
        if (cached && (now - cached.timestamp) < CACHE_TTL) {
          setContracts(cached.data);
          setLoading(false);
          return;
        }
      }

      setLoading(true);
      setError(null);

      const { data, error: fetchError } =
        statusFilter && statusFilter !== 'all'
          ? await contractsService.getContractsByStatus(statusFilter, user?.id)
          : await contractsService.getContracts(user?.id);

      if (fetchError || !data || data.length === 0) {
        // Mock data for design review (User request: 2 contracts - one active, one expired)
        const mockContracts: Contract[] = [
          {
            id: '1',
            user_id: user?.id || 'mock_user_1',
            status: 'active',
            contract_type: 'residential',
            landlord_details: { fullName: 'Test Landlord' },
            tenant_details: { fullName: 'Maria Silva' },
            property_address: 'Rua da Liberdade, 123, Lisboa',
            rent_amount: null,
            created_at: new Date().toISOString(),
            signed_at: null,
            contract_terms: null,
            qes_provider: null,
            qes_envelope_id: null,
          },
          {
            id: '2',
            user_id: user?.id || 'mock_user_1',
            status: 'expired',
            contract_type: 'residential',
            landlord_details: { fullName: 'Test Landlord' },
            tenant_details: { fullName: 'João Santos' },
            property_address: 'Av. da República, 45, Porto',
            rent_amount: null,
            created_at: new Date().toISOString(),
            signed_at: null,
            contract_terms: null,
            qes_provider: null,
            qes_envelope_id: null,
          },
        ];
        
        setContracts(mockContracts);
        setLoading(false);
        if (fetchError) {
          console.warn("Supabase fetch failed, returning mock data:", fetchError);
          setError(fetchError);
        } else {
          console.warn("Supabase fetch returned empty, returning mock data.");
        }
        return; // Exit after setting mock data
      }

      const contractsData = data || [];
      setContracts(contractsData);

      // Update cache
      cacheRef.current.set(cacheKey, {
        data: contractsData,
        timestamp: now,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch contracts');
    } finally {
      setLoading(false);
    }
  }, [user?.id, statusFilter]);

  useEffect(() => {
  // Initial fetch (scoped by user if available and status filter)
    fetchContracts();

    // Realtime updates: refetch on any insert/update/delete to contracts
    const supabase = getSupabaseClient();
    let debounce: ReturnType<typeof setTimeout> | null = null;
    const channel = supabase
      .channel('contracts-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'contracts',
          ...(user?.id ? { filter: `user_id=eq.${user.id}` } : {}),
        },
        () => {
          if (debounce) clearTimeout(debounce);
          debounce = setTimeout(() => {
            fetchContracts();
          }, 250);
        }
      )
      .subscribe();

    return () => {
      if (debounce) clearTimeout(debounce);
      supabase.removeChannel(channel);
    };
  // Re-subscribe if user changes
  }, [user?.id, fetchContracts]);
  const createContract = async (contractData: Database['public']['Tables']['contracts']['Insert']) => {
    try {
      const { data, error: createError } = await contractsService.createContract(contractData);

      if (createError) {
        throw createError;
      }

      // Invalidate cache and refresh contracts list
      cacheRef.current.clear();
      await fetchContracts(true);
      return { data, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to create contract';
      setError(errorMessage);
      return { data: null, error: errorMessage };
    }
  };
  const updateContract = async (id: string, updates: Database['public']['Tables']['contracts']['Update']) => {
    try {
      const { data, error: updateError } = await contractsService.updateContract(id, updates);

      if (updateError) {
        throw updateError;
      }

      // Update local state optimistically
      if (data) {
        setContracts(prev =>
          prev.map(contract => (contract.id === id ? data : contract))
        );
      }

      return { data, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to update contract';
      setError(errorMessage);
      // Invalidate cache and refresh to revert optimistic update
      cacheRef.current.clear();
      await fetchContracts(true);
      return { data: null, error: errorMessage };
    }
  };
  const deleteContract = async (id: string) => {
    try {
      const { error: deleteError } = await contractsService.deleteContract(id);

      if (deleteError) {
        throw deleteError;
      }

      // Invalidate cache and remove from local state
      cacheRef.current.clear();
      setContracts(prev => prev.filter(contract => contract.id !== id));
      return { error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to delete contract';
      setError(errorMessage);
      return { error: errorMessage };
    }
  };

  const getContract = useCallback(
    (id: string) => contractsService.getContractById(id),
    []
  );

  return {
    contracts,
    loading,
    error,
    refetch: fetchContracts,
    statusFilter,
    setStatusFilter,
    createContract,
    updateContract,
    deleteContract,
    getContract,
  };
}
