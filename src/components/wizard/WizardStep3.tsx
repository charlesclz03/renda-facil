"use client";

import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useApp } from '@/contexts/AppContext';
import { Button } from '@/components/ui/Button';
import { useIBANValidation } from '@/hooks/useValidation';

const TermsSchema = z.object({
  rentAmount: z.number().min(1, { message: 'required' }),
  paymentDay: z.number().min(1).max(31).default(8),
  startDate: z.string().min(1, { message: 'required' }),
  durationMonths: z.number().min(1).optional(),
  isRenewable: z.boolean().default(false),  // Changed to false
  paymentMethod: z.enum(['bank_transfer', 'multibanco', 'cash', 'other']).default('bank_transfer'),
  iban: z.string().optional(),
  securityDeposit: z.number().optional(),
  advanceMonths: z.number().optional(),
});

export type TermsFormData = z.infer<typeof TermsSchema>;

interface WizardStep3Props {
  onSave: (values: TermsFormData, opts: { advance: boolean }) => Promise<void> | void;
  onBack: () => void;
  defaultValues?: Partial<TermsFormData>;
}

export default function WizardStep3({ onSave, onBack, defaultValues: initialValues }: WizardStep3Props) {
  const { t } = useApp();
  
  const defaultValues = useMemo<TermsFormData>(() => ({
    rentAmount: 0,
    paymentDay: 8,
    startDate: new Date().toISOString().split('T')[0] || '',
    durationMonths: 12,
    isRenewable: false,  // Changed to false
    paymentMethod: 'bank_transfer',
    iban: '',
    securityDeposit: 0,
    advanceMonths: 0,
    ...initialValues
  }), [initialValues]);

  const { register, handleSubmit, watch, formState: { errors } } = useForm<TermsFormData>({
    resolver: zodResolver(TermsSchema),
    defaultValues,
    mode: 'onTouched',
  });

  const ibanValidation = useIBANValidation();
  const paymentMethod = watch('paymentMethod');

  // Format IBAN with spaces every 4 characters
  const formatIBAN = (value: string) => {
    const cleaned = value.replace(/\s/g, '').toUpperCase();
    return cleaned.match(/.{1,4}/g)?.join(' ') || cleaned;
  };

  const [ibanDisplay, setIbanDisplay] = useState('');

  const onSubmit = handleSubmit(async (values, e) => {
    const action = (e?.nativeEvent as any)?.submitter?.name;
    const advance = action !== 'save';
    await onSave(values, { advance });
  });

  const errText = (code?: string) => {
    if (!code) return '';
    // Simple fallback for now, ideally use translations
    return t(`contracts.wizard.forms.terms.errors.${code}`) || code;
  };

  return (
    <form id="wizard-form" className="space-y-8" onSubmit={onSubmit}>
      {/* Scope Notice */}
      <div className="p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg">
        <div className="flex items-start gap-3">
          <svg className="w-5 h-5 text-amber-600 dark:text-amber-400 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <div>
            <p className="text-sm font-medium text-amber-800 dark:text-amber-200">
              {t('contracts.wizard.scope.title')}
            </p>
            <p 
              className="text-xs text-amber-700 dark:text-amber-300 mt-1"
              dangerouslySetInnerHTML={{ __html: t('contracts.wizard.scope.description') }}
            />
          </div>
        </div>
      </div>

      {/* Rent & Payment */}
      <fieldset>
        <legend className="text-base font-semibold text-text-primary mb-4">
          {t('contracts.wizard.forms.terms.sectionRent')}
        </legend>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="rentAmount" className="block text-sm font-medium text-text-primary mb-1">
              {t('contracts.wizard.forms.terms.rentAmount')} (€)
            </label>
            <input
              id="rentAmount"
              type="number"
              className="input-field"
              placeholder={t('contracts.wizard.placeholders.rentAmount')}
              {...register('rentAmount', { valueAsNumber: true })}
            />
            {errors.rentAmount && (
              <p className="mt-1 text-sm text-red-600">{errText(errors.rentAmount.message as string)}</p>
            )}
          </div>
          <div>
            <label htmlFor="paymentDay" className="block text-sm font-medium text-text-primary mb-1">
              {t('contracts.wizard.forms.terms.paymentDay')}
            </label>
            <input
              id="paymentDay"
              type="number"
              min="1"
              max="31"
              className="input-field"
              {...register('paymentDay', { valueAsNumber: true })}
            />
            <p className="mt-1 text-xs text-text-secondary">{t('contracts.wizard.forms.terms.paymentDayHelper')}</p>
          </div>
        </div>

        {/* Payment Method & IBAN */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <div>
            <label htmlFor="paymentMethod" className="block text-sm font-medium text-text-primary mb-1">
              {t('contracts.wizard.forms.terms.paymentMethod')}
            </label>
            <select
              id="paymentMethod"
              className="input-field"
              {...register('paymentMethod')}
            >
              <option value="bank_transfer">{t('contracts.wizard.forms.terms.methods.bank_transfer')}</option>
              <option value="multibanco">{t('contracts.wizard.forms.terms.methods.multibanco')}</option>
              <option value="cash">{t('contracts.wizard.forms.terms.methods.cash')}</option>
              <option value="other">{t('contracts.wizard.forms.terms.methods.other')}</option>
            </select>
          </div>

          {paymentMethod === 'bank_transfer' && (
            <div>
              <label htmlFor="iban" className="block text-sm font-medium text-text-primary mb-1">
                IBAN
              </label>
              <div className="relative">
                <input
                  id="iban"
                  className={`input-field font-mono tracking-wider ${ibanValidation.isValid ? 'border-green-500' : ibanValidation.isInvalid ? 'border-red-500' : ''}`}
                  placeholder="PT50 0000 0000 0000 0000 0000 0"
                  value={ibanDisplay}
                  onChange={(e) => {
                    const formatted = formatIBAN(e.target.value);
                    setIbanDisplay(formatted);
                    // Store the clean value in the form
                    const cleanValue = e.target.value.replace(/\s/g, '').toUpperCase();
                    register('iban').onChange({ target: { name: 'iban', value: cleanValue } });
                  }}
                  onBlur={(e) => {
                    const value = e.target.value.replace(/\s/g, '');
                    if (value && value.length >= 15) {
                      ibanValidation.validate(value);
                    }
                  }}
                />
                {ibanValidation.loading && (
                  <div className="absolute right-3 top-1/2 -translate-y-1/2">
                    <div className="animate-spin h-4 w-4 border-2 border-primary-brand border-t-transparent rounded-full"></div>
                  </div>
                )}
              </div>
              {ibanValidation.isValid && (
                <div className="mt-1 text-sm text-green-600">
                  <p>✓ IBAN Válido</p>
                  {ibanValidation.bankName && <p className="text-xs text-gray-500">{ibanValidation.bankName}</p>}
                </div>
              )}
              {ibanValidation.isInvalid && (
                <p className="mt-1 text-sm text-red-600">
                  {ibanValidation.result?.error || 'IBAN Inválido'}
                </p>
              )}
            </div>
          )}
        </div>
      </fieldset>

      {/* Duration */}
      <fieldset>
        <legend className="text-base font-semibold text-text-primary mb-4">
          {t('contracts.wizard.forms.terms.sectionDuration')}
        </legend>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="startDate" className="block text-sm font-medium text-text-primary mb-1">
              {t('contracts.wizard.forms.terms.startDate')}
            </label>
            <input
              id="startDate"
              type="date"
              className="input-field"
              {...register('startDate')}
            />
            {errors.startDate && (
              <p className="mt-1 text-sm text-red-600">{errText(errors.startDate.message as string)}</p>
            )}
          </div>
          <div>
            <label htmlFor="durationMonths" className="block text-sm font-medium text-text-primary mb-1">
              {t('contracts.wizard.forms.terms.durationMonths')}
            </label>
            <input
              id="durationMonths"
              type="number"
              className="input-field"
              placeholder={t('contracts.wizard.placeholders.duration')}
              {...register('durationMonths', { valueAsNumber: true })}
            />
          </div>
        </div>
        <div className="mt-4">
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              {...register('isRenewable')}
              className="rounded border-border-primary text-primary-brand focus:ring-primary-brand"
            />
            <span className="text-sm font-medium text-text-primary">
              {t('contracts.wizard.forms.terms.isRenewable')}
            </span>
          </label>
        </div>
      </fieldset>

      {/* Deposits */}
      <fieldset>
        <legend className="text-base font-semibold text-text-primary mb-4">
          {t('contracts.wizard.forms.terms.sectionDeposits')}
        </legend>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="advanceMonths" className="block text-sm font-medium text-text-primary mb-1">
              {t('contracts.wizard.forms.terms.advanceMonths')}
            </label>
            <input
              id="advanceMonths"
              type="number"
              className="input-field"
              placeholder={t('contracts.wizard.placeholders.advance')}
              {...register('advanceMonths', { valueAsNumber: true })}
            />
            <p className="mt-1 text-xs text-text-secondary">{t('contracts.wizard.forms.terms.advanceMonthsHelper')}</p>
          </div>
          <div>
            <label htmlFor="securityDeposit" className="block text-sm font-medium text-text-primary mb-1">
              {t('contracts.wizard.forms.terms.securityDeposit')} (€)
            </label>
            <input
              id="securityDeposit"
              type="number"
              className="input-field"
              placeholder={t('contracts.wizard.placeholders.rentAmount')}
              {...register('securityDeposit', { valueAsNumber: true })}
            />
          </div>
        </div>
      </fieldset>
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
