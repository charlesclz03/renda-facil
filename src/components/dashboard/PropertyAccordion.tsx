"use client";

import { useState } from 'react';
import { useApp } from '@/contexts/AppContext';

interface Contract {
  id: string;
  status: 'active' | 'expired' | 'pending';
  tenantName: string;
  startDate: string;
  endDate: string;
}

interface Property {
  id: string | number;
  address: string;
  status: 'occupied' | 'vacant';
  image?: string;
  contracts: Contract[];
}

interface PropertyAccordionProps {
  property: Property;
}

export default function PropertyAccordion({ property }: PropertyAccordionProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useApp();

  const isOccupied = property.status === 'occupied';

  return (
    <div className="glass-panel rounded-xl overflow-hidden transition-all duration-300 hover:shadow-xl mb-4">
      {/* Header / Main Card Face */}
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className="p-6 cursor-pointer flex items-center justify-between hover:bg-white/30 dark:hover:bg-gray-800/30 transition-colors group"
      >
        <div className="flex items-center space-x-4">
          {/* Icon Placeholder or Image */}
          <div className={`w-12 h-12 rounded-lg flex items-center justify-center overflow-hidden ${
            !property.image && (isOccupied ? 'bg-teal-100 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400' : 'bg-gray-100 dark:bg-gray-800 text-gray-400')
          }`}>
            {property.image ? (
              <img src={property.image} alt={property.address} className="w-full h-full object-cover" />
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
            )}
          </div>

          <div>
            <h3 className="text-lg font-bold text-text-primary dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
              {property.address}
            </h3>
            <div className="flex items-center space-x-2 mt-1">
              <span
                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  isOccupied
                    ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                    : 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
                }`}
              >
                {isOccupied ? t('dashboard.property.occupied') : t('dashboard.property.vacant')}
              </span>
              <span className="text-xs text-text-secondary">
                {t('dashboard.property.contractsCount', { count: property.contracts.length })}
              </span>
            </div>
          </div>
        </div>

        {/* Chevron */}
        <div className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
          <svg className="w-6 h-6 text-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      {/* Expanded Content (Contracts List) */}
      <div 
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="p-6 pt-0 border-t border-white/20 dark:border-gray-700/50 bg-gray-50/30 dark:bg-gray-900/30">
          <h4 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-3 mt-4">
            {t('dashboard.property.history')}
          </h4>
          
          {property.contracts.length > 0 ? (
            <div className="space-y-3">
              {property.contracts.map((contract) => (
                <div 
                  key={contract.id}
                  className="flex items-center justify-between p-3 rounded-lg bg-white/50 dark:bg-gray-800/50 border border-white/20 dark:border-gray-700/30 hover:bg-white/80 dark:hover:bg-gray-800/80 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-2 h-2 rounded-full ${
                      contract.status === 'active' ? 'bg-green-500' : 
                      contract.status === 'expired' ? 'bg-red-500' : 'bg-yellow-500'
                    }`} />
                    <div>
                      <p className="text-sm font-medium text-text-primary dark:text-white">
                        {contract.tenantName}
                      </p>
                      <p className="text-xs text-text-secondary">
                        {contract.startDate} - {contract.endDate}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <span className={`text-xs font-medium px-2 py-1 rounded ${
                      contract.status === 'active' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' :
                      contract.status === 'expired' ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400' :
                      'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
                    }`}>
                      {contract.status === 'active' ? t('contracts.filter.active') : contract.status === 'expired' ? 'Expirado' : t('contracts.filter.pending_signature')}
                    </span>
                    <button className="text-xs font-medium text-teal-600 dark:text-teal-400 hover:underline">
                      {t('dashboard.property.viewDetails')}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-text-secondary italic">{t('dashboard.property.noContracts')}</p>
          )}


        </div>
      </div>
    </div>
  );
}
