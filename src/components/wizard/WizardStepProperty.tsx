"use client";

import { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useApp } from '@/contexts/AppContext';
import { Button } from '@/components/ui/Button';

const PropertySchema = z.object({
  address: z.string().min(10, { message: 'addressTooShort' }),
  city: z.string().min(2, { message: 'required' }),
  postcode: z.string().min(4, { message: 'required' }),
  propertyType: z.enum(['apartment', 'house', 'room', 'commercial_space', 'office', 'warehouse']),
  status: z.enum(['occupied', 'vacant']).default('vacant'),
  bedrooms: z.string().min(1, { message: 'required' }),
  floor: z.string().min(1, { message: 'required' }),
  articleNumber: z.string().min(1, { message: 'required' }),
  licenseNumber: z.string().optional(),
  hasParking: z.boolean().optional(),
  hasStorage: z.boolean().optional(),
  furnished: z.enum(['yes', 'no', 'partial'], { errorMap: () => ({ message: 'required' }) }),
  energyCertificateLetter: z.enum(['A+', 'A', 'B', 'B-', 'C', 'D', 'E', 'F']).optional(),
  energyCertificateNumber: z.string().optional(),
  image: z.any().optional(), // File object or string URL
});

export type PropertyFormData = z.infer<typeof PropertySchema>;

interface WizardStepPropertyProps {
  defaultValues?: Partial<PropertyFormData>;
  onSave: (values: PropertyFormData) => void;
  onBack: () => void;
}

