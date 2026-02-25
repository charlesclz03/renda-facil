"use client";

import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useApp } from '@/contexts/AppContext';
import { Button } from '@/components/ui/Button';

const GuarantorSchema = z.object({
  fullName: z.string().min(2, { message: 'required' }),
  nif: z.string().regex(/^\d{9}$/, { message: 'nifInvalid' }),
  email: z.string().email().optional().or(z.literal('')),
  phone: z.string().optional().or(z.literal('')),
  // New Fields
  address: z.string().min(5, { message: 'required' }),
  city: z.string().min(2, { message: 'required' }),
  postalCode: z.string().min(4, { message: 'required' }),
  civilStatus: z.enum(['single', 'married', 'divorced', 'widowed', 'separated']).default('single'),
  ccNumber: z.string().min(5, { message: 'required' }),
  ccValidity: z.string().optional(),
  nationality: z.string().optional(),
  birthDate: z.string().optional(),
  birthPlace: z.string().optional(),
});

export type GuarantorFormData = z.infer<typeof GuarantorSchema>;

interface WizardStepGuarantorProps {
  defaultValues?: Partial<GuarantorFormData>;
  onSave: (values: GuarantorFormData | null) => void; // null means skipped
  onBack: () => void;
}

export default function WizardStepGuarantor({ defaultValues, onSave, onBack }: WizardStepGuarantorProps) {
  const { t } = useApp();
  
  const { register, handleSubmit, formState: { errors } } = useForm<GuarantorFormData>({
    resolver: zodResolver(GuarantorSchema),
    defaultValues: {
      fullName: '',
      nif: '',
      email: '',
      phone: '',
      address: '',
      city: '',
      postalCode: '',
      civilStatus: 'single',
      ccNumber: '',
      ...defaultValues
    },
    mode: 'onTouched',
  });

  const onSubmit = handleSubmit((data) => {
    onSave(data);
  });

  const onSkip = () => {
    onSave(null);
  };

  const errText = (code?: string) => {
    if (!code) return '';
    // Reusing parties errors for now
    const map: Record<string, string> = {
      required: t('contracts.wizard.forms.parties.errors.required'),
      nifInvalid: t('contracts.wizard.forms.parties.errors.nifInvalid'),
    };
    return map[code] || t('contracts.wizard.forms.parties.errors.required');
  };

  return (
    <form onSubmit={onSubmit} className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-text-primary dark:text-white mb-2">
          {t('contracts.wizard.steps.guarantor.title')}
        </h2>
        <p className="text-text-secondary dark:text-gray-400">
          {t('contracts.wizard.steps.guarantor.subtitle')}
        </p>
      </div>

      <div className="space-y-6">
        {/* Basic Info */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider border-b pb-1">
            {t('contracts.wizard.forms.parties.identification')}
          </h3>
          
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">
              {t('contracts.wizard.forms.parties.fullName')}
            </label>
            <input 
              className="input-field" 
              placeholder={t('contracts.wizard.placeholders.johnDoe')} 
              {...register('fullName')} 
            />
            {errors.fullName && (
              <p className="mt-1 text-sm text-red-600">{errText(errors.fullName.message)}</p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                {t('contracts.wizard.forms.parties.nif')}
              </label>
              <input 
                className="input-field" 
                placeholder={t('contracts.wizard.placeholders.nif')} 
                {...register('nif')} 
              />
              {errors.nif && (
                <p className="mt-1 text-sm text-red-600">{errText(errors.nif.message)}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                {t('contracts.wizard.forms.parties.ccNumber')}
              </label>
              <input 
                className="input-field" 
                placeholder="00000000" 
                {...register('ccNumber')} 
              />
              {errors.ccNumber && (
                <p className="mt-1 text-sm text-red-600">{errText(errors.ccNumber.message)}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                {t('contracts.wizard.forms.parties.civilStatus')}
              </label>
              <select className="input-field" {...register('civilStatus')}>
                <option value="single">{t('contracts.wizard.forms.parties.civilStatusOptions.single')}</option>
                <option value="married">{t('contracts.wizard.forms.parties.civilStatusOptions.married')}</option>
                <option value="divorced">{t('contracts.wizard.forms.parties.civilStatusOptions.divorced')}</option>
                <option value="widowed">{t('contracts.wizard.forms.parties.civilStatusOptions.widowed')}</option>
                <option value="separated">{t('contracts.wizard.forms.parties.civilStatusOptions.separated')}</option>
              </select>
            </div>
             <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                {t('contracts.wizard.forms.parties.ccValidity')}
              </label>
              <input 
                type="date"
                className="input-field" 
                {...register('ccValidity')} 
              />
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider border-b pb-1">
            {t('contracts.wizard.forms.parties.contacts')}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                {t('contracts.wizard.forms.parties.email')}
              </label>
              <input 
                className="input-field" 
                placeholder={t('contracts.wizard.placeholders.emailGuarantor')} 
                {...register('email')} 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                {t('contracts.wizard.forms.parties.phone')}
              </label>
              <input 
                className="input-field" 
                placeholder={t('contracts.wizard.placeholders.phone')} 
                {...register('phone')} 
              />
            </div>
          </div>
        </div>

        {/* Address Info */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider border-b pb-1">
            {t('contracts.wizard.forms.parties.residenceAddress')}
          </h3>
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">
              {t('contracts.wizard.forms.parties.fullAddress')}
            </label>
            <input 
              className="input-field" 
              placeholder={t('contracts.wizard.placeholders.address')} 
              {...register('address')} 
            />
            {errors.address && (
              <p className="mt-1 text-sm text-red-600">{errText(errors.address.message)}</p>
            )}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                {t('contracts.wizard.forms.parties.city')}
              </label>
              <input 
                className="input-field" 
                placeholder={t('contracts.wizard.placeholders.city')} 
                {...register('city')} 
              />
              {errors.city && (
                <p className="mt-1 text-sm text-red-600">{errText(errors.city.message)}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                {t('contracts.wizard.forms.parties.postalCode')}
              </label>
              <input 
                className="input-field" 
                placeholder={t('contracts.wizard.placeholders.postalCode')} 
                {...register('postalCode')} 
              />
              {errors.postalCode && (
                <p className="mt-1 text-sm text-red-600">{errText(errors.postalCode.message)}</p>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-between pt-6">
        <Button type="button" variant="secondary" onClick={onBack}>
          {t('contracts.wizard.actions.back')}
        </Button>
        <div className="flex gap-3">
          <Button type="button" variant="secondary" onClick={onSkip}>
            {t('contracts.wizard.actions.skip')}
          </Button>
          <Button type="submit">
            {t('contracts.wizard.actions.next')}
          </Button>
        </div>
      </div>
    </form>
  );
}
