import React from 'react';
import { SectionData } from '../types';

interface InfoCardProps {
  data: SectionData;
}

const colorClasses = {
  teal: {
    bg: 'bg-teal-50',
    border: 'border-teal-200',
    iconBg: 'bg-teal-100',
    iconColor: 'text-teal-600',
    title: 'text-teal-900',
    accent: 'text-teal-700'
  },
  emerald: {
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    iconBg: 'bg-emerald-100',
    iconColor: 'text-emerald-600',
    title: 'text-emerald-900',
    accent: 'text-emerald-700'
  },
  rose: {
    bg: 'bg-rose-50',
    border: 'border-rose-200',
    iconBg: 'bg-rose-100',
    iconColor: 'text-rose-600',
    title: 'text-rose-900',
    accent: 'text-rose-700'
  },
  blue: {
    bg: 'bg-sky-50',
    border: 'border-sky-200',
    iconBg: 'bg-sky-100',
    iconColor: 'text-sky-600',
    title: 'text-sky-900',
    accent: 'text-sky-700'
  }
};

export const InfoCard: React.FC<InfoCardProps> = ({ data }) => {
  const theme = colorClasses[data.colorTheme];
  const Icon = data.icon;

  return (
    <div className={`h-full p-7 rounded-2xl border-2 ${theme.bg} ${theme.border} shadow-sm hover:shadow-md transition-shadow duration-300 relative overflow-hidden group`}>
      {/* Decorative background blob */}
      <div className={`absolute -right-6 -top-6 w-32 h-32 rounded-full ${theme.iconBg} opacity-50 group-hover:scale-150 transition-transform duration-500 ease-out`} />

      <div className="relative z-10">
        <div className="flex items-center gap-4 mb-5">
          <div className={`p-3.5 rounded-xl ${theme.iconBg} ${theme.iconColor} shadow-sm`}>
            <Icon size={32} strokeWidth={2.5} />
          </div>
          <div>
            <h3 className={`text-2xl font-bold ${theme.title}`}>{data.title}</h3>
            {data.subtitle && <p className={`text-lg font-medium ${theme.accent}`}>{data.subtitle}</p>}
          </div>
        </div>

        <ul className="space-y-4">
          {data.points.map((point, index) => (
            <li key={index} className="flex items-start gap-3 text-slate-700">
              <span className={`mt-2 w-2 h-2 rounded-full flex-shrink-0 ${theme.iconColor} bg-current`} />
              <div className="text-lg leading-relaxed">
                {point.label && <span className="font-bold block text-slate-900 mb-1 text-xl">{point.label}</span>}
                <span className={point.highlight ? `font-bold ${theme.accent} bg-white px-1.5 py-0.5 rounded shadow-sm` : ''}>
                  {point.text}
                </span>
              </div>
            </li>
          ))}
        </ul>
        
        {data.footer && (
          <div className={`mt-5 pt-4 border-t ${theme.border} text-sm ${theme.accent} italic`}>
            {data.footer}
          </div>
        )}
      </div>
    </div>
  );
};