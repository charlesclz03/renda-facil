'use client';

/**
 * Register / Sign Up Page
 * 
 * Design Blueprint: DESIGN.md - Section 7.1 (Similar to Login Page)
 * 
 * Layout: 2-column responsive layout
 * - Left: Primary-brand (Teal #007788) branding panel with Azulejo texture
 * - Right: White form panel with registration fields
 * 
 * Brand: Authoritative Trust (Rádio Renascença aesthetic)
 */

import { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuth } from '@/hooks/useAuth';
import { logger } from '@/lib/logger';
import { sanitizeEmail, sanitizeString } from '@/utils/sanitize';

// Register form validation schema
const RegisterSchema = z.object({
  fullName: z
    .string()
    .min(2, 'Nome deve ter no mínimo 2 caracteres')
    .max(100, 'Nome muito longo')
    .transform(sanitizeString),
  email: z
    .string()
    .min(1, 'Email é obrigatório')
    .trim()
    .toLowerCase()
    .email('Email inválido'),
  password: z
    .string()
    .min(8, 'Senha deve ter no mínimo 8 caracteres')
    .max(100, 'Senha muito longa'),
  confirmPassword: z
    .string()
    .min(1, 'Confirmação de senha é obrigatória'),
  terms: z
    .boolean()
    .refine((val) => val === true, 'Você deve aceitar os termos'),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'As senhas não coincidem',
  path: ['confirmPassword'],
});

type RegisterFormData = z.infer<typeof RegisterSchema>;

