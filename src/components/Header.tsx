"use client";

import Link from 'next/link';
import Image from 'next/image';
import { Home } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/Button';
import AppBar from '@/components/AppBar';

import { useApp } from '@/contexts/AppContext';

export default function Header() {
  const { user } = useAuth();
  const { t } = useApp();

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 relative">
              <Image 
                src="/LOGO.png" 
                alt="Renda Fácil" 
                fill
                className="object-contain"
              />
            </div>
            <span className="text-xl font-bold text-gray-900 dark:text-white">
              Renda Fácil
            </span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/pricing" className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-primary-brand transition-colors">
              {t('landing.nav.pricing')}
            </Link>
            <Link href="/#features" className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-primary-brand transition-colors">
              {t('landing.nav.features')}
            </Link>
            <Link href="#" className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-primary-brand transition-colors">
              {t('landing.nav.about')}
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <AppBar />
            
            {user ? (
              <Link href="/dashboard">
                <Button variant="modern" className="shadow-xl shadow-emerald-500/20 hover:shadow-emerald-500/30 transition-all hover:-translate-y-1 gap-2 px-6 py-3">
                  <Home className="w-4 h-4" />
                  {t('navigation.dashboard')}
                </Button>
              </Link>
            ) : (
              <div className="flex items-center gap-2">
                <Link href="/login">
                  <Button variant="ghost" className="hover:bg-gray-100 dark:hover:bg-gray-800">{t('landing.nav.login')}</Button>
                </Link>
                <Link href="/register">
                  <Button variant="modern" className="shadow-lg shadow-emerald-500/20">{t('landing.nav.register')}</Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
