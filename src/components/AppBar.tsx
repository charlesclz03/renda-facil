'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/contexts/AppContext';

import { useAuth } from '@/hooks/useAuth';

export default function AppBar() {
  const { theme, toggleTheme, t, language, setLanguage } = useApp();
  const { user } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const router = useRouter();

  return (
    <div className="fixed top-4 right-4 z-50 flex items-center gap-2">
      {/* Language Selector Dropdown */}
      <div className="relative group">
        <button className="flex items-center gap-2 p-2 bg-white dark:bg-gray-800 rounded-lg shadow-md border border-border-primary dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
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

      {/* Theme Toggle */}
      <button
        onClick={toggleTheme}
        className="p-2 bg-white dark:bg-gray-800 rounded-lg shadow-md border border-border-primary dark:border-gray-700 hover:bg-bg-secondary dark:hover:bg-gray-700 transition-colors"
        title={theme === 'light' ? t('landing.nav.theme.dark') : t('landing.nav.theme.light')}
      >
        {theme === 'light' ? (
          <svg className="w-5 h-5 text-text-primary dark:text-gray-200" fill="currentColor" viewBox="0 0 20 20">
            <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
          </svg>
        ) : (
          <svg className="w-5 h-5 text-text-primary dark:text-gray-200" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
          </svg>
        )}
      </button>
    </div>
  );
}
