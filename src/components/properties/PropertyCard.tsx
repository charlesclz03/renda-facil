"use client";

import { useApp } from '@/contexts/AppContext';
import { Button } from '@/components/ui/Button';

interface PropertyCardProps {
  address: string;
  status: 'occupied' | 'vacant';
  tenantName?: string;
  contractEndDate?: string;
  image?: string; // Placeholder for now
}

export default function PropertyCard({
  address,
  status,
  tenantName,
  contractEndDate,
}: PropertyCardProps) {
  const { t } = useApp();

  const isOccupied = status === 'occupied';

  return (
    <div className="glass-panel rounded-xl p-6 transition-all duration-300 hover:scale-[1.02] hover:ring-2 hover:ring-accent-cta group relative overflow-hidden">
      {/* Status Badge */}
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-bold text-text-primary dark:text-white mb-1">{address}</h3>
          <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
              isOccupied
                ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                : 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
            }`}
          >
            {isOccupied ? 'Ocupado' : 'Vago'}
          </span>
        </div>
        {/* Manage Button (Top Right as requested in mockup style, though usually bottom is better for UX, sticking to mockup placement/style) */}
        <button className="px-3 py-1 text-xs font-medium text-white bg-gray-700/50 hover:bg-gray-600/50 rounded-full backdrop-blur-sm transition-colors">
          Gerir
        </button>
      </div>

      {/* Divider */}
      <div className="h-px bg-border-primary/50 my-4" />

      {/* Details */}
      <div className="space-y-3">
        <div>
          <p className="text-xs text-text-secondary uppercase tracking-wider mb-1">Inquilino</p>
          <div className="flex justify-between items-center">
            <p className="font-medium text-text-primary dark:text-gray-200">
              {tenantName || '—'}
            </p>
            {isOccupied && (
              <span className="text-xs text-text-secondary">Assinado</span>
            )}
          </div>
        </div>

        {isOccupied && contractEndDate && (
          <div>
            <p className="text-xs text-text-secondary uppercase tracking-wider mb-1">Contrato</p>
            <div className="flex justify-between items-center">
              <p className="text-sm text-text-primary dark:text-gray-300">
                Termina em: {contractEndDate}
              </p>
              {/* Checkmark Icon */}
              <div className="w-5 h-5 rounded-full bg-accent-cta flex items-center justify-center">
                <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
