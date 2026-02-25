/**
 * Button Component
 * 
 * Implements the three button styles from the design system:
 * - Primary (Green CTA)
 * - Secondary (Teal outline)
 * - Premium (Gold)
 * 
 * Design System: DESIGN.md - Section 6
 */

import { ReactNode, ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'premium' | 'ghost' | 'outline' | 'modern';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  icon?: ReactNode;
  children: ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  icon,
  children,
  className = '',
  disabled,
  ...props
}: ButtonProps) {
  const baseClasses = 'font-semibold rounded-xl transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2';

  const variantClasses = {
    primary: 'bg-accent-cta text-white hover:bg-accent-cta/90 focus:ring-accent-cta',
    secondary: 'bg-gray-900/40 backdrop-blur-md border border-teal-500/50 text-teal-400 hover:bg-teal-500/10 hover:border-teal-400 hover:text-teal-300 shadow-[0_0_15px_rgba(20,184,166,0.1)] hover:shadow-[0_0_25px_rgba(20,184,166,0.2)] transition-all duration-300',
    premium: 'bg-accent-premium text-white hover:bg-accent-premium/90 focus:ring-accent-premium',
    modern: 'bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white shadow-lg shadow-emerald-500/30 border border-emerald-400/20 relative overflow-hidden after:absolute after:inset-0 after:bg-gradient-to-r after:from-transparent after:via-white/20 after:to-transparent after:-translate-x-full hover:after:translate-x-full after:transition-transform after:duration-500',
    ghost: 'bg-transparent text-text-primary hover:bg-gray-100 dark:hover:bg-gray-800 focus:ring-gray-500',
    outline: 'bg-transparent border border-gray-600 text-gray-300 hover:border-gray-400 hover:text-white hover:bg-white/5 backdrop-blur-sm transition-all duration-300',
  };

  const sizeClasses = {
    sm: 'py-2 px-4 text-sm',
    md: 'py-3 px-6 text-base',
    lg: 'py-4 px-8 text-lg',
  };

  const widthClass = fullWidth ? 'w-full' : '';

  return (
    <button
      className={`
        ${baseClasses}
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${widthClass}
        ${className}
      `.trim()}
      disabled={disabled}
      {...props}
    >
      {icon}
      {children}
    </button>
  );
}
