"use client";

import AuthenticatedLayout from '@/components/AuthenticatedLayout';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { contractsService } from '@/services/contracts';
import type { Database } from '@/types/database.types';
import { useApp } from '@/contexts/AppContext';

export default function ContractEditPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { t, language } = useApp();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<Database['public']['Tables']['contracts']['Update']>({});

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const { data, error } = await contractsService.getContractById(params.id);
      if (error) setError(error);
      if (data) {
        setForm({
          property_address: data.property_address ?? '',
          rent_amount: data.rent_amount ?? 0,
          status: data.status,
          contract_type: data.contract_type,
        });
      }
      setLoading(false);
    };
    load();
  }, [params.id]);

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: name === 'rent_amount' ? Number(value) : value }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const { error } = await contractsService.updateContract(params.id, form);
    setSaving(false);
    if (error) {
      alert(error);
      return;
    }
    router.push(`/contracts/${params.id}`);
  };

  return (
    <AuthenticatedLayout>
      <div className="p-8">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-text-primary dark:text-white">{t('contracts.actions.edit')}</h1>
          <button onClick={() => router.push(`/contracts/${params.id}`)} className="px-4 py-2 rounded bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600 text-sm">
            ← {t('contracts.actions.view')}
          </button>
        </div>

        <div className="card dark:bg-gray-800 p-6">
          {loading ? (
            <div className="text-text-secondary dark:text-gray-400">{t('common.loading')}</div>
          ) : error ? (
            <div className="text-center p-8">
              <div className="w-16 h-16 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">⚠️</span>
              </div>
              <div className="text-text-primary dark:text-white font-semibold mb-2">{t('contracts.error.load')}</div>
              <div className="text-text-secondary dark:text-gray-400">{error}</div>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm text-text-secondary dark:text-gray-300 mb-1">{t('dashboardContent.address')}</label>
                <input
                  type="text"
                  name="property_address"
                  value={String(form.property_address ?? '')}
                  onChange={onChange}
                  className="w-full px-3 py-2 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-text-primary dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm text-text-secondary dark:text-gray-300 mb-1">{t('dashboardContent.type')}</label>
                <input
                  type="text"
                  name="contract_type"
                  value={String(form.contract_type ?? '')}
                  onChange={onChange}
                  className="w-full px-3 py-2 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-text-primary dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm text-text-secondary dark:text-gray-300 mb-1">{t('dashboardContent.rent')}</label>
                <input
                  type="number"
                  step="0.01"
                  name="rent_amount"
                  value={Number(form.rent_amount ?? 0)}
                  onChange={onChange}
                  className="w-full px-3 py-2 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-text-primary dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm text-text-secondary dark:text-gray-300 mb-1">{t('dashboardContent.status')}</label>
                <select
                  name="status"
                  value={String(form.status ?? 'draft')}
                  onChange={onChange}
                  className="w-full px-3 py-2 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-text-primary dark:text-white"
                >
                  <option value="draft">{t('contracts.filter.draft')}</option>
                  <option value="pending_signature">{t('contracts.filter.pending_signature')}</option>
                  <option value="active">{t('contracts.filter.active')}</option>
                  <option value="signed">{t('contracts.filter.signed')}</option>
                </select>
              </div>
              <div className="md:col-span-2 flex justify-end">
                <button type="submit" disabled={saving} className="px-5 py-2 rounded bg-primary-brand bg-teal-600 text-white hover:bg-teal-700 disabled:opacity-50">
                  {saving ? t('common.loading') : t('contracts.actions.edit')}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </AuthenticatedLayout>
  );
}