export default function RegisterPage() {
  const router = useRouter();
  const { t, language, setLanguage, theme, toggleTheme } = useApp();
  const { signUp, signInWithGoogle } = useAuth();
  const [success, setSuccess] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(RegisterSchema),
    mode: 'onBlur',
    defaultValues: {
      terms: false,
    },
  });

  const onSubmit = async (data: RegisterFormData) => {
    setServerError(null);

    try {
      const { error: signUpError } = await signUp(data.email, data.password, {
        full_name: data.fullName,
      });

      if (signUpError) {
        logger.error('Registration error:', signUpError);
        setServerError(signUpError.message);
        return;
      }

      setSuccess(true);
      // Wait 2 seconds then redirect to login
      setTimeout(() => {
        router.push('/login');
      }, 2000);
    } catch (err) {
      logger.error('Registration error:', err);
      setServerError('Ocorreu um erro inesperado. Por favor, tente novamente.');
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Column - Branding Panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-primary-brand relative overflow-hidden">
        {/* Azulejo Pattern Background */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: theme === 'dark' 
              ? `url('/azulejo-dark-new.jpg')` 
              : `url('/azulejo-light-new.jpg')`,
            backgroundRepeat: 'repeat',
            backgroundSize: '256px 256px',
            backgroundPosition: 'center',
            filter: 'brightness(1.2) contrast(0.8)',
          }}
        />
        
        {/* Branding Content */}
        <div className="relative z-10 flex flex-col justify-center px-16 w-full">
          {/* Logo */}
          <div className="mb-12">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 relative">
                <img src="/LOGO.png" alt="RendaFacil" className="w-full h-full object-contain" />
              </div>
              <div className="text-white text-4xl font-bold tracking-wide">RendaFacil</div>
            </div>
          </div>

          {/* Brand Promise */}
          <div className="space-y-8">
            <h2 className="text-white text-6xl font-bold leading-tight tracking-tight">
              {t('authBrand.headline.l1')}<br />
              {t('authBrand.headline.l2')}
            </h2>
            <p className="text-white/90 text-2xl font-light max-w-lg leading-relaxed">
              {t('authBrand.pitch')}
            </p>
          </div>

          {/* Benefits List */}
          <div className="mt-12 space-y-4 text-white/90">
            <div className="flex items-start gap-3">
              <svg className="w-6 h-6 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>{t('authBrand.benefits.nrau')}</span>
            </div>
            <div className="flex items-start gap-3">
              <svg className="w-6 h-6 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>{t('authBrand.benefits.qes')}</span>
            </div>
            <div className="flex items-start gap-3">
              <svg className="w-6 h-6 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>{t('authBrand.benefits.taxIntegration')}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column - Registration Form */}
      <div className="flex-1 flex items-center justify-center px-8 py-12 bg-bg-primary dark:bg-gray-900">
        <div className="w-full max-w-md">
          {/* Top Controls - Language and Dark Mode */}
          <div className="mb-6 flex items-center justify-end gap-3">
            {/* Language Selector */}
            <div className="flex items-center space-x-1 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-lg p-1 shadow-sm border border-gray-200/50 dark:border-gray-700/50">
              <button
                onClick={() => setLanguage('en')}
                className={`p-1.5 rounded-md transition-all ${
                  language === 'en'
                    ? 'bg-white dark:bg-gray-600 shadow-sm ring-1 ring-black/5 dark:ring-white/10'
                    : 'hover:bg-gray-50/50 dark:hover:bg-gray-600/50 opacity-50 hover:opacity-100'
                }`}
                title="English"
              >
                <svg className="w-6 h-4 rounded-[2px] shadow-sm" viewBox="0 0 640 480">
                  <path fill="#012169" d="M0 0h640v480H0z"/>
                  <path fill="#FFF" d="M75 0l244 181L562 0h78v62L400 241l240 178v61h-80L320 301 81 480H0v-60l239-178L0 64V0h75z"/>
                  <path fill="#C8102E" d="M424 281l216 159v40L369 281h55zm-184 20l6 35L54 480H0l240-179zM640 0v3L391 191l2-44L590 0h50zM0 0l239 176h-60L0 42V0z"/>
                  <path fill="#FFF" d="M241 0v480h160V0H241zM0 160v160h640V160H0z"/>
                  <path fill="#C8102E" d="M0 193v96h640v-96H0zM273 0v480h96V0h-96z"/>
                </svg>
              </button>
              <button
                onClick={() => setLanguage('pt')}
                className={`p-1.5 rounded-md transition-all ${
                  language === 'pt'
                    ? 'bg-white dark:bg-gray-600 shadow-sm ring-1 ring-black/5 dark:ring-white/10'
                    : 'hover:bg-gray-50/50 dark:hover:bg-gray-600/50 opacity-50 hover:opacity-100'
                }`}
                title="Português"
              >
                <svg className="w-6 h-4 rounded-[2px] shadow-sm" viewBox="0 0 640 480">
                  <g fillRule="evenodd" strokeWidth="1pt">
                    <path fill="#ff0000" d="M213.333 0H640v480H213.333z"/>
                    <path fill="#006600" d="M0 0h213.333v480H0z"/>
                    <path fill="#ff0" d="M213.333 240a50 50 0 1 1 0-100 50 50 0 0 1 0 100z" transform="matrix(.94 0 0 .94 13.333 14.4)"/>
                  </g>
                </svg>
              </button>
            </div>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 shadow-sm hover:bg-white dark:hover:bg-gray-700 transition-colors"
              aria-label="Toggle dark mode"
            >
              {theme === 'dark' ? (
                <svg className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
                </svg>
              ) : (
                <svg className="w-5 h-5 text-gray-700" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                </svg>
              )}
            </button>
          </div>

          {/* Mobile Logo - Only shown on small screens */}

          {/* Card Container */}
          <div className="bg-white border border-border-primary rounded-lg shadow-sm p-8">
            {/* Logo */}
            <div className="mb-12">
              <div className="w-24 h-24 relative mb-4">
                 <img src="/LOGO.png" alt="Renda Fácil" className="w-full h-full object-contain" />
              </div>
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                {t('register.title')}
              </h1>
              <p className="text-gray-600 dark:text-gray-400 text-lg">
                {t('register.subtitle')}
              </p>
            </div>

            {/* Success Message */}
            {success && (
              <div className="mb-6 p-4 bg-green-50 border border-accent-cta rounded-md">
                <p className="text-accent-cta text-sm font-medium">
                  ✓ {t('registerEx.success')}
                </p>
              </div>
            )}

            {/* Error Message */}
            {serverError && (
              <div className="mb-6 p-4 bg-red-50 border border-status-error rounded-md">
                <p className="text-status-error text-sm">{serverError}</p>
              </div>
            )}


            {/* Google Sign Up */}
            <div className="mb-6">
              <button
                type="button"
                onClick={async () => {
                  const { error } = await signInWithGoogle();
                  if (error) setServerError(error.message);
                }}
                className="w-full flex items-center justify-center gap-3 bg-white dark:bg-gray-700 text-text-primary dark:text-white font-medium py-3 px-6 border border-border-primary dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-brand focus:ring-offset-2"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    fill="#EA4335"
                  />
                </svg>
                {t('login.google')}
              </button>
            </div>

            {/* Divider */}
            <div className="mb-6 flex items-center">
              <div className="flex-1 border-t border-border-primary dark:border-gray-600"></div>
              <span className="px-4 text-sm text-text-secondary dark:text-gray-400">{t('common.or')}</span>
              <div className="flex-1 border-t border-border-primary dark:border-gray-600"></div>
            </div>

            {/* Registration Form */}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              {/* Full Name Field */}
              <div>
                <label 
                  htmlFor="fullName" 
                  className="block text-sm font-semibold text-text-primary dark:text-gray-200 mb-2"
                >
                  {t('register.fullName')}
                </label>
                <input
                  id="fullName"
                  type="text"
                  {...register('fullName')}
                  className="w-full px-4 py-3 border border-border-primary dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-brand focus:border-primary-brand transition-colors"
                  placeholder="João Silva"
                  disabled={isSubmitting || success}
                />
                {errors.fullName && (
                  <p className="mt-1 text-sm text-status-error">{errors.fullName.message}</p>
                )}
              </div>

              {/* Email Field */}
              <div>
                <label 
                  htmlFor="email" 
                  className="block text-sm font-semibold text-text-primary dark:text-gray-200 mb-2"
                >
                  {t('login.email')}
                </label>
                <input
                  id="email"
                  type="email"
                  {...register('email')}
                  className="w-full px-4 py-3 border border-border-primary dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-brand focus:border-primary-brand transition-colors"
                  placeholder="seu@email.com"
                  disabled={isSubmitting || success}
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-status-error">{errors.email.message}</p>
                )}
              </div>

              {/* Password Field */}
              <div>
                <label 
                  htmlFor="password" 
                  className="block text-sm font-semibold text-text-primary dark:text-gray-200 mb-2"
                >
                  {t('login.password')}
                </label>
                <input
                  id="password"
                  type="password"
                  {...register('password')}
                  className="w-full px-4 py-3 border border-border-primary dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-brand focus:border-primary-brand transition-colors"
                  placeholder={t('registerEx.passwordHelper')}
                  disabled={isSubmitting || success}
                />
                {errors.password && (
                  <p className="mt-1 text-sm text-status-error">{errors.password.message}</p>
                )}
                <p className="text-xs text-text-secondary mt-1">
                  {t('registerEx.passwordHelper')}
                </p>
              </div>

              {/* Confirm Password Field */}
              <div>
                <label 
                  htmlFor="confirmPassword" 
                  className="block text-sm font-semibold text-text-primary dark:text-gray-200 mb-2"
                >
                  {t('register.confirmPassword')}
                </label>
                <input
                  id="confirmPassword"
                  type="password"
                  {...register('confirmPassword')}
                  className="w-full px-4 py-3 border border-border-primary dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-brand focus:border-primary-brand transition-colors"
                  placeholder="••••••••"
                  disabled={isSubmitting || success}
                />
                {errors.confirmPassword && (
                  <p className="mt-1 text-sm text-status-error">{errors.confirmPassword.message}</p>
                )}
              </div>

              {/* Terms Checkbox */}
              <div className="flex items-start">
                <input
                  type="checkbox"
                  {...register('terms')}
                  className="w-4 h-4 mt-0.5 text-primary-brand border-border-primary rounded focus:ring-primary-brand"
                  disabled={isSubmitting || success}
                />
                <label className="ml-2 text-sm text-text-secondary">
                  {t('legal.consentAgreeTo')}{' '}
                  <a href="/terms" className="text-primary-brand hover:underline font-medium">
                    {t('legal.terms')}
                  </a>{' '}
                  {t('common.and')}{' '}
                  <a href="/privacy" className="text-primary-brand hover:underline font-medium">
                    {t('legal.privacy')}
                  </a>
                </label>
                {errors.terms && (
                  <p className="mt-1 text-sm text-status-error">{errors.terms.message}</p>
                )}
              </div>

              {/* Submit Button - Full width, Accent Green */}
              <button
                type="submit"
                disabled={isSubmitting || success}
                className="w-full bg-accent-cta text-white font-semibold py-3 px-6 rounded-md hover:bg-accent-cta/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-accent-cta focus:ring-offset-2"
              >
                {isSubmitting ? t('register.loading') : success ? t('registerEx.success') : t('register.button')}
              </button>
            </form>

            {/* Divider */}
            <div className="my-8 flex items-center">
              <div className="flex-1 border-t border-border-primary"></div>
              <span className="px-4 text-sm text-text-secondary">{t('common.or')}</span>
              <div className="flex-1 border-t border-border-primary"></div>
            </div>

            {/* Login Link */}
            <div className="text-center">
              <p className="text-sm text-text-secondary">
                {t('register.hasAccount')}{' '}
                <button
                  type="button"
                  onClick={() => router.push('/login')}
                  className="text-primary-brand font-semibold hover:underline"
                >
                  {t('register.login')}
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
