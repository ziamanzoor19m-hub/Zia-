import React from 'react';

interface AdSpaceProps {
  slotId?: string;
  className?: string;
  type?: 'banner' | 'square' | 'sidebar';
}

export const AdSpace: React.FC<AdSpaceProps> = ({ className = '', type = 'banner' }) => {
  const sizeStyles = {
    banner: 'min-h-[100px] w-full max-w-4xl py-4',
    square: 'aspect-square max-w-sm w-full min-h-[250px]',
    sidebar: 'w-full min-h-[600px] max-w-[300px]',
  };

  return (
    <div className={`mx-auto my-6 flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-700/40 bg-slate-900/30 p-4 text-center transition-all hover:border-violet-500/30 ${sizeStyles[type]} ${className}`} id={`ads-container-${type}`}>
      <span className="text-[10px] uppercase tracking-widest text-slate-500 font-medium">Advertisement</span>
      <div className="mt-2 flex items-center gap-2 rounded-full bg-slate-800/60 px-3.5 py-1 text-xs text-slate-400">
        <div className="h-1.5 w-1.5 rounded-full bg-indigo-500 animate-pulse"></div>
        <span>AdSense Banner Spot • Ready for Monetization</span>
      </div>
    </div>
  );
};
