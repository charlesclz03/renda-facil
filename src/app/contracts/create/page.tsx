"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import AuthenticatedLayout from '@/components/AuthenticatedLayout';
import { Card, CardHeader, CardSection } from '@/components/ui/Card';
import { useApp } from '@/contexts/AppContext';
import { useAuth } from '@/hooks/useAuth';
import { useContracts } from '@/hooks/useContracts';
import { ProgressBar } from '@/components/ui/ProgressBar';

// Steps
import WizardStepPropertySelection from '@/components/wizard/WizardStepPropertySelection';
import WizardStepLandlord, { LandlordFormData } from '@/components/wizard/WizardStepLandlord';
import WizardStepTenant, { TenantFormData } from '@/components/wizard/WizardStepTenant';
import WizardStepGuarantor, { GuarantorFormData } from '@/components/wizard/WizardStepGuarantor';
import WizardStepProperty, { PropertyFormData } from '@/components/wizard/WizardStepProperty';
import WizardStepClauses from '@/components/wizard/WizardStepClauses';
import WizardStep3, { TermsFormData } from '@/components/wizard/WizardStep3';
import WizardStep4 from '@/components/wizard/WizardStep4';

type StepKey = 'propertySelection' | 'landlord' | 'tenant' | 'guarantor' | 'property' | 'clauses' | 'terms' | 'review';
const STEPS: StepKey[] = ['propertySelection', 'landlord', 'tenant', 'guarantor', 'property', 'clauses', 'terms', 'review'];

