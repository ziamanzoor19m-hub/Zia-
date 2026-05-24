import React from 'react';
import { LucideIcon } from '../components/LucideIcon';

export const About: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-fade-in" id="about-page-root">
      
      {/* Title */}
      <div className="text-center space-y-3">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-100">The Vision of ToolsNovaBook</h1>
        <p className="text-sm text-slate-400 max-w-lg mx-auto leading-relaxed">
          Reimagining browser-native utility processing to ensure security, high performance, and accessibility.
        </p>
      </div>

      {/* Hero Visual Block */}
      <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 md:p-8 text-center space-y-4">
        <div className="p-3 bg-violet-500/10 border border-violet-500/20 text-violet-400 rounded-full w-fit mx-auto">
          <LucideIcon name="Shield" size={28} />
        </div>
        <h2 className="text-lg font-bold text-slate-205">Why Decentralized Utilities Matter</h2>
        <p className="text-xs md:text-sm text-slate-400 max-w-2xl mx-auto leading-relaxed font-light">
          Traditional web utilities require visitors to upload personal files, images, code snippets, or texts to foreign networks. ToolsNovaBook is built to disrupt this practice. By harnessing the canvas layers, JavaScript arrays, and secure cryptographic libraries natively supported inside modern browsers, we execute all metrics locally in device RAM. No networks query your contents.
        </p>
      </div>

      {/* Core Principles Grid */}
      <div className="space-y-6">
        <h3 className="text-xl font-bold text-slate-100 border-b border-slate-900 pb-2">Our Pillars</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-5 rounded-xl border border-slate-800 bg-slate-950/60 space-y-3">
            <div className="text-emerald-400">
              <LucideIcon name="Shield" size={24} />
            </div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">100% Secure Memory</h4>
            <p className="text-xs text-slate-400 leading-relaxed font-light">
              Your data, images, URLs, and passwords remain in browser-native temporary slots. Zero server logging occurs.
            </p>
          </div>

          <div className="p-5 rounded-xl border border-slate-800 bg-slate-950/60 space-y-3">
            <div className="text-violet-400">
              <LucideIcon name="Minimize2" size={24} />
            </div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">Hardware Speed</h4>
            <p className="text-xs text-slate-400 leading-relaxed font-light">
              Utilizes visual processors on your device to execute conversions, compressions, and calculations inside milliseconds.
            </p>
          </div>

          <div className="p-5 rounded-xl border border-slate-800 bg-slate-950/60 space-y-3">
            <div className="text-amber-400">
              <LucideIcon name="Heart" size={24} />
            </div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">Zero Costs or Tiers</h4>
            <p className="text-xs text-slate-400 leading-relaxed font-light">
              Designed as open-access resources to provide secure toolchains without account creations or subscription limits.
            </p>
          </div>
        </div>
      </div>

      {/* Tech Pipeline Specs */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/20 p-6 space-y-4">
        <h3 className="text-base font-bold text-slate-200">Engineered Browser Suite</h3>
        <p className="text-xs text-slate-400 leading-relaxed font-light">
          ToolsNovaBook is written in TypeScript and React, using custom-designed scripts that hook directly into the browsers canvas matrices and cryptographic APIs. This guarantees stable offline running states, smooth rendering animations, and deep responsiveness across both small smartphone frames and ultra-wide monitor hubs.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2 text-center text-xs font-mono">
          <div className="p-2 bg-slate-955 border border-slate-850 rounded">TypeScript</div>
          <div className="p-2 bg-slate-955 border border-slate-850 rounded">React 19</div>
          <div className="p-2 bg-slate-955 border border-slate-850 rounded">Tailwind CSS</div>
          <div className="p-2 bg-slate-955 border border-slate-850 rounded">HTML5 Canvas</div>
        </div>
      </div>

    </div>
  );
};
