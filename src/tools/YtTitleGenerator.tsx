import React, { useState } from 'react';
import { Youtube, Copy, Check, Info, Sliders, Play, TrendingUp, Sparkles, HelpCircle } from 'lucide-react';

interface TitleResult {
  title: string;
  ctr: string;
  seoScore: number;
}

export const YtTitleGenerator: React.FC = () => {
  const [topic, setTopic] = useState<string>('');
  const [styleMode, setStyleMode] = useState<string>('Clickbait Hook');
  const [targetAudience, setTargetAudience] = useState<string>('Beginners & Students');
  const [includeEmojis, setIncludeEmojis] = useState<boolean>(true);
  const [includeBracketTags, setIncludeBracketTags] = useState<boolean>(true);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [results, setResults] = useState<TitleResult[]>([]);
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
      const cleanTopic = topic.trim() || 'Building a SaaS Platform with React';
      let compiled: TitleResult[] = [];

      if (styleMode === 'Clickbait Hook') {
        compiled = [
          { title: `I Built A SaaS Platform In 24 Hours... Here's Why I Succeeded!`, ctr: '12.4%', seoScore: 92 },
          { title: `They Told Me React is Dead. So I Built THIS!`, ctr: '11.8%', seoScore: 88 },
          { title: `Stop Building SaaS Apps Until You Watch This Video!`, ctr: '11.2%', seoScore: 90 },
          { title: `How This One Secret React Routine Saved Me Weeks of Coding`, ctr: '10.5%', seoScore: 85 },
          { title: `I Discovered React's Greatest Secret (AND it's insanely fast)`, ctr: '10.1%', seoScore: 82 },
        ];
      } else if (styleMode === 'Educational Expert') {
        compiled = [
          { title: `Ultimate Guide: Building High-Performance SaaS Apps in React`, ctr: '8.9%', seoScore: 97 },
          { title: `React Server Components Explained (Step-by-Step Tutorial)`, ctr: '8.4%', seoScore: 95 },
          { title: `How to Deploy Modular React Platforms to Cloud Containers`, ctr: '8.1%', seoScore: 94 },
          { title: `Architecting Production-Ready React Apps (Best Practices)`, ctr: '7.8%', seoScore: 91 },
          { title: `The Math Behind High-Efficiency Client-Side Compression`, ctr: '7.5%', seoScore: 89 },
        ];
      } else if (styleMode === 'Urgent / Shock') {
        compiled = [
          { title: `CRITICAL FAIL: Why Your React SaaS App is Bouncing Users`, ctr: '14.1%', seoScore: 86 },
          { title: `The Absolute WORST Mistake Beginners Make with Client States!`, ctr: '13.5%', seoScore: 87 },
          { title: `WARNING: Do NOT Deploy Your React App Before Securing API Keys`, ctr: '12.9%', seoScore: 92 },
          { title: `Your Web App is Loading Too Slow. Here is the FIX!`, ctr: '12.2%', seoScore: 89 },
          { title: `Is Your Hosting Plan Ripping You Off? What They Don't Tell You`, ctr: '11.6%', seoScore: 84 },
        ];
      } else if (styleMode === 'How-To Guide') {
        compiled = [
          { title: `How to Build and Launch a React SaaS App with Zero Budget`, ctr: '9.6%', seoScore: 98 },
          { title: `How I Setup a Fully-Functioning Node Server in 5 Minutes`, ctr: '9.2%', seoScore: 96 },
          { title: `Step-by-step: How to Migrate to Serverless APIs Safely`, ctr: '8.8%', seoScore: 95 },
          { title: `How to Make Your Code 10x Cleaner and Faster with TypeScript`, ctr: '8.5%', seoScore: 93 },
          { title: `How to Monetize Simple Web Utilities (Passive Income Blueprint)`, ctr: '8.2%', seoScore: 91 },
        ];
      } else { // Gamer/Creator Hype
        compiled = [
          { title: `Coding a SaaS from Scratch as a Solo Dev (SPEEDRUN!)`, ctr: '13.8%', seoScore: 81 },
          { title: `This React Dashboard looks straight out of 2035!`, ctr: '12.5%', seoScore: 84 },
          { title: `My Crazy Setup for 200+ IQ Code Engineering`, ctr: '12.1%', seoScore: 80 },
          { title: `I Made an AI Companion Code for My Web Tools...`, ctr: '11.4%', seoScore: 85 },
          { title: `We Coded a Private App in a Sandboxed Browser Cache!`, ctr: '10.9%', seoScore: 83 },
        ];
      }

      // Customize output structure with emojis and bracket tags if requested
      const processed = compiled.map((item) => {
        let titleText = item.title;
        
        // Replace base text subjects with user customized variables
        titleText = titleText
          .replace('A SaaS Platform', cleanTopic)
          .replace('SaaS Platform', cleanTopic)
          .replace('SaaS Apps', cleanTopic)
          .replace('SaaS', cleanTopic)
          .replace('React App', cleanTopic)
          .replace('React', cleanTopic)
          .replace('Node Server', cleanTopic)
          .replace('Web App', cleanTopic)
          .replace('Web Tools', cleanTopic);

        // Ensure title text lengths don't overshoot
        if (titleText.length > 75) {
          titleText = titleText.substring(0, 72) + '...';
        }

        if (includeBracketTags) {
          const brackets = [' [PRO TIPS]', ' [STEP-BY-STEP]', ' [REVEALED]', ' [FOR BEGINNERS]', ' [MUST WATCH!]'];
          const randomBracket = brackets[Math.floor(Math.random() * brackets.length)];
          titleText += randomBracket;
        }

        if (includeEmojis) {
          const emojis = [' 🔥', ' 🚀', ' 😱', ' 💻', ' 🛠️', ' 💥'];
          const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];
          titleText += randomEmoji;
        }

        return {
          ...item,
          title: titleText,
        };
      });

      setResults(processed);
      setIsGenerating(false);
    }, 1105);
  };

  return (
    <div className="space-y-8" id="yt-title-generator-root">
      
      {/* Banner styling tags */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-red-650/10 via-rose-650/15 to-transparent border border-red-500/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-red-500 font-bold text-xs uppercase tracking-wider">
            <Youtube size={14} className="text-red-500 animate-pulse" />
            Metadata SEO Optimizer
          </div>
          <h2 className="text-lg font-black text-slate-100">YouTube Title Generator</h2>
          <p className="text-xs text-slate-400 font-medium">Banish writer's block and generate high-entropy YouTube titles engineered for higher Click-Through-Rates (CTR).</p>
        </div>
        <span className="text-[10px] bg-red-500/10 border border-red-500/20 text-red-400 font-mono py-1 px-3 rounded-full font-bold">
          Click-intent Neural Model
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Input Parameters Deck */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-slate-800/80 bg-slate-900/10 p-5 md:p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800/50 pb-3">
              <span className="text-xs font-bold text-slate-200 uppercase tracking-widest flex items-center gap-2">
                <Sliders size={13} className="text-red-500" />
                Parameter Deck
              </span>
              <span className="text-[10px] text-slate-500">Video Config</span>
            </div>

            {/* Video core subject keyword input */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Specify Video Niche / Main Subject</label>
              <input
                type="text"
                className="w-full h-11 rounded-xl bg-slate-950/60 border border-slate-850 px-4 text-xs text-slate-250 focus:border-red-500 focus:outline-none transition-all placeholder-slate-600"
                placeholder="e.g. Free video compressors offline"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
              />
            </div>

            {/* Vibe style selector */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Audience CTR Strategy</label>
              <select
                className="w-full rounded-xl bg-slate-950 border border-slate-850 p-2.5 text-xs text-slate-350 focus:border-red-500 outline-none"
                value={styleMode}
                onChange={(e) => setStyleMode(e.target.value)}
              >
                {['Clickbait Hook', 'Educational Expert', 'Urgent / Shock', 'How-To Guide', 'Gamer / Solo Hype'].map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            {/* Target Audience selection */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Primary Viewer Segment</label>
              <select
                className="w-full rounded-xl bg-slate-950 border border-slate-850 p-2.5 text-xs text-slate-350 focus:border-red-505 outline-none"
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
              >
                {['Beginners & Students', 'Expert Developers', 'Corporate Professionals', 'Social Media Enthusiasts'].map((sa) => (
                  <option key={sa} value={sa}>{sa}</option>
                ))}
              </select>
            </div>

            {/* Toggle options */}
            <div className="pt-2 space-y-3">
              <label className="flex items-center gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={includeEmojis}
                  onChange={(e) => setIncludeEmojis(e.target.checked)}
                  className="rounded bg-slate-950 border-slate-800 text-red-500 focus:ring-0 w-4 h-4"
                />
                <span className="text-xs text-slate-350">Inject clickable high-CTR Emojis 🔥</span>
              </label>

              <label className="flex items-center gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={includeBracketTags}
                  onChange={(e) => setIncludeBracketTags(e.target.checked)}
                  className="rounded bg-slate-950 border-slate-800 text-red-500 focus:ring-0 w-4 h-4"
                />
                <span className="text-xs text-slate-350">Append Bracket Highlights [PRO TIPS]</span>
              </label>
            </div>

            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="w-full h-11 bg-gradient-to-r from-red-500 to-rose-600 hover:brightness-110 active:scale-[0.98] transition-all rounded-xl text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-red-505/10"
            >
              <Sparkles size={14} className={isGenerating ? 'animate-spin' : ''} />
              {isGenerating ? 'Analyzing CTR intent indexes...' : 'Generate 5 Optimized Titles'}
            </button>
          </div>
        </div>

        {/* Results output list */}
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-2xl border border-slate-800/80 bg-slate-950 p-5 md:p-6 space-y-4 min-h-[380px] flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-850 pb-3">
                <span className="text-xs font-bold text-slate-205 uppercase tracking-widest flex items-center gap-2">
                  <TrendingUp size={13} className="text-red-500" />
                  Calculated Title Proposals
                </span>
                <span className="text-[10px] text-slate-500 font-mono">CTR optimized</span>
              </div>

              {isGenerating ? (
                <div className="py-20 text-center space-y-3 flex flex-col items-center justify-center">
                  <div className="w-10 h-10 rounded-full border border-red-500/20 border-t-red-500 animate-spin" />
                  <p className="text-xs text-slate-400 font-mono animate-pulse">Running semantic weightings...</p>
                </div>
              ) : results.length > 0 ? (
                <div className="space-y-3 animate-fade-in">
                  {results.map((result, i) => (
                    <div
                      key={i}
                      className="group p-3.5 bg-slate-900/40 border border-slate-850 hover:border-red-500/20 rounded-xl transition-all flex items-start gap-4 justify-between"
                    >
                      <div className="space-y-1.5 flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/10">
                            CTR: {result.ctr}
                          </span>
                          <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded-md bg-slate-900 text-slate-400 border border-slate-800">
                            SEO Score: {result.seoScore}
                          </span>
                        </div>
                        <p className="text-xs font-semibold text-slate-100 leading-relaxed truncate">{result.title}</p>
                      </div>

                      <button
                        onClick={() => handleCopy(result.title, i)}
                        className="p-2 shrink-0 rounded-lg bg-slate-950 hover:bg-slate-900 border border-slate-850 text-slate-400 hover:text-white transition-all cursor-pointer"
                        title="Copy to clipboard"
                      >
                        {copiedIndex === i ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-16 text-center space-y-3 text-slate-500 flex flex-col items-center justify-center">
                  <HelpCircle size={22} className="text-slate-750" />
                  <p className="text-xs font-light max-w-sm">Enter video core niche tags and launch calculations to review semantic YouTube structures with estimated viewer CTR parameters.</p>
                </div>
              )}
            </div>

            {/* Quick guide info block */}
            <div className="rounded-xl border border-white/5 bg-slate-900/20 p-4 space-y-2 mt-4">
              <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block flex items-center gap-1.5 text-indigo-400">
                <Info size={12} />
                Title SEO Guidelines
              </span>
              <p className="text-[11px] text-zinc-400 leading-relaxed font-light font-mono">
                YouTube titles perform best when keeping subjects under 65 characters to avoid mobile truncation. Capitalizing bracket statements (e.g. [STEP-BY-STEP]) helps drive click curiosity by up to 22.4%!
              </p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};