export default function ContractCreatePage() {
  const router = useRouter();
  const { t } = useApp();
  const [stepIndex, setStepIndex] = useState(0);
  const [draftId, setDraftId] = useState<string | null>(null);
  const [selectedProperty, setSelectedProperty] = useState<{ address: string } | null>(null);
  const { user } = useAuth();
  const { createContract, updateContract, getContract } = useContracts();

  const step = STEPS[stepIndex];

  const goNext = () => setStepIndex((i) => Math.min(i + 1, STEPS.length - 1));
  const goBack = () => {
    if (stepIndex === 0) {
      router.push('/dashboard');
    } else {
      setStepIndex((prev) => prev - 1);
    }
  };

  // --- Handlers ---

  const handlePropertySelection = (property: { address: string } | null) => {
    setSelectedProperty(property);
    goNext();
  };

  const handleLandlordSave = async (values: LandlordFormData) => {
    if (!user?.id) return;

    const payload = {
      user_id: user.id,
      status: 'draft' as const,
      contract_type: values.contractType,
      landlord_details: {
        fullName: values.fullName,
        nif: values.nif,
        email: values.email,
        phone: values.phone,
        // New Fields
        address: values.address,
        city: values.city,
        postalCode: values.postalCode,
        civilStatus: values.civilStatus,
        ccNumber: values.ccNumber,
        ccValidity: values.ccValidity,
        nationality: values.nationality,
        birthDate: values.birthDate,
        birthPlace: values.birthPlace,
      },
    };

    if (!draftId) {
      const { data, error } = await createContract(payload);
      if (!error && data) {
        setDraftId(data.id);
        goNext();
      }
    } else {
      const { error } = await updateContract(draftId, {
        contract_type: values.contractType,
        landlord_details: payload.landlord_details,
      });
      if (!error) goNext();
    }
  };

  const handleTenantSave = async (values: TenantFormData) => {
    if (!draftId) return;
    const { error } = await updateContract(draftId, {
      tenant_details: values,
    });
    if (!error) goNext();
  };

  const handleGuarantorSave = async (values: GuarantorFormData | null) => {
    if (!draftId) return;
    
    const { data: currentContract } = await getContract(draftId);
    const currentTerms = currentContract?.contract_terms as Record<string, any> || {};

    const payload = {
      contract_terms: {
        ...currentTerms,
        guarantor: values,
      }
    };

    const { error } = await updateContract(draftId, payload);
    if (!error) goNext();
  };

  const handlePropertySave = async (values: PropertyFormData) => {
    if (!draftId) return;
    
    const { data: currentContract } = await getContract(draftId);
    const currentTerms = currentContract?.contract_terms as Record<string, any> || {};

    const payload = {
      property_address: values.address,
      contract_terms: {
        ...currentTerms,
        propertyType: values.propertyType,
        propertyDetails: {
          address: values.address,
          city: values.city,
          postalCode: values.postcode,
          bedrooms: values.bedrooms,
          floor: values.floor,
          articleNumber: values.articleNumber,
          licenseNumber: values.licenseNumber,
          hasParking: values.hasParking,
          hasStorage: values.hasStorage,
          furnished: values.furnished,
        }
      }
    };
    
    const { error } = await updateContract(draftId, payload);
    if (!error) goNext();
  };

  const handleClausesSave = async (clauses: Record<string, any>) => {
    if (!draftId) return;
    
    const { data: currentContract } = await getContract(draftId);
    const currentTerms = currentContract?.contract_terms as Record<string, any> || {};
    
    const payload = {
      contract_terms: {
        ...currentTerms,
        selectedClauses: clauses
      }
    };
    
    const { error } = await updateContract(draftId, payload);
    if (!error) goNext();
  };

  const handleTermsSave = async (values: TermsFormData) => {
    if (!draftId) return;
    
    const { data: currentContract } = await getContract(draftId);
    const currentTerms = currentContract?.contract_terms as Record<string, any> || {};
    
    const payload = {
      contract_terms: {
        ...currentTerms,
        ...values
      }
    };
    
    const { error } = await updateContract(draftId, payload);
    if (!error) goNext();
  };

  return (
    <AuthenticatedLayout>
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Header */}
        <div className="relative text-center mb-8">
          <button 
            onClick={() => router.push('/dashboard')}
            className="absolute left-0 top-1/2 -translate-y-1/2 p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
            aria-label={t('contracts.wizard.actions.back')}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>
          
          <h1 className="text-3xl font-bold text-text-primary dark:text-white mb-2">
            {t('contracts.wizard.title')}
          </h1>
          <p className="text-text-secondary dark:text-gray-400">
            {t('contracts.wizard.subtitle')}
          </p>
        </div>

        {/* Progress Bar */}
        <ProgressBar currentStep={stepIndex} totalSteps={STEPS.length} />

        {/* Step Content */}
        <Card>
          <CardSection>
            {step === 'propertySelection' && (
              <WizardStepPropertySelection 
                onSelect={handlePropertySelection}
                onBack={() => router.push('/dashboard')}
              />
            )}
            {step === 'landlord' && (
              <WizardStepLandlord 
                onSave={handleLandlordSave} 
                onBack={goBack} 
              />
            )}
            {step === 'tenant' && (
              <WizardStepTenant 
                onSave={handleTenantSave} 
                onBack={goBack} 
              />
            )}
            {step === 'guarantor' && (
              <WizardStepGuarantor 
                onSave={handleGuarantorSave} 
                onBack={goBack} 
              />
            )}
            {step === 'property' && (
              <WizardStepProperty 
                defaultValues={selectedProperty ? { address: selectedProperty.address } : undefined}
                onSave={handlePropertySave} 
                onBack={goBack} 
              />
            )}
            {step === 'clauses' && (
              <WizardStepClauses 
                onSave={handleClausesSave} 
                onBack={goBack}
              />
            )}
            {step === 'terms' && (
              <WizardStep3 
                onSave={(v) => handleTermsSave(v)} 
                onBack={goBack}
              />
            )}
            {step === 'review' && (
              <WizardStep4 
                draftId={draftId} 
                onConfirm={() => router.push('/dashboard')} 
                onBack={goBack}
              />
            )}
          </CardSection>
        </Card>
      </div>
    </AuthenticatedLayout>
  );
}
