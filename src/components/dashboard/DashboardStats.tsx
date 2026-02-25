"use client";

import { useApp } from '@/contexts/AppContext';

interface DashboardStatsProps {
  totalRevenue: number;
  activeContracts: number;
  occupancyRate: number;
  activeProperties: number;
}

export default function DashboardStats({ totalRevenue, activeContracts, occupancyRate, activeProperties }: DashboardStatsProps) {
  const { t } = useApp();

  const stats = [
    {
      label: t('dashboard.stats.revenue'),
      value: `${totalRevenue}€`,
      icon: (
        <svg className="w-3.5 h-3.5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      color: 'text-emerald-600 dark:text-emerald-400',
    },
    {
      label: t('dashboard.stats.active'),
      value: activeContracts.toString(),
      icon: (
        <svg className="w-3.5 h-3.5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      color: 'text-blue-600 dark:text-blue-400',
    },
    {
      label: t('dashboard.stats.properties'),
      value: activeProperties.toString(),
      icon: (
        <svg className="w-3.5 h-3.5 text-teal-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
      color: 'text-teal-600 dark:text-teal-400',
    },
    {
      label: t('dashboard.stats.occupancy'),
      value: `${occupancyRate}%`,
      icon: (
        <svg className="w-3.5 h-3.5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      ),
      color: 'text-purple-600 dark:text-purple-400',
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="glass-panel rounded-lg px-3 py-2.5 flex items-center justify-between hover:bg-white/50 dark:hover:bg-gray-800/50 transition-colors border border-white/20 dark:border-gray-700/30 shadow-sm"
        >
          <div className="flex flex-col">
            <span className="text-xs font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-0.5">{stat.label}</span>
            <span className="text-lg font-bold text-gray-700 dark:text-white leading-tight">{stat.value}</span>
          </div>
          <div className={`p-1.5 rounded-full bg-gray-100/50 dark:bg-gray-700/50 ${stat.color}`}>
            {stat.icon}
          </div>
        </div>
      ))}
    </div>
  );
}
