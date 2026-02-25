"use client";

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import PeaceOfMindTimeline from '@/components/PeaceOfMindTimeline';
import { 
  Building2, 
  FileText, 
  CheckCircle, 
  ShieldCheck, 
  Lock, 
  Gavel, 
  Download, 
  ChevronDown, 
  Menu, 
  X,
  Check,
  Building,
  Briefcase,
  Tag
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useApp } from '@/contexts/AppContext';
import { useAuth } from '@/hooks/useAuth';
import { getSupabaseClient } from '@/lib/supabase/client';
import AzulejoBackground from '@/components/AzulejoBackground';

export default function LandingPage() {
  const router = useRouter();
  const { t, language, setLanguage, theme, toggleTheme } = useApp();
  const { user } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('basico');
  const [scrolled, setScrolled] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);

 useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setIsUserMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = async () => {
    const supabase = getSupabaseClient();
    await supabase.auth.signOut();
    router.push('/');
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-transparent text-text-primary dark:text-white font-sans overflow-x-hidden relative">
      {/* Background Pattern */}
      <AzulejoBackground />
      
      {/* Background color overlay for readability */}
      <div className="fixed inset-0 -z-10 bg-bg-primary dark:bg-gray-900 opacity-85" />

      {/* Header */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-sm border-b border-white/20 dark:border-gray-700/50' : 'bg-white/40 dark:bg-gray-900/40 backdrop-blur-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div 
              className="flex items-center gap-1 cursor-pointer" 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <div className="w-16 h-16 relative">
                <img src="/LOGO.png" alt="Renda Fácil" className="w-full h-full object-contain" />
              </div>
              <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-teal-600 to-teal-500 dark:from-teal-400 dark:to-teal-300">
                Renda Fácil
              </span>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-6">
              <button onClick={() => scrollToSection('how-it-works')} className="text-sm font-medium hover:text-primary-brand transition-colors">
                {t('landing.nav.howItWorks')}
              </button>
              <button onClick={() => scrollToSection('features')} className="text-sm font-medium hover:text-primary-brand transition-colors">
                {t('landing.nav.features')}
              </button>
              <button onClick={() => scrollToSection('pricing')} className="text-sm font-medium hover:text-primary-brand transition-colors">
                {t('landing.nav.pricing')}
              </button>
              <button onClick={() => scrollToSection('faq')} className="text-sm font-medium hover:text-primary-brand transition-colors">
                {t('landing.nav.faq')}
              </button>
            </nav>

            {/* Right Actions */}
            <div className="flex items-center space-x-4">
              {user ? (
                <>
                  {/* Dashboard Link (replaces "New" button) */}
                  <Link href="/dashboard">
                    <Button variant="modern" className="shadow-xl shadow-emerald-500/20 hover:shadow-emerald-500/30 transition-all hover:-translate-y-1 gap-2 px-6 py-3">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                      </svg>
                      <span className="font-medium">{t('navigation.dashboard')}</span>
                    </Button>
                  </Link>

                  {/* Language Selector Dropdown */}
                  <div className="relative group">
                    <button className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                      <div className="w-6 h-4 rounded-[2px] shadow-sm overflow-hidden relative">
                        {language === 'pt' ? (
                          <svg viewBox="0 0 640 480" className="w-full h-full object-cover">
                            <g fillRule="evenodd" strokeWidth="1pt">
                              <path fill="#ff0000" d="M213.333 0H640v480H213.333z"/>
                              <path fill="#006600" d="M0 0h213.333v480H0z"/>
                              <path fill="#ff0" d="M213.333 240a50 50 0 1 1 0-100 50 50 0 0 1 0 100z" transform="matrix(.94 0 0 .94 13.333 14.4)"/>
                            </g>
                          </svg>
                        ) : (
                          <svg viewBox="0 0 640 480" className="w-full h-full object-cover">
                            <path fill="#012169" d="M0 0h640v480H0z"/>
                            <path fill="#FFF" d="M75 0l244 181L562 0h78v62L400 241l240 178v61h-80L320 301 81 480H0v-60l239-178L0 64V0h75z"/>
                            <path fill="#C8102E" d="M424 281l216 159v40L369 281h55zm-184 20l6 35L54 480H0l240-179zM640 0v3L391 191l2-44L590 0h50zM0 0l239 176h-60L0 42V0z"/>
                            <path fill="#FFF" d="M241 0v480h160V0H241zM0 160v160h640V160H0z"/>
                            <path fill="#C8102E" d="M0 193v96h640v-96H0zM273 0v480h96V0h-96z"/>
                          </svg>
                        )}
                      </div>
                      <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    
                    <div className="absolute right-0 mt-2 w-32 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-100 dark:border-gray-700 py-1 hidden group-hover:block animate-in fade-in zoom-in-95 duration-200">
                      <button
                        onClick={() => setLanguage('pt')}
                        className={`w-full text-left px-4 py-2 text-sm flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-gray-700 ${language === 'pt' ? 'bg-gray-50 dark:bg-gray-700/50 font-medium' : 'text-gray-700 dark:text-gray-300'}`}
                      >
                        <div className="w-5 h-3.5 rounded-[1px] shadow-sm overflow-hidden relative">
                          <svg viewBox="0 0 640 480" className="w-full h-full object-cover">
                            <g fillRule="evenodd" strokeWidth="1pt">
                              <path fill="#ff0000" d="M213.333 0H640v480H213.333z"/>
                              <path fill="#006600" d="M0 0h213.333v480H0z"/>
                              <path fill="#ff0" d="M213.333 240a50 50 0 1 1 0-100 50 50 0 0 1 0 100z" transform="matrix(.94 0 0 .94 13.333 14.4)"/>
                            </g>
                          </svg>
                        </div>
                        Português
                      </button>
                      <button
                        onClick={() => setLanguage('en')}
                        className={`w-full text-left px-4 py-2 text-sm flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-gray-700 ${language === 'en' ? 'bg-gray-50 dark:bg-gray-700/50 font-medium' : 'text-gray-700 dark:text-gray-300'}`}
                      >
                        <div className="w-5 h-3.5 rounded-[1px] shadow-sm overflow-hidden relative">
                          <svg viewBox="0 0 640 480" className="w-full h-full object-cover">
                            <path fill="#012169" d="M0 0h640v480H0z"/>
                            <path fill="#FFF" d="M75 0l244 181L562 0h78v62L400 241l240 178v61h-80L320 301 81 480H0v-60l239-178L0 64V0h75z"/>
                            <path fill="#C8102E" d="M424 281l216 159v40L369 281h55zm-184 20l6 35L54 480H0l240-179zM640 0v3L391 191l2-44L590 0h50zM0 0l239 176h-60L0 42V0z"/>
                            <path fill="#FFF" d="M241 0v480h160V0H241zM0 160v160h640V160H0z"/>
                            <path fill="#C8102E" d="M0 193v96h640v-96H0zM273 0v480h96V0h-96z"/>
                          </svg>
                        </div>
                        English
                      </button>
                    </div>
                  </div>

                  {/* User Menu (Profile Dropdown) */}
                  <div className="relative ml-4" ref={userMenuRef}>
                    <button
                      onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                      className="flex items-center focus:outline-none"
                    >
                      <div className="h-9 w-9 rounded-full overflow-hidden border-2 border-gray-200 dark:border-gray-700 hover:border-teal-500 dark:hover:border-teal-500 transition-colors">
                        {user?.user_metadata?.avatar_url ? (
                          <img 
                            src={user.user_metadata.avatar_url} 
                            alt="Profile" 
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="h-full w-full bg-teal-600 flex items-center justify-center text-white font-bold">
                            {user?.email?.[0]?.toUpperCase() || 'U'}
                          </div>
                        )}
                      </div>
                    </button>

                    {/* Dropdown Menu */}
                    {isUserMenuOpen && (
                      <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-gray-800 rounded-md shadow-lg py-1 border border-gray-200 dark:border-gray-700 z-50 animate-in fade-in zoom-in-95 duration-100">
                        <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-700">
                          <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                            {user?.user_metadata?.full_name || 'User'}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                            {user?.email}
                          </p>
                        </div>

                        <div className="px-2 py-2 border-b border-gray-100 dark:border-gray-700">


                          <button
                            onClick={toggleTheme}
                            className="w-full flex items-center justify-between px-2 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md"
                          >
                            <span className="flex items-center gap-2">
                              {theme === 'light' ? (
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                                </svg>
                              ) : (
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                                </svg>
                              )}
                              {theme === 'light' ? 'Light Mode' : 'Dark Mode'}
                            </span>
                            <div className={`w-8 h-4 rounded-full relative transition-colors ${theme === 'dark' ? 'bg-teal-600' : 'bg-gray-300'}`}>
                              <div className={`absolute top-0.5 w-3 h-3 rounded-full bg-white transition-transform`} style={{ left: theme === 'dark' ? '18px' : '2px' }} />
                            </div>
                          </button>
                        </div>
                        
                        <button
                          onClick={() => {
                            router.push('/settings');
                            setIsUserMenuOpen(false);
                          }}
                          className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                        >
                          {t('navigation.settings')}
                        </button>
                        
                        <button
                          onClick={handleLogout}
                          className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                        >
                          {t('navigation.logout')}
                        </button>
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <>
                  {/* Language Selector Dropdown - Match AppBar Style */}
                  <div className="relative group">
                    <button className="flex items-center gap-2 p-2 bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                      <div className="w-6 h-4 rounded-[2px] shadow-sm overflow-hidden relative">
                        {language === 'pt' ? (
                          <svg viewBox="0 0 640 480" className="w-full h-full object-cover">
                            <g fillRule="evenodd" strokeWidth="1pt">
                              <path fill="#ff0000" d="M213.333 0H640v480H213.333z"/>
                              <path fill="#006600" d="M0 0h213.333v480H0z"/>
                              <path fill="#ff0" d="M213.333 240a50 50 0 1 1 0-100 50 50 0 0 1 0 100z" transform="matrix(.94 0 0 .94 13.333 14.4)"/>
                            </g>
                          </svg>
                        ) : (
                          <svg viewBox="0 0 640 480" className="w-full h-full object-cover">
                            <path fill="#012169" d="M0 0h640v480H0z"/>
                            <path fill="#FFF" d="M75 0l244 181L562 0h78v62L400 241l240 178v61h-80L320 301 81 480H0v-60l239-178L0 64V0h75z"/>
                            <path fill="#C8102E" d="M424 281l216 159v40L369 281h55zm-184 20l6 35L54 480H0l240-179zM640 0v3L391 191l2-44L590 0h50zM0 0l239 176h-60L0 42V0z"/>
                            <path fill="#FFF" d="M241 0v480h160V0H241zM0 160v160h640V160H0z"/>
                            <path fill="#C8102E" d="M0 193v96h640v-96H0zM273 0v480h96V0h-96z"/>
                          </svg>
                        )}
                      </div>
                      <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    
                    <div className="absolute right-0 mt-2 w-32 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-100 dark:border-gray-700 py-1 hidden group-hover:block animate-in fade-in zoom-in-95 duration-200">
                      <button
                        onClick={() => setLanguage('pt')}
                        className={`w-full text-left px-4 py-2 text-sm flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-gray-700 ${language === 'pt' ? 'bg-gray-50 dark:bg-gray-700/50 font-medium' : 'text-gray-700 dark:text-gray-300'}`}
                      >
                        <div className="w-5 h-3.5 rounded-[1px] shadow-sm overflow-hidden relative">
                          <svg viewBox="0 0 640 480" className="w-full h-full object-cover">
                            <g fillRule="evenodd" strokeWidth="1pt">
                              <path fill="#ff0000" d="M213.333 0H640v480H213.333z"/>
                              <path fill="#006600" d="M0 0h213.333v480H0z"/>
                              <path fill="#ff0" d="M213.333 240a50 50 0 1 1 0-100 50 50 0 0 1 0 100z" transform="matrix(.94 0 0 .94 13.333 14.4)"/>
                            </g>
                          </svg>
                        </div>
                        Português
                      </button>
                      <button
                        onClick={() => setLanguage('en')}
                        className={`w-full text-left px-4 py-2 text-sm flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-gray-700 ${language === 'en' ? 'bg-gray-50 dark:bg-gray-700/50 font-medium' : 'text-gray-700 dark:text-gray-300'}`}
                      >
                        <div className="w-5 h-3.5 rounded-[1px] shadow-sm overflow-hidden relative">
                          <svg viewBox="0 0 640 480" className="w-full h-full object-cover">
                            <path fill="#012169" d="M0 0h640v480H0z"/>
                            <path fill="#FFF" d="M75 0l244 181L562 0h78v62L400 241l240 178v61h-80L320 301 81 480H0v-60l239-178L0 64V0h75z"/>
                            <path fill="#C8102E" d="M424 281l216 159v40L369 281h55zm-184 20l6 35L54 480H0l240-179zM640 0v3L391 191l2-44L590 0h50zM0 0l239 176h-60L0 42V0z"/>
                            <path fill="#FFF" d="M241 0v480h160V0H241zM0 160v160h640V160H0z"/>
                            <path fill="#C8102E" d="M0 193v96h640v-96H0zM273 0v480h96V0h-96z"/>
                          </svg>
                        </div>
                        English
                      </button>
                    </div>
                  </div>

                  {/* Dark Mode Toggle - Match AppBar Style */}
                  <button
                    onClick={toggleTheme}
                    className="p-2 bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                    title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
                  >
                    {theme === 'light' ? (
                      <svg className="w-5 h-5 text-gray-900 dark:text-gray-200" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                      </svg>
                    ) : (
                      <svg className="w-5 h-5 text-gray-900 dark:text-gray-200" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
                      </svg>
                    )}
                  </button>

                  <div className="hidden md:flex items-center gap-3">
                    <Link href="/login">
                      <Button variant="ghost" className="font-semibold hover:bg-gray-100 dark:hover:bg-gray-800">
                        {t('landing.nav.login')}
                      </Button>
                    </Link>
                    <Link href="/register">
                      <Button variant="modern" className="font-semibold shadow-lg shadow-emerald-500/20">
                        {t('landing.nav.start')}
                      </Button>
                    </Link>
                  </div>
                </>
              )}

              {/* Mobile Menu Button */}
              <button 
                className="md:hidden p-2 text-text-primary dark:text-white"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 p-6 flex flex-col gap-4 shadow-xl">
            <button onClick={() => scrollToSection('how-it-works')} className="text-left py-2 font-medium">{t('landing.nav.howItWorks')}</button>
            <button onClick={() => scrollToSection('features')} className="text-left py-2 font-medium">{t('landing.nav.features')}</button>
            <button onClick={() => scrollToSection('pricing')} className="text-left py-2 font-medium">{t('landing.nav.pricing')}</button>
            <button onClick={() => scrollToSection('faq')} className="text-left py-2 font-medium">{t('landing.nav.faq')}</button>
            
            {/* Mobile Language Selector */}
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
              className="flex items-center justify-between p-3 rounded-lg bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 shadow-sm hover:bg-white dark:hover:bg-gray-700 transition-colors"
            >
              <span className="flex items-center gap-2 text-sm font-medium">
                {theme === 'dark' ? (
                  <svg className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5 text-gray-700" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                  </svg>
                )}
                {theme === 'light' ? 'Light Mode' : 'Dark Mode'}
              </span>
              <div className={`w-8 h-4 rounded-full relative transition-colors ${theme === 'dark' ? 'bg-teal-600' : 'bg-gray-300'}`}>
                <div className={`absolute top-0.5 w-3 h-3 rounded-full bg-white transition-transform`} style={{ left: theme === 'dark' ? '18px' : '2px' }} />
              </div>
            </button>
            
            <div className="flex flex-col gap-3 mt-4">
              {user ? (
                <Link href="/dashboard" className="w-full">
                  <Button variant="primary" className="w-full justify-center">{t('navigation.dashboard')}</Button>
                </Link>
              ) : (
                <>
                  <Link href="/login" className="w-full">
                    <Button variant="ghost" className="w-full justify-center hover:bg-gray-100 dark:hover:bg-gray-800">{t('landing.nav.login')}</Button>
                  </Link>
                  <Link href="/register" className="w-full">
                    <Button variant="modern" className="w-full justify-center shadow-lg shadow-emerald-500/20">{t('landing.nav.start')}</Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      <main className="relative z-10 pt-24">
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 overflow-hidden">
          {/* Background Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-brand/10 rounded-full blur-[100px] -z-10" />
          
          <div className="container mx-auto px-6 text-center relative z-10">
            <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-gray-900/50 backdrop-blur-md border border-teal-500/30 text-teal-400 text-sm font-medium mb-8 animate-fade-in-up shadow-[0_0_20px_rgba(20,184,166,0.15)] hover:shadow-[0_0_30px_rgba(20,184,166,0.3)] hover:border-teal-500/50 transition-all duration-300 group cursor-default">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-teal-500 shadow-[0_0_10px_rgba(20,184,166,0.8)]"></span>
              </span>
              <span className="tracking-wider uppercase text-xs font-bold bg-gradient-to-r from-teal-400 to-cyan-300 bg-clip-text text-transparent">
                {t('landing.hero.badge')}
              </span>
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-text-primary dark:text-white leading-tight max-w-5xl mx-auto mb-6 tracking-tight">
              {t('landing.hero.title')} <br />
              <span className="text-primary-brand relative">
                {t('landing.hero.titleHighlight')}
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-accent-cta/30" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                </svg>
              </span>
            </h1>
            
            <h2 className="text-lg md:text-xl lg:text-2xl text-text-secondary dark:text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed font-light">
              {t('landing.hero.subtitle')}
              <span className="block mt-2 font-medium text-text-primary dark:text-white">
                {t('landing.hero.subtitle2')}
              </span>
            </h2>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/register">
                <Button variant="modern" size="lg" className="text-lg px-8 py-6 shadow-xl shadow-emerald-500/20 hover:shadow-emerald-500/30 transition-all hover:-translate-y-1">
                  {t('landing.hero.ctaPrimary')}
                </Button>
              </Link>
              <Link href="#how-it-works" onClick={(e) => { e.preventDefault(); scrollToSection('how-it-works'); }}>
                <Button variant="secondary" size="lg" className="text-lg px-8 py-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  {t('landing.hero.ctaSecondary')}
                </Button>
              </Link>
            </div>

            <div className="mt-16 flex flex-wrap justify-center gap-8 text-sm text-text-secondary dark:text-gray-400">
              <div className="flex items-center gap-2">
                <CheckCircle className="text-accent-cta w-5 h-5" />
                <span>{t('landing.hero.trust1')}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="text-accent-cta w-5 h-5" />
                <span>{t('landing.hero.trust2')}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="text-accent-cta w-5 h-5" />
                <span>{t('landing.hero.trust3')}</span>
              </div>
            </div>
          </div>
        </section>


        {/* How It Works */}
        <section id="how-it-works" className="py-24 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm border-y border-gray-200 dark:border-gray-800">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('landing.howItWorks.title')}</h2>
              <p className="text-lg text-text-secondary dark:text-gray-400 max-w-2xl mx-auto">
                {t('landing.howItWorks.subtitle')}
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {['step1', 'step2', 'step3', 'step4'].map((step, idx) => {
                const stepData = t(`landing.howItWorks.${step}`) as any;
                const icons = [FileText, CheckCircle, ShieldCheck, Check] as const;
                const Icon = icons[idx] as typeof FileText;
                const bgImages = ['CREATE-HIW.png', 'VALIDATE-HIW.png', 'SIGNIN-HIW.png', 'FINALIZE-HIW.png'];
                
                return (
                  <div key={idx} className="relative group p-8 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                    {/* Background Image */}
                    <div 
                      className="absolute inset-0 bg-cover bg-center opacity-90"
                      style={{ backgroundImage: `url(/${bgImages[idx]})` }}
                    />
                    {/* Dark overlay for better text readability */}
                    <div className="absolute inset-0 bg-gradient-to-b from-gray-900/80 via-gray-900/70 to-gray-900/90" />
                    
                    {/* Content */}
                    <div className="relative z-10">
                      <div className="absolute -top-8 -left-8 w-12 h-12 rounded-xl bg-primary-brand text-white flex items-center justify-center text-xl font-bold shadow-lg">
                        {idx + 1}
                      </div>
                      <div className="mt-4 mb-6 text-primary-brand dark:text-primary-brand">
                        <Icon size={40} strokeWidth={1.5} />
                      </div>
                      <h3 className="text-xl font-bold mb-3 text-white">{stepData.title}</h3>
                      <p className="text-gray-300 mb-6 leading-relaxed">
                        {stepData.desc}
                      </p>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary-brand bg-primary-brand/20 px-3 py-1 rounded-full backdrop-blur-sm">
                        {stepData.badge}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Features / Value Props */}
        <section id="features" className="py-24 overflow-hidden">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <span className="text-primary-brand font-bold tracking-wider text-sm uppercase">{t('landing.features.label')}</span>
                <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-6 leading-tight">
                  {t('landing.features.title')}
                </h2>
                <p className="text-lg text-text-secondary dark:text-gray-400 mb-8">
                  {t('landing.features.subtitle')}
                </p>
                
                <div className="space-y-8">
                  {['feat1', 'feat2', 'feat3'].map((feat, idx) => {
                    const featData = t(`landing.features.${feat}`) as any;
                    const icons = [Gavel, Download, Lock] as const;
                    const Icon = icons[idx] as typeof Gavel;
                    
                    return (
                      <div key={idx} className="flex gap-4">
                        <div className="w-12 h-12 rounded-lg bg-primary-brand/10 flex items-center justify-center shrink-0">
                          <Icon className="text-primary-brand w-6 h-6" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold mb-2">{featData.title}</h3>
                          <p className="text-text-secondary dark:text-gray-400">
                            {featData.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
              
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary-brand/20 to-accent-cta/20 rounded-3xl blur-2xl transform rotate-3"></div>
                <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 p-2 transform -rotate-2 hover:rotate-0 transition-transform duration-500">
                  <Image 
                    src="/how-it-works.png" 
                    alt="Platform Preview" 
                    width={1024} 
                    height={754} 
                    className="rounded-xl object-cover w-full h-auto opacity-90"
                  />
                  
                  {/* Floating Cards */}
                  <div className="absolute -bottom-6 -left-6 bg-white dark:bg-gray-800 p-4 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 flex items-center gap-3 animate-bounce-slow">
                    <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                      <Check className="text-green-600 w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-text-secondary dark:text-gray-400">{t('landing.features.preview.status')}</p>
                      <p className="font-bold text-sm">{t('landing.features.preview.signed')}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Peace of Mind Timeline */}
        <PeaceOfMindTimeline />

        {/* Pricing */}
        <section id="pricing" className="py-24 bg-gray-50 dark:bg-gray-900/50 border-y border-gray-200 dark:border-gray-800">
          <div className="container mx-auto px-6">
            {/* Launch Offer Banner */}
            <div className="max-w-4xl mx-auto bg-gradient-to-r from-amber-200 via-yellow-300 to-amber-200 text-amber-900 py-3 px-4 rounded-full mb-12 flex flex-col md:flex-row items-center justify-center gap-2 md:gap-4 shadow-md text-center">
              <span className="bg-white/40 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">{t('landing.banner.badge')}</span>
              <span className="font-bold text-lg">{t('landing.banner.title')}</span>
              <span className="hidden md:inline text-amber-900/40">|</span>
              <span className="text-sm font-medium">{t('landing.banner.code')}</span>
            </div>

            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('landing.pricing.title')}</h2>
              <p className="text-lg text-text-secondary dark:text-gray-400 max-w-2xl mx-auto">
                {t('landing.pricing.subtitle')}
              </p>
            </div>

            {/* Mobile Tabs */}
            <div className="flex justify-center mb-8 md:hidden">
              <div className="bg-white dark:bg-gray-800 p-1 rounded-lg border border-gray-200 dark:border-gray-700 flex">
                <button 
                  onClick={() => setActiveTab('basico')}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'basico' ? 'bg-primary-brand text-white shadow-md' : 'text-text-secondary dark:text-gray-400'}`}
                >
                  {t('landing.pricing.basic.name')}
                </button>
                <button 
                  onClick={() => setActiveTab('profissional')}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'profissional' ? 'bg-primary-brand text-white shadow-md' : 'text-text-secondary dark:text-gray-400'}`}
                >
                  {t('landing.pricing.pro.name')}
                </button>
                <button 
                  onClick={() => setActiveTab('agencia')}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'agencia' ? 'bg-primary-brand text-white shadow-md' : 'text-text-secondary dark:text-gray-400'}`}
                >
                  {t('landing.pricing.agency.name')}
                </button>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {/* Basic Plan */}
              <div className={`relative overflow-hidden rounded-2xl p-8 border shadow-sm flex flex-col ${activeTab === 'basico' ? 'block' : 'hidden md:flex'} border-gray-200 dark:border-gray-700`}>
                {/* Background Image */}
                <div 
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: 'url(/PRICING.png)' }}
                />
                {/* Dark overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-gray-900/85 via-gray-900/80 to-gray-900/90" />
                
                {/* Content */}
                <div className="relative z-10">
                  <div className="mb-6">
                    <div className="w-12 h-12 bg-gray-700/50 backdrop-blur-sm rounded-xl flex items-center justify-center mb-4">
                      <Tag className="w-6 h-6 text-gray-300" />
                    </div>
                    <h3 className="text-2xl font-bold text-white">{t('landing.pricing.basic.name')}</h3>
                    <p className="text-gray-300 mt-2">{t('landing.pricing.basic.desc')}</p>
                  </div>
                  <div className="mb-8">
                    <span className="text-4xl font-bold text-white">{t('landing.pricing.basic.price')}</span>
                    <span className="text-gray-300 ml-2">{t('landing.pricing.basic.unit')}</span>
                    <p className="text-xs text-gray-400 mt-1">{t('landing.pricing.basic.sub')}</p>
                  </div>
                  <ul className="space-y-4 mb-8 flex-1">
                    {['nrau', 'qes', 'validation', 'archive'].map((feat, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-gray-200">
                        <Check className="w-5 h-5 text-primary-brand shrink-0" />
                        {t(`landing.pricing.features.${feat}`)}
                      </li>
                    ))}
                  </ul>
                  <Link href="/register?plan=basic" className="w-full">
                    <Button variant="outline" className="w-full py-6 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white border-white/30">{t('landing.pricing.basic.cta')}</Button>
                  </Link>
                </div>
              </div>

              {/* Pro Plan */}
              <div className={`relative flex flex-col transform md:-translate-y-4 ${activeTab === 'profissional' ? 'block' : 'hidden md:flex'}`}>
                {/* Badge outside overflow container */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary-brand text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wide shadow-lg z-30">
                  {t('landing.pricing.pro.popular')}
                </div>
                
                {/* Card with overflow-hidden */}
                <div className="relative overflow-hidden rounded-2xl p-8 border shadow-xl flex flex-col border-primary-brand ring-4 ring-primary-brand/30 h-full">
                
                {/* Background Image */}
                <div 
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: 'url(/PRICING.png)' }}
                />
                {/* Dark overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-gray-900/85 via-gray-900/80 to-gray-900/90" />
                
                {/* Content */}
                <div className="relative z-10">
                  <div className="mb-6">
                    <div className="w-12 h-12 bg-primary-brand/20 backdrop-blur-sm rounded-xl flex items-center justify-center mb-4">
                      <Briefcase className="w-6 h-6 text-primary-brand" />
                    </div>
                    <h3 className="text-2xl font-bold text-white">{t('landing.pricing.pro.name')}</h3>
                    <p className="text-gray-300 mt-2">{t('landing.pricing.pro.desc')}</p>
                  </div>
                  <div className="mb-8">
                    <span className="text-4xl font-bold text-white">{t('landing.pricing.pro.price')}</span>
                    <span className="text-gray-300 ml-2">{t('landing.pricing.pro.unit')}</span>
                    <p className="text-xs text-gray-400 mt-1">{t('landing.pricing.pro.sub')}</p>
                  </div>
                  <ul className="space-y-4 mb-8 flex-1">
                    {['allBasic', 'dashboard', 'alerts', 'expenses', 'support'].map((feat, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm font-medium text-gray-200">
                        <Check className="w-5 h-5 text-primary-brand shrink-0" />
                        {t(`landing.pricing.features.${feat}`)}
                      </li>
                    ))}
                  </ul>
                  <Link href="/register?plan=pro" className="w-full">
                    <Button variant="modern" className="w-full py-6 shadow-lg shadow-emerald-500/20">{t('landing.pricing.pro.cta')}</Button>
                  </Link>
                </div>
                </div>
              </div>

              {/* Agency Plan */}
              <div className={`relative overflow-hidden rounded-2xl p-8 border shadow-sm flex flex-col ${activeTab === 'agencia' ? 'block' : 'hidden md:flex'} border-gray-200 dark:border-gray-700`}>
                {/* Background Image */}
                <div 
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: 'url(/PRICING.png)' }}
                />
                {/* Dark overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-gray-900/85 via-gray-900/80 to-gray-900/90" />
                
                {/* Content */}
                <div className="relative z-10">
                  <div className="mb-6">
                    <div className="w-12 h-12 bg-gray-700/50 backdrop-blur-sm rounded-xl flex items-center justify-center mb-4">
                      <Building className="w-6 h-6 text-gray-300" />
                    </div>
                    <h3 className="text-2xl font-bold text-white">{t('landing.pricing.agency.name')}</h3>
                    <p className="text-gray-300 mt-2">{t('landing.pricing.agency.desc')}</p>
                  </div>
                  <div className="mb-8">
                    <span className="text-3xl font-bold text-white">{t('landing.pricing.agency.price')}</span>
                    <p className="text-xs text-gray-400 mt-1">{t('landing.pricing.agency.sub')}</p>
                  </div>
                  <ul className="space-y-4 mb-8 flex-1">
                    {['allPro', 'multiUser', 'api', 'whiteLabel', 'manager'].map((feat, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-gray-200">
                        <Check className="w-5 h-5 text-primary-brand shrink-0" />
                        {t(`landing.pricing.features.${feat}`)}
                      </li>
                    ))}
                  </ul>
                  <Link href="mailto:sales@rendafacil.pt" className="w-full">
                    <Button variant="outline" className="w-full py-6 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white border-white/30">{t('landing.pricing.agency.cta')}</Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-24">
          <div className="container mx-auto px-6 max-w-3xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('landing.faq.title')}</h2>
            </div>

            <div className="space-y-4">
              {['q1', 'q2', 'q3', 'q4'].map((q, idx) => (
                <details key={idx} className="group bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 cursor-pointer transition-all duration-300 hover:border-primary-brand/50">
                  <summary className="flex justify-between items-center font-bold text-lg list-none">
                    {t(`landing.faq.${q}`)}
                    <ChevronDown className="transition-transform group-open:rotate-180 text-primary-brand" />
                  </summary>
                  <p className="mt-4 text-text-secondary dark:text-gray-400 leading-relaxed">
                    {t(`landing.faq.${q.replace('q', 'a')}`)}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 py-12">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="relative w-8 h-8 opacity-80">
                <Image 
                  src="/LOGO.png" 
                  alt="Renda Fácil Logo" 
                  fill
                  className="object-contain"
                />
              </div>
              <span className="font-bold text-text-primary dark:text-white">Renda Fácil</span>
            </div>
            <p className="text-sm text-text-secondary dark:text-gray-500">
              {t('landing.footer.rights')}
            </p>
            <div className="flex gap-6 text-sm font-medium text-text-secondary dark:text-gray-500">
              <Link href="/terms" className="hover:text-primary-brand transition-colors">{t('landing.footer.terms')}</Link>
              <Link href="/privacy" className="hover:text-primary-brand transition-colors">{t('landing.footer.privacy')}</Link>
              <Link href="mailto:suporte@rendafacil.pt" className="hover:text-primary-brand transition-colors">{t('landing.footer.contact')}</Link>
            </div>
          </div>
        </div>
        
        {/* Legal Disclaimer */}
        <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-800 text-center">
          <p className="text-xs text-gray-400 dark:text-gray-600 max-w-4xl mx-auto leading-relaxed">
            {t('common.liabilityDisclaimer')}
          </p>
        </div>
    </footer>
    </div>
  );
}
