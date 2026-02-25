"use client";

import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useApp } from '@/contexts/AppContext';
import { Button } from '@/components/ui/Button';
import { useNIFValidation } from '@/hooks/useValidation';

const TenantSchema = z.object({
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

export type TenantFormData = z.infer<typeof TenantSchema>;

interface WizardStepTenantProps {
  defaultValues?: Partial<TenantFormData>;
  onSave: (values: TenantFormData) => void;
  onBack: () => void;
}

export default function WizardStepTenant({ defaultValues, onSave, onBack }: WizardStepTenantProps) {
  const { t } = useApp();
  const nifValidation = useNIFValidation();
  
  const { register, handleSubmit, formState: { errors } } = useForm<TenantFormData>({
    resolver: zodResolver(TenantSchema),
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

  const errText = (code?: string) => {
    if (!code) return '';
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
          {t('contracts.wizard.steps.parties.subtitle')}
        </h2>
        <p className="text-text-secondary dark:text-gray-400">
          {t('contracts.wizard.forms.parties.sectionTenant')}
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
              placeholder={t('contracts.wizard.placeholders.janeDoe')} 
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
              <div className="relative">
                <input 
                  className={`input-field ${nifValidation.isValid ? 'border-green-500' : nifValidation.isInvalid ? 'border-red-500' : ''}`}
                  placeholder={t('contracts.wizard.placeholders.nif')} 
                  {...register('nif')}
                  onBlur={(e) => {
                    const value = e.target.value;
                    if (value && value.length === 9) {
                      nifValidation.validate(value);
                    }
                  }}
                />
                {nifValidation.loading && (
                  <div className="absolute right-3 top-1/2 -translate-y-1/2">
                    <div className="animate-spin h-4 w-4 border-2 border-primary-brand border-t-transparent rounded-full"></div>
                  </div>
                )}
              </div>
              {errors.nif && (
                <p className="mt-1 text-sm text-red-600">{errText(errors.nif.message)}</p>
              )}
              {nifValidation.isValid && nifValidation.result?.name && (
                <p className="mt-1 text-sm text-green-600">
                  ✓ {nifValidation.result.name}
                  {nifValidation.result.checksumOnly && ' (checksum only)'}
                </p>
              )}
              {nifValidation.isInvalid && (
                <p className="mt-1 text-sm text-red-600">
                  {nifValidation.result?.error || 'Invalid NIF'}
                </p>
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
                placeholder={t('contracts.wizard.placeholders.emailTenant')} 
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
        <Button type="submit">
          {t('contracts.wizard.actions.next')}
        </Button>
      </div>
    </form>
  );
}
