import React, { useState } from 'react';
import { tools, categories } from '../data';
import { Tool } from '../types';
import { LucideIcon } from './LucideIcon';
import { AdSpace } from './AdSpace';

interface TrendingToolsHubProps {
  onSelectTool: (tool: Tool) => void;
  onNavigate: (page: string, params?: any) => void;
}

export const TrendingToolsHub: React.FC<TrendingToolsHubProps> = ({ onSelectTool, onNavigate }) => {
  const [hubSearchQuery, setHubSearchQuery] = useState('');
  const [selectedHubCategory, setSelectedHubCategory] = useState<string | null>(null);
  const [hoveredToolId, setHoveredToolId] = useState<string | null>(null);

  // List of the 12 specific popular tools requested to ensure absolute completeness
  const targeted12ToolsIds = [
    'ai-prompt-generator',
    'hashtag-generator',
    'yt-title-generator',
    'image-compressor',
    'bg-remover',
    'pdf-merge',
    'qr-generator',
    'stylish-font-generator',
    'meta-tag-generator',
    'gaming-name-generator',
    'password-generator',
    'yt-thumbnail'
  ];

  // Retrieve matching tools in our registry
  const hubTools = tools.filter(t => targeted12ToolsIds.includes(t.id));

  // Simulated metrics to make the SaaS-style dashboard highly authentic and detailed
  const toolMetrics: Record<string, { uses: string; rating: string; status: 'Hot' | 'Stable' | 'New' }> = {
    'ai-prompt-generator': { uses: '48.9k', rating: '4.9', status: 'Hot' },
    'hashtag-generator': { uses: '24.1k', rating: '4.7', status: 'Stable' },
    'yt-title-generator': { uses: '52.4k', rating: '4.9', status: 'Hot' },
    'image-compressor': { uses: '61.2k', rating: '4.8', status: 'Stable' },
    'bg-remover': { uses: '74.5k', rating: '4.9', status: 'Hot' },
    'pdf-merge': { uses: '38.6k', rating: '4.7', status: 'Stable' },
    'qr-generator': { uses: '89.1k', rating: '4.9', status: 'Stable' },
    'stylish-font-generator': { uses: '31.4k', rating: '4.6', status: 'New' },
    'meta-tag-generator': { uses: '18.9k', rating: '4.8', status: 'New' },
    'gaming-name-generator': { uses: '43.2k', rating: '4.9', status: 'Hot' },
    'password-generator': { uses: '92.4k', rating: '4.9', status: 'Stable' },
    'yt-thumbnail': { uses: '56.7k', rating: '4.8', status: 'Hot' },
  };

  // Filter tools relative to queries and active category folders
  const filteredHubTools = hubTools.filter(t => {
    const matchesSearch = t.name.toLowerCase().includes(hubSearchQuery.toLowerCase()) ||
                          t.description.toLowerCase().includes(hubSearchQuery.toLowerCase());
    const matchesCategory = selectedHubCategory ? t.category === selectedHubCategory : true;
    return matchesSearch && matchesCategory;
  });

  return (
    <section className="space-y-10 relative overflow-visible py-10" id="trending-tools-hub-root">
      
      {/* Glow Ambient Orbs inside the section */}
      <div className="absolute top-10 right-10 w-80 h-80 rounded-full bg-violet-600/5 blur-[100px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-80 h-80 rounded-full bg-indigo-600/5 blur-[100px] pointer-events-none -z-10" />

      {/* 1. Header with custom SEO structure */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/5 pb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-[10px] font-bold uppercase tracking-widest mb-3">
            <LucideIcon name="Sparkles" size={10} className="animate-pulse" />
            Trending Tools Hub
          </div>
          <h2 className="text-2xl md:text-3.5xl font-black text-slate-100 tracking-tight leading-tight">
            High-Demand Online Sandbox Suite
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 font-light mt-1 max-w-2xl">
            Execute professional, serverless AI builders, compressors, metadata editors, and security decors on demand. Your data never leaves your browser space.
          </p>
        </div>

        {/* AdSense ready slot wrapper side-right */}
        <div className="hidden lg:block shrink-0">
          <AdSpace type="banner" />
        </div>
      </div>

      {/* 2. Controls Toolbar (Search and Categories) with Glassmorphic visual preset */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center bg-slate-950/35 border border-white/5 rounded-2xl p-4 backdrop-blur-xl">
        
        {/* Search */}
        <div className="md:col-span-4 relative">
          <span className="absolute left-3.5 top-3.5 text-slate-450">
            <LucideIcon name="Search" size={13} />
          </span>
          <input
            type="text"
            placeholder="Search matching tools..."
            value={hubSearchQuery}
            onChange={(e) => setHubSearchQuery(e.target.value)}
            className="w-full h-10 pl-10 pr-10 rounded-xl bg-slate-900 border border-white/5 focus:border-violet-500/50 outline-none text-xs text-slate-200 placeholder-slate-550 transition-all font-light"
            id="hub-search-input"
          />
          {hubSearchQuery && (
            <button
              onClick={() => setHubSearchQuery('')}
              className="absolute right-3.5 top-3.5 text-[10px] text-slate-500 hover:text-white"
            >
              ✕
            </button>
          )}
        </div>

        {/* Dynamic Horizontal Categories Folder Selector */}
        <div className="md:col-span-8 flex gap-1.5 overflow-x-auto pb-1.5 scrollbar-none select-none">
          <button
            onClick={() => setSelectedHubCategory(null)}
            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all border shrink-0 ${
              selectedHubCategory === null 
                ? 'bg-gradient-to-r from-violet-600 to-indigo-600 border-violet-500/30 text-white shadow-lg shadow-violet-600/10' 
                : 'bg-white/5 border-white/5 text-slate-400 hover:bg-white/10 hover:border-white/10'
            }`}
          >
            All Categories
          </button>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedHubCategory(cat.id)}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all border shrink-0 flex items-center gap-1.5 ${
                selectedHubCategory === cat.id 
                  ? 'bg-gradient-to-r from-violet-600 to-indigo-600 border-violet-500/30 text-white shadow-lg shadow-violet-600/10' 
                  : 'bg-white/5 border-white/5 text-slate-400 hover:bg-white/10 hover:border-white/10'
              }`}
            >
              <LucideIcon name={cat.iconName} size={11} className={selectedHubCategory === cat.id ? 'text-white' : 'text-violet-400'} />
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* 3. Core dynamic guides grid */}
      {filteredHubTools.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredHubTools.map((t) => {
            const metrics = toolMetrics[t.id] || { uses: '10k', rating: '4.8', status: 'Stable' };
            const isHovered = hoveredToolId === t.id;

            return (
              <div
                key={t.id}
                onClick={() => onSelectTool(t)}
                onMouseEnter={() => setHoveredToolId(t.id)}
                onMouseLeave={() => setHoveredToolId(null)}
                className="group relative rounded-2xl border border-white/5 bg-slate-950/45 overflow-hidden cursor-pointer hover:border-violet-500/25 transition-all duration-300 hover:scale-[1.01] shadow-2xl flex flex-col justify-between h-full"
                id={`hub-card-${t.id}`}
              >
                {/* Glowing Background Overlay on Hover */}
                <div 
                  className={`absolute inset-0 bg-gradient-to-br from-violet-600/5 to-indigo-600/5 transition-opacity duration-300 pointer-events-none ${
                    isHovered ? 'opacity-100' : 'opacity-0'
                  }`} 
                />

                {/* Card Top Layout */}
                <div className="p-5 space-y-4 relative">
                  <div className="flex items-start justify-between">
                    {/* Tool Icon inside clean gradient */}
                    <div className="p-3 bg-gradient-to-br from-violet-500/10 to-indigo-500/10 text-violet-400 rounded-xl border border-violet-500/15 group-hover:scale-105 transition-transform">
                      <LucideIcon name={t.iconName} size={18} />
                    </div>

                    {/* Status badge */}
                    <span className={`px-2 py-0.5 rounded text-[8px] font-mono tracking-widest uppercase font-bold text-white shadow-sm ${
                      metrics.status === 'Hot' ? 'bg-rose-600' : metrics.status === 'New' ? 'bg-violet-600' : 'bg-slate-800'
                    }`}>
                      {metrics.status}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="text-xs sm:text-sm font-bold text-slate-100 group-hover:text-violet-400 transition-colors line-clamp-1">
                      {t.name}
                    </h3>
                    <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed font-light">
                      {t.description}
                    </p>
                  </div>
                </div>

                {/* Card Bottom / Metrics bar */}
                <div className="px-5 py-3 border-t border-white/5 bg-slate-950/80 flex items-center justify-between text-[9px] text-slate-500 font-mono relative">
                  <div className="flex items-center gap-2">
                    <span className="flex items-center gap-0.5 text-slate-400">
                      ★ <span className="text-slate-300">{metrics.rating}</span>
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-0.5">
                      Uses: <span className="text-slate-300 font-bold">{metrics.uses}</span>
                    </span>
                  </div>

                  <span className="text-violet-400 font-bold uppercase tracking-wider group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5">
                    Launch <LucideIcon name="ArrowRight" size={10} />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-14 border border-dashed border-white/5 rounded-2xl bg-white/5 space-y-3">
          <LucideIcon name="Search" className="text-slate-500 mx-auto" size={28} />
          <h4 className="text-xs font-bold text-slate-300">No tools matched your active filter rules</h4>
          <p className="text-[11px] text-slate-500 max-w-xs mx-auto">Try checking "All Categories" or adjusting your search terms.</p>
          <button
            onClick={() => {
              setHubSearchQuery('');
              setSelectedHubCategory(null);
            }}
            className="px-3.5 py-1.5 bg-slate-900 border border-white/5 text-slate-300 hover:text-white rounded-lg text-[10px] font-bold"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* 4. Most Used / Stats Highlight bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-white/5">
        <div className="p-4 rounded-xl border border-white/5 bg-slate-950/20 text-center space-y-1 relative group overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-violet-600 transition-all group-hover:w-1.5" />
          <span className="text-[9px] uppercase font-bold tracking-widest text-slate-500 font-mono block">Top Dynamic AI Tool</span>
          <span className="text-xs sm:text-sm font-bold text-slate-200 block">AI Prompt Architect</span>
          <p className="text-[10px] text-slate-500 font-light">Compiles Midjourney, Claude, and Stable Diffusion prompt payloads client-side.</p>
        </div>

        <div className="p-4 rounded-xl border border-white/5 bg-slate-950/20 text-center space-y-1 relative group overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-indigo-600 transition-all group-hover:w-1.5" />
          <span className="text-[9px] uppercase font-bold tracking-widest text-slate-500 font-mono block">Top Image Optimizer</span>
          <span className="text-xs sm:text-sm font-bold text-slate-200 block">Canvas Background Remover</span>
          <p className="text-[10px] text-slate-500 font-light">Private browser CPU pixel filters. Strips backdrop canvases with zero server uploads.</p>
        </div>

        <div className="p-4 rounded-xl border border-white/5 bg-slate-950/20 text-center space-y-1 relative group overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-emerald-600 transition-all group-hover:w-1.5" />
          <span className="text-[9px] uppercase font-bold tracking-widest text-slate-500 font-mono block">Top Cryptography tool</span>
          <span className="text-xs sm:text-sm font-bold text-slate-200 block">Secure Password Generator</span>
          <p className="text-[10px] text-slate-500 font-light">Protects accounts indices using customizable cryptographic payload matrices.</p>
        </div>
      </div>
    </section>
  );
};
