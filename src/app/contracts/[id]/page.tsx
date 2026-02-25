"use client";

import AuthenticatedLayout from '@/components/AuthenticatedLayout';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { contractsService } from '@/services/contracts';
import { supabase } from '@/lib/supabase/client';
import type { TypedContract, Party } from '@/types/contract';
import { useApp } from '@/contexts/AppContext';
import { TableSkeleton } from '@/components/LoadingSkeleton';

const Field = ({ label, value }: { label: string; value: React.ReactNode }) => (
  <div className="mb-4">
    <div className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">{label}</div>
    <div className="text-sm text-text-primary dark:text-white">{value ?? '—'}</div>
  </div>
);

export default function ContractViewPage() {
  const params = useParams<{ id: string }>();
  const { t, language } = useApp();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [contract, setContract] = useState<TypedContract | null>(null);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const { data, error } = await contractsService.getContractById(params.id);
      if (error) setError(error);
      if (error) setError(error);
      if (data) {
        // Safe cast as we expect the structure to match
        setContract(data as unknown as TypedContract);
      }
      setLoading(false);
    };
    load();
  }, [params.id]);

  const handleForceGenerate = async () => {
    if (!contract) return;
    
    // Quick Mapper for Crisis Protocol
    const landlord = Array.isArray(contract.landlord_details) 
      ? contract.landlord_details[0] 
      : contract.landlord_details as Party;

    const tenants = Array.isArray(contract.tenant_details)
      ? contract.tenant_details
      : [contract.tenant_details as Party];

    const terms = contract.contract_terms;

    const payload = {
      isDraft: false, 
      contract: {
        landlord: {
          name: landlord?.firstName && landlord?.lastName ? `${landlord.firstName} ${landlord.lastName}` : 'N/A',
          nif: landlord?.nif || 'N/A',
          email: landlord?.email
        },
        tenants: tenants.map(t => ({
          name: t?.firstName && t?.lastName ? `${t.firstName} ${t.lastName}` : 'N/A',
          nif: t?.nif || 'N/A',
          email: t?.email
        })),
        property: {
          // @ts-ignore - propertyDetails is not in ContractTerms type but might be in JSON
          fraction: (terms as any)?.propertyDetails?.typology || '',
          address: contract.property_address || ''
        },
        terms: {
          durationMonths: terms?.durationMonths,
          startDate: terms?.startDate ? new Date(terms.startDate).toLocaleDateString(language === 'pt' ? 'pt-PT' : 'en-GB') : '',
          rentAmount: contract.rent_amount,
          paymentDay: terms?.paymentDay
        }
      }
    };

    try {
      const { data, error } = await supabase.functions.invoke('generate-pdf', {
        body: payload,
      });

      if (error) throw error;

      if (data instanceof Blob) {
        const url = window.URL.createObjectURL(data);
        const a = document.createElement('a');
        a.href = url;
        a.download = `Contrato_ForceGen_${contract.id.slice(0, 8)}.pdf`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      }
      alert('PDF Gerado com sucesso (Admin Force).');
    } catch (e: any) {
      console.error(e);
      alert('Erro ao gerar PDF: ' + e.message);
    }
  };

  const fmtMoney = (n?: number | null) => (n ?? 0).toLocaleString(language === 'pt' ? 'pt-PT' : 'en-GB', { minimumFractionDigits: 2 });

  return (
    <AuthenticatedLayout>
      <div className="p-8">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-text-primary dark:text-white">{t('contracts.title')}</h1>
          <div className="space-x-2 flex items-center">
            <button 
              onClick={handleForceGenerate}
              className="px-3 py-1 rounded bg-red-100 text-red-700 hover:bg-red-200 text-xs font-mono mr-2"
              title="Emergency Admin Button"
            >
              ⚠️ Force PDF
            </button>
            <button onClick={() => router.push(`/contracts/${params.id}/edit`)} className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 text-sm">
              {t('contracts.actions.edit')}
            </button>
            <button onClick={() => router.push('/dashboard')} className="px-4 py-2 rounded bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600 text-sm">
              ← {t('navigation.dashboard')}
            </button>
          </div>
        </div>

        <div className="card dark:bg-gray-800 p-6">
          {loading ? (
            <TableSkeleton rows={3} />
          ) : error ? (
            <div className="text-center p-8">
              <div className="w-16 h-16 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">⚠️</span>
              </div>
              <div className="text-text-primary dark:text-white font-semibold mb-2">{t('contracts.error.load')}</div>
              <div className="text-text-secondary dark:text-gray-400">{error}</div>
            </div>
          ) : contract ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Field label={t('dashboardContent.address')} value={contract.property_address} />
              <Field label={t('dashboardContent.type')} value={contract.contract_type} />
              <Field label={t('dashboardContent.rent')} value={`${fmtMoney(contract.rent_amount)}€`} />
              <Field label={t('dashboardContent.status')} value={contract.status} />
              <Field label={t('dashboardContent.date')} value={contract.created_at ? new Date(contract.created_at).toLocaleDateString(language === 'pt' ? 'pt-PT' : 'en-GB') : '—'} />
            </div>
          ) : null}
        </div>
      </div>
    </AuthenticatedLayout>
  );
}
