"use client";

import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { contractsService } from '@/services/contracts';
import { useRouter } from 'next/navigation';

export default function DemoDataButton({ onSeedComplete }: { onSeedComplete?: () => void }) {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSeed = async () => {
    if (!user?.id) return;
    setLoading(true);

    try {
      // 1. Create an Active Contract (Occupied Property)
      await contractsService.createContract({
        user_id: user.id,
        contract_type: 'habitacional',
        status: 'active',
        property_address: 'Rua da Liberdade, 123, Lisboa',
        rent_amount: 1200,
        contract_terms: {
          startDate: new Date().toISOString(),
          durationMonths: 12,
          propertyDetails: {
            address: 'Rua da Liberdade, 123',
            postalCode: '1250-001',
            typology: 'T2',
            city: 'Lisboa'
          },
          preloaded: true
        },
        landlord_details: {
            fullName: 'Senhorio Demo',
            email: 'demo@landlord.com'
        },
        tenant_details: {
            fullName: 'Maria Silva (Demo)',
            email: 'maria@demo.com',
            nif: '999999990'
        }
      });

      // 2. Create an Expired Contract (Vacant Property)
      // Actually, Expired contract creates a "Vacant" property via my hook logic (prop exists, but no active contract).
      await contractsService.createContract({
        user_id: user.id,
        contract_type: 'habitacional',
        status: 'expired',
        property_address: 'Av. da República, 45, Porto',
        rent_amount: 850,
        contract_terms: {
          startDate: '2023-01-01',
          durationMonths: 12,
          propertyDetails: {
             address: 'Av. da República, 45',
             postalCode: '4050-001',
             typology: 'T1',
             city: 'Porto'
          },
          preloaded: true
        },
        landlord_details: {
            fullName: 'Senhorio Demo',
            email: 'demo@landlord.com'
        },
        tenant_details: {
            fullName: 'João Santos (Demo)',
            email: 'joao@demo.com',
            nif: '999999990'
        }
      });

      if (onSeedComplete) onSeedComplete();
      router.refresh(); // Refresh server components if any
      window.location.reload(); // Force full reload to update hooks
    } catch (e) {
      console.error(e);
      alert('Erro ao gerar dados de teste.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleSeed}
      disabled={loading}
      className="text-xs text-gray-400 hover:text-primary-brand underline cursor-pointer mt-4"
    >
      {loading ? 'Gerando dados...' : 'Gerar Dados de Teste (Demo)'}
    </button>
  );
}
