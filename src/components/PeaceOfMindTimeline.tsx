"use client";

import { useApp } from '@/contexts/AppContext';

export default function PeaceOfMindTimeline() {
  const { t } = useApp();

  const timelineEvents = [
    {
      month: t('landing.timeline.events.today.month'),
      title: t('landing.timeline.events.today.title'),
      description: t('landing.timeline.events.today.desc'),
      icon: "📝",
      color: "bg-teal-500",
    },
    {
      month: t('landing.timeline.events.month12.month'),
      title: t('landing.timeline.events.month12.title'),
      description: t('landing.timeline.events.month12.desc'),
      icon: "📈",
      color: "bg-blue-500",
    },
    {
      month: t('landing.timeline.events.end.month'),
      title: t('landing.timeline.events.end.title'),
      description: t('landing.timeline.events.end.desc'),
      icon: "🔔",
      color: "bg-amber-500",
    },
    {
      month: t('landing.timeline.events.renewal.month'),
      title: t('landing.timeline.events.renewal.title'),
      description: t('landing.timeline.events.renewal.desc'),
      icon: "🔄",
      color: "bg-emerald-500",
    },
  ];

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
            {t('landing.timeline.title')}
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            {t('landing.timeline.subtitle')}
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Line */}
          <div className="absolute top-8 left-0 right-0 h-1 bg-gradient-to-r from-teal-500 via-blue-500 via-amber-500 to-emerald-500 rounded-full hidden md:block" />
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-4">
            {timelineEvents.map((event, index) => (
              <div key={index} className="relative flex flex-col items-center text-center">
                {/* Dot */}
                <div className={`w-16 h-16 rounded-full ${event.color} flex items-center justify-center text-2xl shadow-lg z-10 mb-4`}>
                  {event.icon}
                </div>
                
                {/* Month Badge */}
                <span className="inline-block px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs font-semibold rounded-full mb-2">
                  {event.month}
                </span>
                
                {/* Content */}
                <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-1">
                  {event.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {event.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            {t('landing.timeline.footer')}
          </p>
        </div>
      </div>
    </section>
  );
}
