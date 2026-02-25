"use client";

import PricingPlans from '@/components/pricing/PricingPlans';
import Header from '@/components/Header';
import { useApp } from '@/contexts/AppContext';

export default function PricingPage() {
  const { t } = useApp();

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark">
      <Header />
      
      <main className="pt-32 pb-16">
        <div className="text-center mb-16 px-4">
          <h1 className="text-4xl font-bold text-text-primary dark:text-white mb-4">
            {t('pricing.title')}
          </h1>
          <p className="text-xl text-text-secondary dark:text-gray-400 max-w-2xl mx-auto">
            {t('pricing.subtitle')}
          </p>
        </div>

        <PricingPlans />
      </main>
    </div>
  );
}
