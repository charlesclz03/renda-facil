"use client";

import { useApp } from '@/contexts/AppContext';

export default function AzulejoBackground() {
  const { theme } = useApp();

  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none select-none">
      {/* Azulejo Pattern Background */}
      <div 
        className="absolute inset-0 w-full h-full animate-breathe transition-opacity duration-500"
        style={{
          backgroundImage: theme === 'dark' 
            ? `url('/azulejo-dark-new.jpg')` 
            : `url('/azulejo-light-new.jpg')`,
          backgroundRepeat: 'repeat',
          backgroundSize: '256px 256px', // Smaller tiles for more visible, denser pattern
          backgroundPosition: 'center',
          opacity: theme === 'dark' ? 0.25 : 0.20, // Increased opacity for better visibility
          filter: 'blur(0px)', // Removed blur to make pattern clearer
        }}
      />
      
      {/* Enhanced Gradient Overlay for depth and readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-bg-primary/40 via-transparent to-bg-primary/80 dark:from-gray-900/40 dark:via-transparent dark:to-gray-900/80" />
      
      {/* Subtle vignette effect */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-bg-primary/30 dark:to-gray-900/30" />
    </div>
  );
}
