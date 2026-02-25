'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import AuthenticatedLayout from '@/components/AuthenticatedLayout';
import { useApp } from '@/contexts/AppContext';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/useToast';
import { ToastContainer } from '@/components/ui/Toast';
import { Button } from '@/components/ui/Button';
import { supabase } from '@/lib/supabase/client';


// Note: Validation schema defined inside component to access t(), 
// or simpler: keep schema outside but use default map, or accept that Zod messages might need dynamic t() path.
// For now, let's move schema inside component or use t() in render for errors if possible.
// Easiest approach for strict type safety with Zod + i18n is typically moving schema inside or using Zod map.
// Given strict TS, let's keep it simple and just translate the *display* of errors if possible, 
// OR simpler: Move schema inside component to use t().

export default function SettingsPage() {
  const { t, theme, toggleTheme, language, setLanguage } = useApp();

  const ProfileSchema = z.object({
    fullName: z.string().min(2, t('settings.validation.nameShort')),
    email: z.string().email(),
    nif: z.string().regex(/^\d{9}$/, t('settings.validation.nifInvalid')).optional().or(z.literal('')),
    phone: z.string().optional(),
  });

  type ProfileFormData = z.infer<typeof ProfileSchema>;
  const { user, loading } = useAuth();
  const { toasts, removeToast, success, error: showError } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<ProfileFormData>({
    resolver: zodResolver(ProfileSchema),
    defaultValues: {
      fullName: '',
      email: '',
      nif: '',
      phone: '',
    }
  });

  // Load user data
  useEffect(() => {
    if (user) {
      reset({
        fullName: user.user_metadata?.full_name || '',
        email: user.email || '',
        nif: user.user_metadata?.nif || '',
        phone: user.user_metadata?.phone || '',
      });
    }
  }, [user, reset]);

  const onSubmit = async (data: ProfileFormData) => {
    setIsSaving(true);
    try {
      const { error } = await supabase.auth.updateUser({
        data: {
          full_name: data.fullName,
          nif: data.nif,
          phone: data.phone,
        }
      });

      if (error) throw error;

      if (error) throw error;

      success(t('settings.messages.success'));
      setIsEditing(false);
    } catch (err) {
      console.error('Error updating profile:', err);
      showError(t('settings.messages.error'));
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <AuthenticatedLayout>
      <ToastContainer toasts={toasts} onRemove={removeToast} />
      
      <div className="max-w-4xl mx-auto space-y-8 relative z-10">
        {/* ... existing code ... */}
        {/* Note: I'm trusting the tool to keep the surrounding code unmodified if I target correctly */}
        {/* Let's target the exact lines for toasts first */}
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-text-primary dark:text-white mb-2">
            {t('navigation.settings')}
          </h1>
          <p className="text-text-secondary dark:text-gray-400">
            {t('settings.subtitle')}
          </p>
        </div>

        {/* Profile Section */}
        <section className="glass-panel rounded-lg overflow-hidden">
          <div className="p-6 border-b border-white/20 dark:border-gray-700/30 flex justify-between items-center">
            <h2 className="text-lg font-semibold text-text-primary dark:text-white">
              {t('settings.profile.title')}
            </h2>
            <Button 
              variant="secondary" 
              size="sm" 
              onClick={() => setIsEditing(!isEditing)}
              disabled={isSaving}
            >
              {isEditing ? t('common.cancel') : t('common.edit')}
            </Button>
          </div>
          <div className="p-6">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-text-primary dark:text-gray-300 mb-1">
                    {t('settings.profile.fullName')}
                  </label>
                  <input
                    {...register('fullName')}
                    disabled={!isEditing}
                    className="input-field disabled:bg-gray-50 disabled:text-gray-500 dark:disabled:bg-gray-900 dark:disabled:text-gray-500"
                  />
                  {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-primary dark:text-gray-300 mb-1">
                    {t('settings.profile.email')}
                  </label>
                  <input
                    {...register('email')}
                    disabled={true} // Email usually not editable directly
                    className="input-field disabled:bg-gray-50 disabled:text-gray-500 dark:disabled:bg-gray-900 dark:disabled:text-gray-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-primary dark:text-gray-300 mb-1">
                    {t('settings.profile.nif')}
                  </label>
                  <input
                    {...register('nif')}
                    disabled={!isEditing}
                    className="input-field disabled:bg-gray-50 disabled:text-gray-500 dark:disabled:bg-gray-900 dark:disabled:text-gray-500"
                  />
                  {errors.nif && <p className="text-red-500 text-xs mt-1">{errors.nif.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-primary dark:text-gray-300 mb-1">
                    {t('settings.profile.phone')}
                  </label>
                  <input
                    {...register('phone')}
                    disabled={!isEditing}
                    className="input-field disabled:bg-gray-50 disabled:text-gray-500 dark:disabled:bg-gray-900 dark:disabled:text-gray-500"
                  />
                </div>
              </div>
              
              {isEditing && (
                <div className="flex justify-end">
                  <Button type="submit" disabled={isSaving}>
                    {isSaving ? t('settings.messages.saving') : t('common.save')}
                  </Button>
                </div>
              )}
            </form>
          </div>
        </section>

        {/* Preferences Section */}
        <section className="glass-panel rounded-lg overflow-hidden">
          <div className="p-6 border-b border-white/20 dark:border-gray-700/30">
            <h2 className="text-lg font-semibold text-text-primary dark:text-white">
              {t('settings.preferences.title')}
            </h2>
          </div>
          <div className="p-6 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium text-text-primary dark:text-white">{t('settings.preferences.theme')}</h3>
                <p className="text-sm text-text-secondary dark:text-gray-400">{t('settings.preferences.themeDescription')}</p>
              </div>
              <div className="flex bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
                <button
                  onClick={() => theme === 'dark' && toggleTheme()}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                    theme === 'light'
                      ? 'bg-white text-primary-brand shadow-sm'
                      : 'text-gray-500 dark:text-gray-400'
                  }`}
                >
                  Light
                </button>
                <button
                  onClick={() => theme === 'light' && toggleTheme()}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                    theme === 'dark'
                      ? 'bg-gray-600 text-white shadow-sm'
                      : 'text-gray-500 dark:text-gray-400'
                  }`}
                >
                  Dark
                </button>
              </div>
            </div>

            <div className="border-t border-white/20 dark:border-gray-700/30 pt-6 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium text-text-primary dark:text-white">{t('settings.preferences.language')}</h3>
                <p className="text-sm text-text-secondary dark:text-gray-400">{t('settings.preferences.languageDescription')}</p>
              </div>
              <div className="flex bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
                <button
                  onClick={() => setLanguage('pt')}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                    language === 'pt'
                      ? 'bg-white dark:bg-gray-600 text-primary-brand dark:text-white shadow-sm'
                      : 'text-gray-500 dark:text-gray-400'
                  }`}
                >
                  Português
                </button>
                <button
                  onClick={() => setLanguage('en')}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                    language === 'en'
                      ? 'bg-white dark:bg-gray-600 text-primary-brand dark:text-white shadow-sm'
                      : 'text-gray-500 dark:text-gray-400'
                  }`}
                >
                  English
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Security Section */}
        <section className="glass-panel rounded-lg overflow-hidden">
          <div className="p-6 border-b border-white/20 dark:border-gray-700/30">
            <h2 className="text-lg font-semibold text-text-primary dark:text-white">
              {t('settings.security.title')}
            </h2>
          </div>
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium text-text-primary dark:text-white">{t('settings.security.password')}</h3>
                <p className="text-sm text-text-secondary dark:text-gray-400">{t('settings.security.passwordDescription')}</p>
              </div>
              <Button variant="secondary" size="sm">
                {t('settings.security.changePassword')}
              </Button>
            </div>
          </div>
        </section>
      </div>
    </AuthenticatedLayout>
  );
}

