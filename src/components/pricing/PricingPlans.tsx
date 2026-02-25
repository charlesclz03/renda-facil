"use client";

import { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/Button';
import { Check } from 'lucide-react';
import { supabase } from '@/lib/supabase/client';

export default function PricingPlans() {
  const { t } = useApp();
  const { user } = useAuth();
  const [loading, setLoading] = useState<string | null>(null);

  const handleCheckout = async (priceId: string, mode: 'payment' | 'subscription') => {
    if (!user) {
      window.location.href = '/login?redirect=/pricing';
      return;
    }

    setLoading(priceId);

    try {
      const { data, error } = await supabase.functions.invoke('create-checkout-session', {
        body: {
          priceId,
          customerId: user.id, // Using user ID as customer ID reference for now
          mode,
          successUrl: `${window.location.origin}/dashboard?payment=success`,
          cancelUrl: `${window.location.origin}/pricing?payment=cancelled`,
        },
      });

      if (error) throw error;
      if (data?.url) window.location.href = data.url;
      
    } catch (error) {
      console.error('Checkout error:', error);
      alert('Error starting checkout. Please try again.');
    } finally {
      setLoading(null);
    }
  };

  const plans = [
    {
      id: 'price_1Sca458cpHzpF6MwUDOx26sp', // Single Contract (37€)
      name: t('pricing.plans.basic.name'),
      price: '37€',
      period: ' / contrato',
      description: t('pricing.plans.basic.description'),
      features: [
        t('pricing.plans.basic.features.contract'),
        t('pricing.plans.basic.features.signature'),
        t('pricing.plans.basic.features.validation'),
        t('pricing.plans.basic.features.download'),
        t('pricing.plans.basic.features.support')
      ],
      mode: 'payment' as const,
      popular: false
    },
    {
      id: 'price_1Sca4T8cpHzpF6MwMuAwqosX', // Annual Subscription (6.99€/mo)
      name: t('pricing.plans.pro.name'),
      price: '6.99€',
      period: ' / imóvel / mês',
      description: t('pricing.plans.pro.description'),
      features: [
        t('pricing.plans.pro.features.contracts'),
        t('pricing.plans.pro.features.properties'),
        t('pricing.plans.pro.features.signatures'),
        t('pricing.plans.pro.features.tenants'),
        t('pricing.plans.pro.features.support'),
        t('pricing.plans.pro.features.archive')
      ],
      mode: 'subscription' as const,
      popular: true
    },
    {
      id: 'price_agency',
      name: t('pricing.plans.agency.name'),
      price: t('pricing.plans.agency.price'),
      period: '',
      description: t('pricing.plans.agency.description'),
      features: [
        t('pricing.plans.agency.features.pro'),
        t('pricing.plans.agency.features.users'),
        t('pricing.plans.agency.features.api'),
        t('pricing.plans.agency.features.whitelabel'),
        t('pricing.plans.agency.features.manager')
      ],
      mode: 'subscription' as const,
      popular: false,
      contact: true
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {plans.map((plan) => (
        <div 
          key={plan.name}
          className={`relative rounded-2xl border p-8 shadow-sm flex flex-col ${
            plan.popular 
              ? 'border-primary-brand bg-white dark:bg-gray-800 shadow-lg scale-105 z-10' 
              : 'border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50'
          }`}
        >
          {plan.popular && (
            <div className="absolute -top-4 left-1/2 -translate-x-1/2">
              <span className="bg-primary-brand text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                Mais Popular
              </span>
            </div>
          )}

          <div className="mb-6">
            <h3 className="text-lg font-semibold text-text-primary dark:text-white">{plan.name}</h3>
            <p className="text-sm text-text-secondary dark:text-gray-400 mt-2">{plan.description}</p>
          </div>

          <div className="mb-6">
            <span className="text-4xl font-bold text-text-primary dark:text-white">{plan.price}</span>
            <span className="text-text-secondary dark:text-gray-400">{plan.period}</span>
          </div>

          <ul className="space-y-4 mb-8 flex-1">
            {plan.features.map((feature) => (
              <li key={feature} className="flex items-start gap-3">
                <Check className="h-5 w-5 text-green-500 shrink-0" />
                <span className="text-sm text-text-secondary dark:text-gray-300">{feature}</span>
              </li>
            ))}
          </ul>

          <Button
            variant={plan.popular ? 'primary' : 'outline'}
            className="w-full"
            onClick={() => !plan.contact && handleCheckout(plan.id, plan.mode)}
            disabled={!!loading || plan.contact}
          >
            {loading === plan.id ? (
              <div className="animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full" />
            ) : plan.contact ? (
              t('pricing.buttons.contact')
            ) : (
              t('pricing.buttons.start')
            )}
          </Button>
        </div>
      ))}
    </div>
  );
}
