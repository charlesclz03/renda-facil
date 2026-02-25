"use client";

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import AuthenticatedLayout from '@/components/AuthenticatedLayout';
import { useApp } from '@/contexts/AppContext';
import DashboardStats from '@/components/dashboard/DashboardStats';
import PropertyAccordion from '@/components/dashboard/PropertyAccordion';
import ContractPropertyDropdown from '@/components/dashboard/ContractPropertyDropdown';
import ReceiptTemplate from '@/components/dashboard/ReceiptTemplate';
import DemoDataButton from '@/components/dashboard/DemoDataButton';
import { useProperties } from '@/hooks/useProperties';

export default function DashboardPage() {
  const { t } = useApp();
  const { properties } = useProperties();

  const [selectedProperty, setSelectedProperty] = useState<typeof properties[0] | null>(null);
  const [actionsOpen, setActionsOpen] = useState(false);
  const actionsRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (actionsRef.current && !actionsRef.current.contains(event.target as Node)) {
        setActionsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Calculate Stats
  const totalRevenue = properties.reduce((acc, prop) => {
    return acc + prop.contracts.filter(c => c.status === 'active').reduce((sum, c) => sum + (c.rent_amount || 0), 0);
  }, 0);
  const activeContracts = properties.reduce((acc, prop) => 
    acc + prop.contracts.filter(c => c.status === 'active').length, 0
  );
  const occupancyRate = (properties.filter(p => p.status === 'occupied').length / properties.length) * 100;
  const activeProperties = properties.filter(p => p.status === 'occupied').length;

  // Filter properties based on selection
  const displayedProperties = selectedProperty 
    ? properties.filter(p => p.id === selectedProperty.id)
    : properties;

  return (
    <AuthenticatedLayout>
      <div className="space-y-6">
        {/* Header & Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-text-primary dark:text-white mb-1">
              {t('dashboard.overview')}
            </h1>
            <p className="text-text-secondary text-sm">
              {t('dashboard.manageDescription')}
            </p>
          </div>
          
          <div className="flex items-center gap-3">
             <ContractPropertyDropdown 
               properties={properties}
               selectedProperty={selectedProperty}
               onSelect={setSelectedProperty}
             />

             {/* Receipt Template Button */}
             <div className="hidden md:block">
              <ReceiptTemplate />
             </div>
             
             {/* Actions Dropdown */}
             <div className="relative" ref={actionsRef}>
               <button
                 onClick={() => setActionsOpen(!actionsOpen)}
                 className="flex items-center gap-2 px-4 py-2 bg-primary-brand text-white rounded-lg hover:bg-primary-brand/90 transition-colors font-medium"
               >
                 <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                 </svg>
                 Ações
                 <svg className={`w-4 h-4 transition-transform ${actionsOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                 </svg>
               </button>
               {actionsOpen && (
                 <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-1 z-20">
                   <Link 
                     href="/contracts/create" 
                     className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                     onClick={() => setActionsOpen(false)}
                   >
                     Novo Contrato
                   </Link>
                   <Link 
                     href="/properties/create" 
                     className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                     onClick={() => setActionsOpen(false)}
                   >
                     Nova Propriedade
                   </Link>
                 </div>
               )}
             </div>
          </div>
        </div>

        {/* Compact Stats */}
        <DashboardStats 
          totalRevenue={totalRevenue}
          activeContracts={activeContracts}
          occupancyRate={occupancyRate}
          activeProperties={activeProperties}
        />

        {/* Property List */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-text-primary dark:text-white">
              {selectedProperty ? t('dashboard.selectedProperty') : t('dashboard.allProperties')}
            </h2>
            {selectedProperty && (
              <button 
                onClick={() => setSelectedProperty(null)}
                className="text-sm text-teal-600 hover:text-teal-700 dark:text-teal-400 font-medium"
              >
                {t('common.viewAll')}
              </button>
            )}
          </div>
          
          <div className="grid gap-4">
            {displayedProperties.map((property) => (
              <PropertyAccordion key={property.id} property={property} />
            ))}
          </div>
          
          {displayedProperties.length === 0 && (
            <div className="text-center py-12 bg-white/30 dark:bg-gray-800/30 rounded-lg border border-dashed border-gray-300 dark:border-gray-700">
              <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
              <p className="mt-4 text-gray-500 dark:text-gray-400">{t('dashboard.noPropertiesFound')}</p>
              {activeContracts === 0 && (
                <>
                  <Link 
                    href="/contracts/create"
                    className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 bg-primary-brand text-white rounded-lg hover:bg-primary-brand/90 transition-colors font-medium"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Crie o seu primeiro contrato seguro agora
                  </Link>
                  <div className="block mt-2">
                     <DemoDataButton />
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </AuthenticatedLayout>
  );
}
