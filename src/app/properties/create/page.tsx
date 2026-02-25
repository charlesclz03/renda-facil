'use client';

import { useRouter } from 'next/navigation';
import AuthenticatedLayout from '@/components/AuthenticatedLayout';
import { Card, CardSection } from '@/components/ui/Card';
import { useApp } from '@/contexts/AppContext';
import WizardStepProperty, { PropertyFormData } from '@/components/wizard/WizardStepProperty';
import { useProperties } from '@/hooks/useProperties';
import { useToast } from '@/hooks/useToast';
import { ToastContainer } from '@/components/ui/Toast';

export default function PropertyCreatePage() {
  const router = useRouter();
  const { t } = useApp();
  const { addProperty } = useProperties();
  const { toasts, removeToast, success } = useToast();

  const handleSave = (values: PropertyFormData) => {
    // Convert FormData to Property object structure
    // In a real app, we would upload the image here
    const imageUrl = values.image && values.image.length > 0 
      ? URL.createObjectURL(values.image[0]) 
      : undefined;

    addProperty({
      address: values.address,
      postcode: values.postcode,
      status: values.status,
      image: imageUrl,
    });

    success(t('common.success'));
    
    // Short delay to show success message
    setTimeout(() => {
      router.push('/dashboard');
    }, 1000);
  };

  return (
    <AuthenticatedLayout>
      <ToastContainer toasts={toasts} onRemove={removeToast} />
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Header */}
        <div className="relative text-center mb-8">
          <button 
            onClick={() => router.push('/dashboard')}
            className="absolute left-0 top-1/2 -translate-y-1/2 p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
            aria-label={t('common.cancel')}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>
          
          <h1 className="text-3xl font-bold text-text-primary dark:text-white mb-2">
            {t('navigation.newProperty')}
          </h1>
          <p className="text-text-secondary dark:text-gray-400">
            {t('contracts.wizard.steps.property.subtitle')}
          </p>
        </div>

        <Card>
          <CardSection>
            <WizardStepProperty 
              onSave={handleSave}
              onBack={() => router.push('/dashboard')}
            />
          </CardSection>
        </Card>
      </div>
    </AuthenticatedLayout>
  );
}
