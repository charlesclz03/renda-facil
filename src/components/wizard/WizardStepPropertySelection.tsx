"use client";

import { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import { Button } from '@/components/ui/Button';
import { useProperties, Property } from '@/hooks/useProperties';

interface WizardStepPropertySelectionProps {
  onSelect: (property: Property | null) => void; // null means "Create New"
  onBack: () => void;
}

export default function WizardStepPropertySelection({ onSelect, onBack }: WizardStepPropertySelectionProps) {
  const { t } = useApp();
  const { properties } = useProperties();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const handleContinue = () => {
    if (selectedId === 'new') {
      onSelect(null); // Create new
    } else {
      const prop = properties.find(p => p.id === selectedId);
      onSelect(prop || null);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-text-primary dark:text-white mb-2">
          {t('contracts.wizard.steps.propertySelection.title')}
        </h2>
        <p className="text-text-secondary dark:text-gray-400">
          {t('contracts.wizard.steps.propertySelection.subtitle')}
        </p>
      </div>

      <div className="grid gap-4">
        {/* Option: Create New */}
        <button
          onClick={() => setSelectedId('new')}
          className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
            selectedId === 'new'
              ? 'border-primary-brand bg-primary-brand/5'
              : 'border-gray-200 dark:border-gray-700 hover:border-primary-brand/50'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-full ${selectedId === 'new' ? 'bg-primary-brand text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-500'}`}>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-text-primary dark:text-white">
                {t('contracts.wizard.steps.propertySelection.createNew')}
              </h3>
              <p className="text-sm text-text-secondary">
                {t('contracts.wizard.steps.propertySelection.createNewDesc')}
              </p>
            </div>
          </div>
        </button>

        {/* Existing Properties */}
        {properties.map((property) => (
          <button
            key={property.id}
            onClick={() => setSelectedId(property.id)}
            className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
              selectedId === property.id
                ? 'border-primary-brand bg-primary-brand/5'
                : 'border-gray-200 dark:border-gray-700 hover:border-primary-brand/50'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-full ${selectedId === property.id ? 'bg-primary-brand text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-500'}`}>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-text-primary dark:text-white truncate">
                  {property.address}
                </h3>
                <div className="flex items-center gap-2 mt-1">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    property.status === 'occupied' 
                      ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                      : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                  }`}>
                    {property.status === 'occupied' ? t('dashboard.property.occupied') : t('dashboard.property.vacant')}
                  </span>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="flex justify-between pt-6">
        <Button type="button" variant="secondary" onClick={onBack}>
          {t('contracts.wizard.actions.back')}
        </Button>
        <Button onClick={handleContinue} disabled={selectedId === null}>
          {t('contracts.wizard.actions.continue')}
        </Button>
      </div>
    </div>
  );
}
