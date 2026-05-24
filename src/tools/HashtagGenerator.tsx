import React, { useState } from 'react';
import { Target, Copy, Check, Hash, RefreshCcw, Sliders, Info, Sparkles, CheckSquare, Square } from 'lucide-react';

interface HashtagItem {
  tag: string;
  volume: string;
  category: 'high' | 'medium' | 'niche';
}

export const HashtagGenerator: React.FC = () => {
  const [keyword, setKeyword] = useState<string>('');
  const [platform, setPlatform] = useState<string>('Instagram');
  const [density, setDensity] = useState<string>('Balanced Mix');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [results, setResults] = useState<HashtagItem[]>([]);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [copiedAll, setCopiedAll] = useState<boolean>(false);
  const [copiedSelected, setCopiedSelected] = useState<boolean>(false);

  // Dynamic tags pool for local generation
  const hashPool: Record<string, string[]> = {
    tech: ['coding', 'webdev', 'developer', 'reactjs', 'typescript', 'softwareengineer', 'programmer', 'javascript', 'indiehackers', 'saas', 'css', 'html', 'computerscience', 'frontend', 'backend', 'fullstack'],
    fitness: ['gymlife', 'workout', 'fitnessmotivation', 'bodybuilding', 'cardioworkout', 'crossfit', 'healthylifestyle', 'fitfam', 'trainhard', 'personal-trainer', 'muscle', 'gymmotivation', 'athletediet'],
    gaming: ['gamer', 'gamingcommunity', 'pcgaming', 'twitchstreamer', 'ps5', 'xbox', 'gamerslife', 'retro-gaming', 'esports', 'fortnite', 'minecraft', 'callofduty', 'livestream', 'gamingsetup'],
    finance: ['investing', 'personalfinance', 'stockmarket', 'cryptocurrency', 'bitcoin', 'wealthbuilding', 'passiveincome', 'realestate', 'budgeting', 'entrepreneur', 'sidehustle', 'financialfreedom'],
    general: ['creators', 'reels', 'fyp', 'viral', 'trending', 'contentcreator', 'foryou', 'dailyvlog', 'aesthetic', 'storytelling', 'behindthescenes', 'marketing', 'socialmediamanagement']
  };

  const handleGenerate = () => {
    setIsGenerating(true);
    setResults([]);
    setSelectedTags([]);

    setTimeout(() => {
      const cleanKey = keyword.trim().toLowerCase() || 'general';
      let poolCategory = 'general';

      if (cleanKey.includes('code') || cleanKey.includes('dev') || cleanKey.includes('react') || cleanKey.includes('soft') || cleanKey.includes('tech') || cleanKey.includes('program')) {
        poolCategory = 'tech';
      } else if (cleanKey.includes('fit') || cleanKey.includes('gym') || cleanKey.includes('train') || cleanKey.includes('workout') || cleanKey.includes('diet')) {
        poolCategory = 'fitness';
      } else if (cleanKey.includes('game') || cleanKey.includes('play') || cleanKey.includes('xbox') || cleanKey.includes('stream') || cleanKey.includes('twitch')) {
        poolCategory = 'gaming';
      } else if (cleanKey.includes('rich') || cleanKey.includes('money') || cleanKey.includes('finance') || cleanKey.includes('stock') || cleanKey.includes('invest') || cleanKey.includes('crypto')) {
        poolCategory = 'finance';
      }

      const activeTags = hashPool[poolCategory] || hashPool.general;
      const seedWord = cleanKey !== 'general' ? cleanKey.replace(/\s+/g, '') : 'creator';

      let compiled: HashtagItem[] = [];

      // Always prepend the customized keyword
      compiled.push({ tag: `#${seedWord}`, volume: '2.4M', category: 'niche' });
      compiled.push({ tag: `#${seedWord}${platform.toLowerCase()}`, volume: '820K', category: 'niche' });

      activeTags.forEach((t, index) => {
        let volumeNumber = index % 3 === 0 ? 'High' : index % 3 === 1 ? 'Medium' : 'Niche/Growth';
        let volStr = '12.5M';
        let category: 'high' | 'medium' | 'niche' = 'high';

        if (volumeNumber === 'High') {
          volStr = `${(Math.random() * 40 + 10).toFixed(1)}M`;
          category = 'high';
        } else if (volumeNumber === 'Medium') {
          volStr = `${(Math.random() * 8 + 1).toFixed(1)}M`;
          category = 'medium';
        } else {
          volStr = `${(Math.random() * 800 + 100).toFixed(0)}K`;
          category = 'niche';
        }

        compiled.push({
          tag: `#${t}`,
          volume: volStr,
          category,
        });
      });

      // Filter relative to density request
      if (density === 'Broad / High Volume') {
        compiled = compiled.filter(c => c.category === 'high' || c.category === 'medium');
      } else if (density === 'Niche / High Growth') {
        compiled = compiled.filter(c => c.category === 'niche' || c.category === 'medium');
      }

      // Max 18 results
      compiled = compiled.slice(0, 18);

      setResults(compiled);
      // Auto select all
      setSelectedTags(compiled.map(c => c.tag));
      setIsGenerating(false);
    }, 1050);
  };

  const handleToggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(prev => prev.filter(t => t !== tag));
    } else {
      setSelectedTags(prev => [...prev, tag]);
    }
  };

  const handleSelectAll = () => {
    if (selectedTags.length === results.length) {
      setSelectedTags([]);
    } else {
      setSelectedTags(results.map(r => r.tag));
    }
  };

  const handleCopyAll = () => {
    const allText = results.map(r => r.tag).join(' ');
    navigator.clipboard.writeText(allText);
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 1800);
  };

  const handleCopySelected = () => {
    if (selectedTags.length === 0) return;
    const selectedText = selectedTags.join(' ');
    navigator.clipboard.writeText(selectedText);
    setCopiedSelected(true);
    setTimeout(() => setCopiedSelected(false), 1800);
  };

  return (
    <div className="space-y-8" id="hashtag-generator-root">
      
      {/* Banner Header */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-teal-650/10 via-emerald-650/15 to-transparent border border-emerald-500/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-wider">
            <Hash size={14} className="animate-bounce" />
            Social Reach Architect
          </div>
          <h2 className="text-lg font-black text-slate-100">Smart Hashtag Generator</h2>
          <p className="text-xs text-slate-400 font-medium">Inject your niche and target keywords to pull copyable hashtags scaled across volume metrics.</p>
        </div>
        <span className="text-[10px] bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono py-1 px-3 rounded-full font-bold">
          High-Growth Node Pool
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Parameters Node */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-slate-800/80 bg-slate-900/10 p-5 md:p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800/50 pb-3">
              <span className="text-xs font-bold text-slate-200 uppercase tracking-widest flex items-center gap-2">
                <Sliders size={13} className="text-emerald-400" />
                Niche parameters
              </span>
              <span className="text-[10px] text-slate-500">Filters</span>
            </div>

            {/* Keyword Input */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Seed Niche Category / Keyword</label>
              <input
                type="text"
                className="w-full h-11 rounded-xl bg-slate-950/60 border border-slate-850 px-4 text-xs text-slate-205 focus:border-emerald-500 focus:outline-none transition-all placeholder-slate-650"
                placeholder="e.g. tech, coding, gym, gaming, stocks..."
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
              />
            </div>

            {/* Targeted platform */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Target Plattform Matrix</label>
              <select
                className="w-full rounded-xl bg-slate-950 border border-slate-850 p-2.5 text-xs text-slate-350 focus:border-emerald-500 outline-none"
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
              >
                {['Instagram Reels', 'TikTok', 'YouTube Shorts', 'Twitter / X', 'LinkedIn Pro'].map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>

            {/* Density setting */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Reach Tier Strategy</label>
              <select
                className="w-full rounded-xl bg-slate-950 border border-slate-850 p-2.5 text-xs text-slate-350 focus:border-emerald-500 outline-none"
                value={density}
                onChange={(e) => setDensity(e.target.value)}
              >
                {['Balanced Mix', 'Broad / High Volume', 'Niche / High Growth'].map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="w-full h-11 bg-gradient-to-r from-teal-500 to-emerald-600 hover:brightness-110 active:scale-[0.98] transition-all rounded-xl text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-emerald-500/10"
            >
              <Sparkles size={14} className={isGenerating ? 'animate-spin' : ''} />
              {isGenerating ? 'Decrypting tag velocity...' : 'Isolate Trending Hashtags'}
            </button>
          </div>
        </div>

        {/* Right Side: Visual output bento tag board */}
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-2xl border border-slate-800/80 bg-slate-955 p-5 md:p-6 space-y-4 min-h-[410px] flex flex-col justify-between" id="active-hashtag-board">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-850 pb-3 flex-wrap gap-2">
                <span className="text-xs font-bold text-slate-200 uppercase tracking-widest flex items-center gap-2">
                  <Target size={13} className="text-emerald-400" />
                  Calculated Niche Tags
                </span>
                
                {results.length > 0 && (
                  <button
                    onClick={handleSelectAll}
                    className="text-[10px] bg-slate-900 hover:bg-slate-850 text-slate-400 hover:text-white px-2.5 py-1 rounded border border-slate-800 transition-colors uppercase font-bold cursor-pointer"
                  >
                    {selectedTags.length === results.length ? 'Deselect All' : 'Select All'}
                  </button>
                )}
              </div>

              {isGenerating ? (
                <div className="py-20 text-center space-y-3 flex flex-col items-center justify-center">
                  <div className="w-10 h-10 rounded-full border border-emerald-500/20 border-t-emerald-500 animate-spin" />
                  <p className="text-xs text-slate-400 animate-pulse font-mono">Forming target cluster...</p>
                </div>
              ) : results.length > 0 ? (
                <div className="space-y-5">
                  {/* Grid tags list */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 animate-fade-in">
                    {results.map((item, i) => {
                      const isSel = selectedTags.includes(item.tag);
                      return (
                        <div
                          key={i}
                          onClick={() => handleToggleTag(item.tag)}
                          className={`p-2 rounded-xl border text-xs font-bold transition-all flex items-center justify-between cursor-pointer select-none ${
                            isSel
                              ? 'bg-emerald-500/10 border-emerald-500/35 text-emerald-400'
                              : 'bg-slate-900/30 border-slate-850 text-slate-450 hover:border-slate-800 hover:text-slate-300'
                          }`}
                        >
                          <span className="truncate">{item.tag}</span>
                          <span className="text-[8px] opacity-70 font-mono block pl-1 text-[9px] shrink-0">{item.volume}</span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Actions Bar */}
                  <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-slate-850">
                    <button
                      onClick={handleCopySelected}
                      disabled={selectedTags.length === 0}
                      className="flex-1 min-w-[130px] h-10 bg-emerald-500/15 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-505/25 transition-all rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 disabled:opacity-40 cursor-pointer"
                    >
                      {copiedSelected ? <Check size={13} /> : <Copy size={13} />}
                      {copiedSelected ? 'Copied Selected' : `Copy Selected (${selectedTags.length})`}
                    </button>
                    <button
                      onClick={handleCopyAll}
                      className="flex-1 min-w-[130px] h-10 bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-850 transition-all rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      {copiedAll ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
                      {copiedAll ? 'Copied' : 'Copy All Grid Tags'}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="py-20 text-center space-y-3 text-slate-500 flex flex-col items-center justify-center">
                  <Hash size={24} className="text-slate-750" />
                  <p className="text-xs font-light max-w-sm">Input your seed social categories and trigger queries to analyze highly optimized tag clouds.</p>
                </div>
              )}
            </div>

            {/* Privacy tips */}
            <div className="rounded-xl border border-white/5 bg-slate-900/20 p-4 space-y-2 mt-4">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block flex items-center gap-1.5 text-indigo-400">
                <Info size={12} />
                Niche Density tip
              </span>
              <p className="text-[11px] text-zinc-400 leading-relaxed font-light">
                Do not saturate Instagram captions with etc. 30 high-volume tags. Modern SEO maps algorithms favor a balanced bundle of <strong className="text-emerald-400">3 high-volume tags, 5 medium tags, and 5 niche-targeted tags</strong> for steady discoverability.
              </p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};
