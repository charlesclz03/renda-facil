/**
 * Tailwind CSS Configuration
 * 
 * Design System: Based on DESIGN.md
 * - 8-point spacing system
 * - Portuguese Azulejo modular structure
 * - Authoritative Trust aesthetic (Rádio Renascença)
 */

import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class', // Enable dark mode with class strategy
  theme: {
    extend: {
      colors: {
        // Primary - Deep Teal (Structural, Trust)
        'primary-brand': '#007788',
        
        // Accent - Vibrant Green (CTA, Income, Growth)
        'accent-cta': '#00B066',
        
        // Accent - Muted Gold (Premium Features)
        'accent-premium': '#B8860B',
        
        // Neutral Backgrounds
        'bg-primary': 'var(--bg-primary)',
        'bg-secondary': 'var(--bg-secondary)',
        
        // Text Colors
        'text-primary': 'var(--text-primary)',
        'text-secondary': 'var(--text-secondary)',
        
        // Borders
        'border-primary': 'var(--border-primary)',
        
        // Status Colors
        'status-error': '#DC3545',
        'status-warning': '#FFC107',
        'status-success': '#28A745',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // Type Scale (8pt system)
        'display': ['3.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '700' }],
        'h1': ['2.5rem', { lineHeight: '1.2', letterSpacing: '-0.015em', fontWeight: '700' }],
        'h2': ['2rem', { lineHeight: '1.3', letterSpacing: '-0.01em', fontWeight: '700' }],
        'h3': ['1.5rem', { lineHeight: '1.4', letterSpacing: '0em', fontWeight: '600' }],
        'h4': ['1.25rem', { lineHeight: '1.5', letterSpacing: '0em', fontWeight: '600' }],
        'body': ['1rem', { lineHeight: '1.6', letterSpacing: '0em', fontWeight: '400' }],
        'small': ['0.875rem', { lineHeight: '1.5', letterSpacing: '0.01em', fontWeight: '400' }],
        'button': ['1rem', { lineHeight: '1.5', letterSpacing: '0.01em', fontWeight: '600' }],
      },
      spacing: {
        // 8-point spacing system (extends default)
        // Already includes: 0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 5, 6, 7, 8, 9, 10, 11, 12, etc.
      },
      borderRadius: {
        'card': '8px', // Standard card border radius
      },
      boxShadow: {
        'card': '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
        'card-hover': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      },
      animation: {
        'breathe': 'breathe 10s ease-in-out infinite',
      },
      keyframes: {
        breathe: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.05)' },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};

export default config;
