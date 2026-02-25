'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Link from 'next/link';
import { useApp } from '@/contexts/AppContext';
import { getSupabaseClient } from '@/lib/supabase/client';
import { ArrowLeft } from 'lucide-react';
import AzulejoBackground from '@/components/AzulejoBackground';

const ForgotSchema = z.object({
  email: z.string().email('Email inválido'),
});

type ForgotFormData = z.infer<typeof ForgotSchema>;

export default function ForgotPasswordPage() {
  const { t, theme } = useApp();
  const [isSuccess, setIsSuccess] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotFormData>({
    resolver: zodResolver(ForgotSchema),
  });

  const onSubmit = async (data: ForgotFormData) => {
    setServerError(null);
    try {
      const supabase = getSupabaseClient();
      const { error } = await supabase.auth.resetPasswordForEmail(data.email, {
        redirectTo: `${window.location.origin}/auth/callback?next=/settings/profile`,
      });

      if (error) throw error;
      setIsSuccess(true);
    } catch (err: any) {
      setServerError(err.message || 'Ocorreu um erro ao enviar o email.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-bg-primary dark:bg-gray-900 px-4">
      <AzulejoBackground />
      
      <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 p-8 relative z-10">
        <div className="mb-6">
          <Link href="/login" className="inline-flex items-center text-sm text-text-secondary dark:text-gray-400 hover:text-primary-brand transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            {t('common.back') || 'Voltar'}
          </Link>
        </div>

        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary-brand/10 rounded-full flex items-center justify-center mx-auto mb-4">
             <svg className="w-8 h-8 text-primary-brand" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
             </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Recuperar Palavra-passe</h1>
          <p className="text-text-secondary dark:text-gray-400 text-sm">
            Introduza o seu email para receber um link de recuperação.
          </p>
        </div>

        {isSuccess ? (
          <div className="text-center p-6 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-100 dark:border-green-800">
            <h3 className="text-green-800 dark:text-green-300 font-semibold mb-2">Email Enviado!</h3>
            <p className="text-sm text-green-700 dark:text-green-400">
              Verifique a sua caixa de entrada (e spam) para redefinir a sua senha.
            </p>
            <div className="mt-6">
              <Link href="/login" className="text-primary-brand font-semibold hover:underline text-sm">
                Ir para Login
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {serverError && (
              <div className="p-3 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-300 text-sm rounded-md">
                {serverError}
              </div>
            )}

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Email
              </label>
              <input
                id="email"
                type="email"
                {...register('email')}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-brand focus:border-primary-brand dark:bg-gray-700 dark:text-white"
                placeholder="seu@email.com"
              />
              {errors.email && (
                <p className="mt-1 text-xs text-status-error">{errors.email.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-primary-brand text-white py-3 rounded-lg font-semibold hover:bg-primary-brand/90 transition-all disabled:opacity-70"
            >
              {isSubmitting ? 'A enviar...' : 'Enviar Link de Recuperação'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
