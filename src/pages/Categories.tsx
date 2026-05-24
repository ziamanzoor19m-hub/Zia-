import React, { useState } from 'react';
import { tools, categories } from '../data';
import { LucideIcon } from '../components/LucideIcon';
import { Tool } from '../types';

interface CategoriesProps {
  initialCategoryId?: string;
  onSelectTool: (tool: Tool) => void;
}

export const Categories: React.FC<CategoriesProps> = ({ initialCategoryId, onSelectTool }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategoryId || 'all');
  const [query, setQuery] = useState('');

  const filteredTools = tools.filter((t) => {
    const matchesCategory = selectedCategory === 'all' || t.category === selectedCategory;
    const matchesSearch = t.name.toLowerCase().includes(query.toLowerCase()) ||
                          t.description.toLowerCase().includes(query.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-8 animate-fade-in" id="categories-page-root">
      
      {/* Title block */}
      <div>
        <h1 className="text-3xl font-extrabold text-slate-100 italic">Explore Utilities Directory</h1>
        <p className="text-sm text-slate-400 mt-1">Browse, filter, and launch our entire catalogue of hardware-accelerated tools.</p>
      </div>

      {/* Row search bar and buttons */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between border-b border-slate-800/80 pb-6">
        {/* Horizontal scroll container for categories */}
        <div className="flex flex-wrap gap-1.5 w-full md:w-auto" id="categories-tabs-deck">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all border cursor-pointer select-none ${
              selectedCategory === 'all'
                ? 'bg-violet-600/20 border-violet-500 text-violet-300'
                : 'border-slate-800 bg-slate-950 text-slate-400 hover:text-slate-200'
            }`}
          >
            All Utilities
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedCategory(c.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all border flex items-center gap-1.5 cursor-pointer select-none ${
                selectedCategory === c.id
                  ? 'bg-violet-600/20 border-violet-500 text-violet-300'
                  : 'border-slate-800 bg-slate-950 text-slate-400 hover:text-slate-200'
              }`}
            >
              <LucideIcon name={c.iconName} size={13} />
              {c.name.split(' ')[0]}
            </button>
          ))}
        </div>

        {/* Dynamic filter query */}
        <div className="relative w-full md:w-80">
          <span className="absolute left-3 top-2.5 text-slate-500">
            <LucideIcon name="Search" size={15} />
          </span>
          <input
            type="text"
            className="w-full rounded-xl border border-slate-705 bg-slate-950 pl-9 pr-4 py-2 text-xs text-slate-100 placeholder-slate-500 focus:border-violet-500 focus:outline-none"
            placeholder="Filter current category..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Live catalog list */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-3">
          {filteredTools.length === 0 ? (
            <div className="py-20 border border-slate-800 rounded-2xl bg-slate-950/40 text-center text-slate-500 flex flex-col items-center justify-center">
              <LucideIcon name="Info" size={32} className="text-slate-600 mb-2 animate-pulse" />
              <h4 className="text-sm font-semibold">No Matching Utilities Found</h4>
              <p className="text-xs text-slate-400 max-w-xs mt-1.5 leading-relaxed">
                Adjust your active filters or clear search keys to find helpful image widgets, password sheets, generators and calculations.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6" id="categories-tools-grid">
              {filteredTools.map((tool) => (
                <div
                  key={tool.id}
                  onClick={() => onSelectTool(tool)}
                  className="group relative rounded-xl border border-slate-800 hover:border-violet-500/40 bg-slate-950 p-5 flex flex-col justify-between transition-all duration-300 hover:scale-[1.01] cursor-pointer"
                  id={`categories-catalogue-item-${tool.id}`}
                >
                  <div>
                    <div className="p-3 bg-slate-900/80 text-violet-400 rounded-lg w-fit border border-slate-850">
                      <LucideIcon name={tool.iconName} size={20} />
                    </div>
                    <h3 className="text-sm font-semibold text-slate-200 mt-4 group-hover:text-violet-300 flex items-center gap-1.5">
                      {tool.name}
                      <LucideIcon name="ArrowRight" size={12} className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-transform font-bold text-violet-400 animate-pulse" />
                    </h3>
                    <p className="text-xs text-slate-400 mt-2 leading-relaxed font-light line-clamp-2">{tool.description}</p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-900 flex items-center justify-between text-[10px] text-slate-500">
                    <span className="font-bold uppercase tracking-wider bg-slate-900 px-2 py-0.5 border border-slate-850 rounded">
                      {categories.find(c => c.id === tool.category)?.name.split(' ')[0]}
                    </span>
                    <span className="text-violet-400 font-bold group-hover:underline">Launch sandbox →</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Categories explanation sidebar */}
        <div className="space-y-4">
          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4.5 space-y-3 shadow-inner">
            <span className="text-[10px] uppercase font-bold text-slate-500 tracking-widest block border-b border-slate-850 pb-1.5">Decentralized Execution</span>
            <div className="flex gap-2 text-xs">
              <span className="text-emerald-400 font-bold shrink-0">✓</span>
              <p className="text-slate-400 leading-normal font-light">All scripts execute fully inside your local Chrome or Safari browser memory.</p>
            </div>
            <div className="flex gap-2 text-xs">
              <span className="text-emerald-400 font-bold shrink-0">✓</span>
              <p className="text-slate-400 leading-normal font-light">Your media, images, documents, and passwords never travel over server networks.</p>
            </div>
            <div className="flex gap-2 text-xs">
              <span className="text-emerald-400 font-bold shrink-0">✓</span>
              <p className="text-slate-400 leading-normal font-light">Extremely fast hardware speeds; utilizes local GPU canvas filters.</p>
            </div>
          </div>
          
          {/* Quick Category selector list sidebar */}
          <div className="rounded-xl border border-slate-800/60 bg-slate-900/10 p-4.5 space-y-2">
            <span className="text-[10px] uppercase font-bold text-slate-500 tracking-widest block mb-2">Jump to category</span>
            {categories.map(c => (
              <div
                key={c.id}
                onClick={() => setSelectedCategory(c.id)}
                className={`text-xs p-2 rounded cursor-pointer transition-colors border select-none ${selectedCategory === c.id ? 'bg-slate-900 border-slate-800 text-violet-300 font-semibold' : 'hover:bg-slate-950/20 border-transparent text-slate-450'}`}
              >
                {c.name}
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
};
