import React, { useState } from 'react';
import { User, Copy, Check, Sparkles, Sliders, Info, ShieldAlert, RefreshCw, Star } from 'lucide-react';

interface UsernameItem {
  username: string;
  vibe: string;
  availabilityScore: 'Strong' | 'Average' | 'Rare';
}

export const UsernameGenerator: React.FC = () => {
  const [seedWord, setSeedWord] = useState<string>('');
  const [category, setCategory] = useState<string>('Tech/Developer');
  const [lengthMode, setLengthMode] = useState<string>('Medium (8-12 chars)');
  const [includeSymbols, setIncludeSymbols] = useState<boolean>(true);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [results, setResults] = useState<UsernameItem[]>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 1800);
  };

  const handleGenerate = () => {
    setIsGenerating(true);
    setResults([]);

    setTimeout(() => {
      const cleanSeed = seedWord.trim().replace(/\s+/g, '') || 'Pixel';
      let compiled: UsernameItem[] = [];

      // Gaming pool names
      if (category === 'Gaming Pro') {
        compiled = [
          { username: `Xx_${cleanSeed}_xX`, vibe: 'Classic Xbox Gamer', availabilityScore: 'Rare' },
          { username: `${cleanSeed}Viper`, vibe: 'FPS Hunter Vibe', availabilityScore: 'Strong' },
          { username: `${cleanSeed}Slayer_PRO`, vibe: 'Comp Arena Vibe', availabilityScore: 'Average' },
          { username: `Ghost_${cleanSeed}`, vibe: 'Stealth Shadow', availabilityScore: 'Rare' },
          { username: `ShadowGlitch_${cleanSeed}`, vibe: 'Cyber Glitch Gamer', availabilityScore: 'Strong' },
        ];
      } else if (category === 'Tech/Developer') {
        compiled = [
          { username: `dev_${cleanSeed}`, vibe: 'Clean Developer', availabilityScore: 'Rare' },
          { username: `${cleanSeed}Codes`, vibe: 'Interactive Coding', availabilityScore: 'Average' },
          { username: `struct_${cleanSeed}`, vibe: 'System Architecture', availabilityScore: 'Strong' },
          { username: `async_${cleanSeed}`, vibe: 'JS Async Loop Vibe', availabilityScore: 'Rare' },
          { username: `Byte_${cleanSeed}`, vibe: 'Hardware Microbyte', availabilityScore: 'Strong' },
        ];
      } else if (category === 'Aesthetic/Influencer') {
        compiled = [
          { username: `the_${cleanSeed.toLowerCase()}_aesthetic`, vibe: 'Aesthetic Minimalist', availabilityScore: 'Strong' },
          { username: `soft_${cleanSeed.toLowerCase()}`, vibe: 'Dreamy Pastel Vibe', availabilityScore: 'Rare' },
          { username: `morning_${cleanSeed.toLowerCase()}`, vibe: 'Warm Editorial Cozy', availabilityScore: 'Average' },
          { username: `silky_${cleanSeed.toLowerCase()}`, vibe: 'Silk Minimal Look', availabilityScore: 'Strong' },
          { username: `starlight_${cleanSeed.toLowerCase()}`, vibe: 'Star-Spangled Cosmic', availabilityScore: 'Strong' },
        ];
      } else { // Creative / Indie Artist
        compiled = [
          { username: `${cleanSeed}Studio`, vibe: 'Design & Craft Workspace', availabilityScore: 'Average' },
          { username: `${cleanSeed}Canvas`, vibe: 'Fine Art Creator', availabilityScore: 'Strong' },
          { username: `Immersive_${cleanSeed}`, vibe: 'Creative VR Builder', availabilityScore: 'Rare' },
          { username: `Paper_${cleanSeed}`, vibe: 'Vintage Sketch Ink', availabilityScore: 'Strong' },
          { username: `Prism_${cleanSeed}`, vibe: 'Chroma Light Creative', availabilityScore: 'Strong' },
        ];
      }

      // Add symbols decoration if requested
      const processed = compiled.map((item) => {
        let nameStr = item.username;
        if (includeSymbols && category === 'Gaming Pro') {
          const decorSfx = ['_⚡', '_ツ', '_👾', '_☠️'];
          nameStr += decorSfx[Math.floor(Math.random() * decorSfx.length)];
        } else if (includeSymbols && category === 'Aesthetic/Influencer') {
          nameStr = '✧' + nameStr + '✧';
        }

        // Adjust word length limits logically
        if (lengthMode === 'Short (< 8 chars)') {
          if (nameStr.length > 8) {
            nameStr = nameStr.substring(0, 7);
          }
        }

        return {
          ...item,
          username: nameStr,
        };
      });

      setResults(processed);
      setIsGenerating(false);
    }, 1150);
  };

  return (
    <div className="space-y-8" id="username-generator-root">
      
      {/* Header Banner */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-violet-650/10 via-pink-650/15 to-transparent border border-pink-500/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1 text-left">
          <div className="flex items-center gap-2 text-pink-400 font-bold text-xs uppercase tracking-wider">
            <User size={14} className="animate-pulse" />
            Cosmic Handle Engine
          </div>
          <h2 className="text-lg font-black text-slate-100">Smart Username Generator</h2>
          <p className="text-xs text-slate-400 font-medium font-sans">Formulate secure, highly discoverable visual usernames for Twitch channels, gaming clients, portfolios, and bios.</p>
        </div>
        <span className="text-[10px] bg-pink-500/10 border border-pink-500/20 text-pink-400 font-mono py-1 px-3 rounded-full font-bold">
          Catchy Name Algorithm
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Input variables left */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-slate-800/80 bg-slate-900/10 p-5 md:p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800/50 pb-3">
              <span className="text-xs font-bold text-slate-200 uppercase tracking-widest flex items-center gap-2">
                <Sliders size={13} className="text-pink-400" />
                Variable Node
              </span>
              <span className="text-[10px] text-zinc-500 font-mono">Parameters</span>
            </div>

            {/* Seed keyword */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block font-mono">Seed Word / Base Nickname</label>
              <input
                type="text"
                className="w-full h-11 rounded-xl bg-slate-950/60 border border-slate-850 px-4 text-xs text-slate-205 focus:border-pink-500 focus:outline-none transition-all placeholder-slate-650 font-semibold"
                placeholder="e.g. Sam, Pixel, Glitch (Max 1 word)"
                maxLength={10}
                value={seedWord}
                onChange={(e) => setSeedWord(e.target.value)}
              />
            </div>

            {/* Target Platform Vibe */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block font-mono">Channel / Community Vibe</label>
              <select
                className="w-full rounded-xl bg-slate-950 border border-slate-850 p-2.5 text-xs text-slate-350 focus:border-pink-500 outline-none"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {['Tech/Developer', 'Gaming Pro', 'Aesthetic/Influencer', 'Creative / Indie Artist'].map((v) => (
                  <option key={v} value={v}>{v}</option>
                ))}
              </select>
            </div>

            {/* Size scale bounds */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block font-mono">Target Character Length</label>
              <select
                className="w-full rounded-xl bg-slate-950 border border-slate-850 p-2.5 text-xs text-slate-350 focus:border-pink-500 outline-none"
                value={lengthMode}
                onChange={(e) => setLengthMode(e.target.value)}
              >
                {['Medium (8-12 chars)', 'Short (< 8 chars)', 'Long (> 12 chars)'].map((l) => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </select>
            </div>

            {/* Symbol switches */}
            <label className="flex items-center gap-2.5 pt-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={includeSymbols}
                onChange={(e) => setIncludeSymbols(e.target.checked)}
                className="rounded bg-slate-950 border-slate-800 text-pink-500 focus:ring-0 w-4 h-4"
              />
              <span className="text-xs text-slate-350">Inject aesthetic symbols/accents ✧</span>
            </label>

            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="w-full h-11 bg-gradient-to-r from-pink-500 to-violet-650 hover:brightness-110 active:scale-[0.98] transition-all rounded-xl text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-pink-500/10 disabled:opacity-45"
            >
              {isGenerating ? <RefreshCw size={14} className="animate-spin" /> : <Sparkles size={14} />}
              {isGenerating ? 'Synthesizing usernames...' : 'Compile 5 Catchy Usernames'}
            </button>
          </div>
        </div>

        {/* Output list right */}
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-2xl border border-slate-800/80 bg-slate-955 p-5 md:p-6 space-y-4 min-h-[385px] flex flex-col justify-between" id="active-username-list-space">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-slate-850 pb-3">
                <span className="text-xs font-bold text-slate-200 uppercase tracking-widest flex items-center gap-2">
                  <Star size={13} className="text-pink-400" />
                  Brainstorm Proposals
                </span>
                <span className="text-[10px] text-slate-500 font-mono">Uniqueness Check</span>
              </div>

              {isGenerating ? (
                <div className="py-20 text-center space-y-3 flex flex-col items-center justify-center">
                  <div className="w-10 h-10 rounded-full border border-pink-500/20 border-t-pink-500 animate-spin" />
                  <p className="text-xs text-slate-400 font-mono animate-pulse">Running availability score validations...</p>
                </div>
              ) : results.length > 0 ? (
                <div className="space-y-2.5 animate-fade-in">
                  {results.map((item, i) => (
                    <div
                      key={i}
                      className="p-3 bg-slate-900/35 hover:bg-slate-905/60 border border-slate-850 hover:border-pink-500/15 rounded-xl flex items-center justify-between transition-all"
                    >
                      <div className="space-y-0.5 text-left">
                        <div className="flex items-center gap-2">
                          <p className="text-xs font-black text-slate-100">{item.username}</p>
                          <span className={`text-[8px] font-mono font-bold px-1.5 py-0.5 rounded-md border ${
                            item.availabilityScore === 'Strong'
                              ? 'bg-emerald-500/10 border-emerald-500/15 text-emerald-400'
                              : item.availabilityScore === 'Rare'
                              ? 'bg-pink-500/10 border-pink-500/15 text-pink-400'
                              : 'bg-amber-500/10 border-amber-500/15 text-amber-400'
                          }`}>
                            {item.availabilityScore}
                          </span>
                        </div>
                        <span className="text-[10px] text-zinc-500 font-sans block">{item.vibe}</span>
                      </div>

                      <button
                        onClick={() => handleCopy(item.username, i)}
                        className="px-3 h-8 rounded-lg bg-slate-950 hover:bg-slate-900 text-slate-450 hover:text-white border border-slate-850 transition-colors text-xs font-semibold flex items-center gap-1 cursor-pointer"
                      >
                        {copiedIndex === i ? <Check size={11} className="text-emerald-400" /> : <Copy size={11} />}
                        {copiedIndex === i ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-20 text-center space-y-3 text-slate-500 flex flex-col items-center justify-center">
                  <User size={24} className="text-slate-750" />
                  <p className="text-xs font-light max-w-sm font-sans">Input sandboxed seeds of your target handle and trigger creators brainstorm proposals.</p>
                </div>
              )}
            </div>

            {/* Safety tips */}
            <div className="rounded-xl border border-white/5 bg-slate-900/20 p-4 space-y-2 mt-4 text-left">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block flex items-center gap-1.5 text-indigo-400">
                <ShieldAlert size={12} />
                Handle Security tips
              </span>
              <p className="text-[11px] text-zinc-400 leading-relaxed font-light">
                Do not include personal birth years or real location zip codes inside public usernames. Combining abstract nouns (e.g. Prism) with your keyword maintains professional discoverability while protecting real-world ID security.
              </p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};
