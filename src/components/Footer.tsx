import React from 'react';
import { LucideIcon } from './LucideIcon';
import { Category, Tool } from '../types';
import { categories, tools } from '../data';

interface FooterProps {
  onNavigate: (page: string, params?: any) => void;
  onSelectTool: (tool: Tool) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onSelectTool }) => {
  return (
    <footer className="border-t border-white/5 bg-slate-950/40 text-slate-400 py-16 text-xs font-sans mt-auto" id="site-footer-elements">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* Brand visual bios */}
        <div className="md:col-span-4 space-y-4">
          <div
            onClick={() => onNavigate('home')}
            className="flex items-center gap-3 cursor-pointer w-fit group"
          >
            <div className="h-9 w-9 bg-gradient-to-br from-brand-500 to-indigo-600 rounded-lg flex items-center justify-center text-white font-extrabold text-xs shadow-md shadow-brand-500/10 group-hover:scale-105 transition-transform">
              TN
            </div>
            <span className="text-base font-bold text-slate-200 tracking-tight group-hover:text-brand-500 transition-colors">ToolsNovaBook</span>
          </div>
          <p className="text-slate-500 leading-relaxed font-light">
            Decentralized online utility sandbox hosting secure, hardware-accelerated toolchains running 100% locally in device RAM.
          </p>
          <div className="flex gap-3 text-slate-500 pt-1">
            <span className="hover:text-brand-500 cursor-pointer transition-colors">Twitter</span>
            <span>•</span>
            <span className="hover:text-brand-500 cursor-pointer transition-colors">GitHub</span>
            <span>•</span>
            <span className="hover:text-brand-500 cursor-pointer transition-colors">Discord</span>
          </div>
        </div>

        {/* Categories checklist columns */}
        <div className="md:col-span-3 space-y-4">
          <span className="text-[10px] uppercase font-bold text-slate-500 tracking-widest block">Tools Categories</span>
          <div className="space-y-2 flex flex-col">
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => onNavigate('categories', { categoryId: c.id })}
                className="text-left hover:text-brand-500 transition-colors cursor-pointer select-none"
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>

        {/* Popular Tools subset column */}
        <div className="md:col-span-3 space-y-4">
          <span className="text-[10px] uppercase font-bold text-slate-550 tracking-widest block">Standard utilities</span>
          <div className="space-y-2 flex flex-col">
            {tools.slice(0, 5).map((t) => (
              <button
                key={t.id}
                onClick={() => onSelectTool(t)}
                className="text-left hover:text-brand-500 transition-colors cursor-pointer select-none"
              >
                {t.name}
              </button>
            ))}
          </div>
        </div>

        {/* Corporate Pages column */}
        <div className="md:col-span-2 space-y-4">
          <span className="text-[10px] uppercase font-bold text-slate-550 tracking-widest block">Terms & Trust</span>
          <div className="space-y-2 flex flex-col">
            <button onClick={() => onNavigate('about')} className="text-left hover:text-brand-500 transition-colors cursor-pointer">About Mission</button>
            <button onClick={() => onNavigate('contact')} className="text-left hover:text-brand-500 transition-colors cursor-pointer">Inquire Contact</button>
            <button onClick={() => onNavigate('privacy')} className="text-left hover:text-brand-500 transition-colors cursor-pointer">Privacy Policy</button>
            <button onClick={() => onNavigate('terms')} className="text-left hover:text-brand-500 transition-colors cursor-pointer">Terms of Service</button>
          </div>
        </div>
      </div>

      {/* Copy-writing footnotes */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-600 font-mono text-[10px]">
        <span>© {new Date().getFullYear()} ToolsNovaBook Corporation. All rights reserved.</span>
        <div className="flex gap-4">
          <span className="hover:text-brand-500 cursor-pointer transition-colors" onClick={() => onNavigate('privacy')}>Privacy</span>
          <span className="hover:text-brand-500 cursor-pointer transition-colors" onClick={() => onNavigate('terms')}>Terms</span>
          <span>•</span>
          <span>Crafted for Hostinger & Vercel Deployments</span>
        </div>
      </div>
    </footer>
  );
};