export default function WizardStepProperty({ defaultValues: initialValues, onSave, onBack }: WizardStepPropertyProps) {
  const { t } = useApp();
  
  const defaultValues = useMemo<PropertyFormData>(() => ({
    address: '',
    city: '',
    postcode: '',
    propertyType: 'apartment',
    status: 'vacant',
    bedrooms: '',
    floor: '',
    articleNumber: '',
    licenseNumber: '',
    hasParking: false,
    hasStorage: false,
    furnished: 'no',
    energyCertificateLetter: undefined,
    energyCertificateNumber: '',
    image: undefined,
    ...initialValues
  }), [initialValues]);

  const { register, handleSubmit, formState: { errors } } = useForm<PropertyFormData>({
    resolver: zodResolver(PropertySchema),
    defaultValues,
    mode: 'onTouched',
  });

  const onSubmit = handleSubmit((data) => {
    onSave(data);
  });

  const errText = (code?: string) => {
    if (!code) return '';
    const map: Record<string, string> = {
      required: t('contracts.wizard.forms.property.errors.required'),
      addressTooShort: t('contracts.wizard.forms.property.errors.addressTooShort'),
    };
    return map[code] || t('contracts.wizard.forms.property.errors.required');
  };

  return (
    <form onSubmit={onSubmit} className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-text-primary dark:text-white mb-2">
          {t('contracts.wizard.steps.property.subtitle')}
        </h2>
      </div>

      {/* Property Address & Postcode */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <label htmlFor="address" className="block text-sm font-medium text-text-primary mb-2">
            {t('contracts.wizard.forms.property.address')}
          </label>
          <textarea
            id="address"
            className="input-field min-h-[100px] resize-y"
            placeholder={t('contracts.wizard.forms.property.addressPlaceholder')}
            {...register('address')}
          />
          <p className="mt-1 text-xs text-text-secondary">{t('contracts.wizard.forms.property.addressHelper')}</p>
          {errors.address && (
            <p className="mt-1 text-sm text-red-600">{errText(errors.address.message)}</p>
          )}
        </div>
        <div className="space-y-4">
          <div>
            <label htmlFor="city" className="block text-sm font-medium text-text-primary mb-2">
              {t('contracts.wizard.forms.property.city')}
            </label>
            <input
              id="city"
              className="input-field"
              placeholder={t('contracts.wizard.placeholders.city')}
              {...register('city')}
            />
            {errors.city && (
              <p className="mt-1 text-sm text-red-600">{errText(errors.city.message)}</p>
            )}
          </div>
          <div>
            <label htmlFor="postcode" className="block text-sm font-medium text-text-primary mb-2">
              {t('contracts.wizard.forms.property.postcode')}
            </label>
            <input
              id="postcode"
              className="input-field"
              placeholder={t('contracts.wizard.placeholders.postalCode')}
              {...register('postcode')}
            />
            {errors.postcode && (
              <p className="mt-1 text-sm text-red-600">{errText(errors.postcode.message)}</p>
            )}
          </div>

          <div>
             <label className="block text-sm font-medium text-text-primary mb-2">
              {t('contracts.wizard.forms.property.status')}
            </label>
            <select
              {...register('status')}
              className="input-field"
            >
              <option value="vacant">{t('dashboard.property.vacant')}</option>
              <option value="occupied">{t('dashboard.property.occupied')}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Legal Info (Article & License) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="articleNumber" className="block text-sm font-medium text-text-primary mb-2">
            {t('contracts.wizard.forms.property.articleNumber')}
          </label>
          <input
            id="articleNumber"
            className="input-field"
            placeholder="U-1234"
            {...register('articleNumber')}
          />
          {errors.articleNumber && (
            <p className="mt-1 text-sm text-red-600">{errText(errors.articleNumber.message)}</p>
          )}
        </div>
        <div>
          <label htmlFor="licenseNumber" className="block text-sm font-medium text-text-primary mb-2">
            {t('contracts.wizard.forms.property.licenseNumber')}
          </label>
          <input
            id="licenseNumber"
            className="input-field"
            placeholder="123/2000"
            {...register('licenseNumber')}
          />
        </div>
      </div>

      {/* Energy Certificate */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="energyCertificateLetter" className="block text-sm font-medium text-text-primary mb-2">
            {t('contracts.wizard.forms.property.energyCertificateClass')}
          </label>
          <select
            id="energyCertificateLetter"
            className="input-field text-text-primary dark:text-white bg-white dark:bg-gray-800"
            {...register('energyCertificateLetter')}
          >
            <option value="">{t('contracts.wizard.forms.property.selectOption')}</option>
            <option value="A+">A+</option>
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="B-">B-</option>
            <option value="C">C</option>
            <option value="D">D</option>
            <option value="E">E</option>
            <option value="F">F</option>
          </select>
        </div>
        <div>
          <label htmlFor="energyCertificateNumber" className="block text-sm font-medium text-text-primary mb-2">
            {t('contracts.wizard.forms.property.energyCertificateNumber')}
          </label>
          <input
            id="energyCertificateNumber"
            className="input-field"
            placeholder="SCE12345678"
            {...register('energyCertificateNumber')}
          />
        </div>
      </div>

      {/* Image Upload */}
      <div>
        <label className="block text-sm font-medium text-text-primary mb-2">
          {t('contracts.wizard.forms.property.image')}
        </label>
        <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 dark:border-gray-700 border-dashed rounded-lg hover:border-primary-brand transition-colors">
          <div className="space-y-1 text-center">
            <svg
              className="mx-auto h-12 w-12 text-gray-400"
              stroke="currentColor"
              fill="none"
              viewBox="0 0 48 48"
              aria-hidden="true"
            >
              <path
                d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div className="flex text-sm text-gray-600 dark:text-gray-400">
              <label
                htmlFor="file-upload"
                className="relative cursor-pointer bg-white dark:bg-gray-800 rounded-md font-medium text-primary-brand hover:text-primary-brand/80 focus-within:outline-none"
              >
                <span>{t('common.uploadFile')}</span>
                <input 
                  id="file-upload" 
                  type="file" 
                  className="sr-only" 
                  accept="image/*"
                  {...register('image')}
                />
              </label>
              <p className="pl-1">{t('common.dragDrop')}</p>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400">{t('contracts.wizard.forms.property.imageHelper')}</p>
          </div>
        </div>
      </div>

      {/* Property Type */}
      <div>
        <label className="block text-sm font-medium text-text-primary mb-2">
          {t('contracts.wizard.forms.property.propertyType')}
        </label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {(['apartment', 'house', 'room', 'commercial_space', 'office', 'warehouse'] as const).map((type) => (
            <label key={type} htmlFor={`propertyType-${type}`} className="inline-flex items-center gap-2 p-3 border border-border-primary rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer">
              <input
                id={`propertyType-${type}`}
                type="radio"
                value={type}
                {...register('propertyType')}
                className="text-primary-brand"
              />
              <span className="text-sm">{t(`contracts.wizard.forms.property.propertyTypes.${type}`)}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Optional Details */}
      <fieldset>
        <legend className="text-base font-semibold text-text-primary mb-4">
          {t('contracts.wizard.forms.property.details')}
        </legend>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <div>
            <label htmlFor="bedrooms" className="block text-sm font-medium text-text-primary mb-1">
              {t('contracts.wizard.forms.property.bedrooms')}
            </label>
            <select
              id="bedrooms"
              className="input-field text-text-primary dark:text-white bg-white dark:bg-gray-800"
              {...register('bedrooms')}
            >
              <option value="">{t('contracts.wizard.forms.property.selectOption')}</option>
              <option value="T0">T0</option>
              <option value="T1">T1</option>
              <option value="T2">T2</option>
              <option value="T3">T3</option>
              <option value="T4">T4</option>
              <option value="T5+">T5+</option>
            </select>
            {errors.bedrooms && (
              <p className="mt-1 text-sm text-red-600">{errText(errors.bedrooms.message)}</p>
            )}
          </div>
          <div>
            <label htmlFor="floor" className="block text-sm font-medium text-text-primary mb-1">
              {t('contracts.wizard.forms.property.floor')}
            </label>
            <select
              id="floor"
              className="input-field text-text-primary dark:text-white bg-white dark:bg-gray-800"
              {...register('floor')}
            >
              <option value="">{t('contracts.wizard.forms.property.selectOption')}</option>
              <option value="R/C">R/C</option>
              <option value="1">1º</option>
              <option value="2">2º</option>
              <option value="3">3º</option>
              <option value="4">4º</option>
              <option value="5">5º</option>
              <option value="6+">6º+</option>
            </select>
            {errors.floor && (
              <p className="mt-1 text-sm text-red-600">{errText(errors.floor.message)}</p>
            )}
          </div>
        </div>

        <div className="mt-6 space-y-4">
          <div className="flex items-center gap-3">
            <input
              id="hasParking"
              type="checkbox"
              {...register('hasParking')}
              className="rounded border-border-primary text-primary-brand focus:ring-primary-brand"
            />
            <label htmlFor="hasParking" className="text-sm font-medium text-text-primary">
              {t('contracts.wizard.forms.property.hasParking')}
            </label>
          </div>
          <div className="flex items-center gap-3">
            <input
              id="hasStorage"
              type="checkbox"
              {...register('hasStorage')}
              className="rounded border-border-primary text-primary-brand focus:ring-primary-brand"
            />
            <label htmlFor="hasStorage" className="text-sm font-medium text-text-primary">
              {t('contracts.wizard.forms.property.hasStorage')}
            </label>
          </div>
        </div>

        <div className="mt-6">
          <label className="block text-sm font-medium text-text-primary mb-2">
            {t('contracts.wizard.forms.property.furnished')}
          </label>
          <div className="flex gap-4">
            {(['no', 'partial', 'yes'] as const).map((option) => (
              <label key={option} htmlFor={`furnished-${option}`} className="inline-flex items-center gap-2">
                <input
                  id={`furnished-${option}`}
                  type="radio"
                  value={option}
                  {...register('furnished')}
                  className="text-primary-brand"
                />
                <span className="text-sm">{t(`contracts.wizard.forms.property.furnishedOptions.${option}`)}</span>
              </label>
            ))}
          </div>
          {errors.furnished && (
            <p className="mt-1 text-sm text-red-600">{errText(errors.furnished.message)}</p>
          )}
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
