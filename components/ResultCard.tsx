
import React from 'react';

interface ResultCardProps {
  title: string;
  content: string;
  icon: React.ReactNode;
  color: string;
}

export const ResultCard: React.FC<ResultCardProps> = ({ title, content, icon, color }) => {
  return (
    <div className={`group relative p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md transition-all duration-300 hover:scale-[1.02] hover:bg-white/10`}>
      <div className={`absolute top-4 right-4 ${color} opacity-30 group-hover:opacity-100 transition-opacity`}>
        {icon}
      </div>
      <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-3">{title}</h3>
      <p className="text-lg text-slate-200 leading-relaxed font-serif italic">
        "{content}"
      </p>
    </div>
  );
};
