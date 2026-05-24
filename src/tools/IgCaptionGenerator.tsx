import React, { useState } from 'react';
import { Eye, Copy, Check, MessageSquare, Sliders, Info, Sparkles, Smile, Trash } from 'lucide-react';

export const IgCaptionGenerator: React.FC = () => {
  const [context, setContext] = useState<string>('');
  const [toneMode, setToneMode] = useState<string>('Witty & Playful');
  const [includeEmojis, setIncludeEmojis] = useState<boolean>(true);
  const [addHashBlock, setAddHashBlock] = useState<boolean>(true);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generatedCaption, setGeneratedCaption] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedCaption);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleGenerate = () => {
    setIsGenerating(true);
    setGeneratedCaption('');

    setTimeout(() => {
      const cleanText = context.trim() || 'Enjoying a quiet morning coding on my desk';
      let caption = '';
      let emojiPrefix = includeEmojis ? '✨ ' : '';
      let emojiSuffix = includeEmojis ? ' ☕💻' : '';

      if (toneMode === 'Witty & Playful') {
        caption = `${emojiPrefix}Ctrl + Alt + Defeating my bugs one sip at a time. ${cleanText}.\n\nRumor has it that if you code without coffee, your compiler cries. 🤫\n\nRate this desk aesthetic from 1 to 10! 👇${emojiSuffix}`;
      } else if (toneMode === 'Aesthetic / Minimal') {
        caption = `morning routines / ${cleanText.toLowerCase()}\n\nkeeping it simple.\n\n.\n.\n.\nfocus & flow state on.`;
      } else if (toneMode === 'Punchy & Hype') {
        caption = `🔥 BOOM! ${cleanText.toUpperCase()}! 🔥\n\nNo shortcuts, no excuses. Just pure execution and compounding results. Are you ready to level up your workflow today? 🚀\n\nLet's crush this week's milestones together! 💥`;
      } else if (toneMode === 'Inspirational Story') {
        caption = `🌱 Consistency over intensity. When we started building, we didn't know if we'd make it. But we put in the repetition: ${cleanText}.\n\nRemember: your small daily habits build your long-term reality. Trust the timing of your efforts.\n\nDouble tap if you needed to hear this today. 🧡`;
      } else { // Corporate Pro
        caption = `💼 Proactively scaling our systems. ${cleanText}.\n\nBy leveraging decentralized local architectures and client-side memory spaces, we elevate resource efficiencies while establishing robust cybersecurity parameters.\n\nWhat is your go-to optimization strategy this quarter? Let's discuss in the comments below. 👇`;
      }

      if (addHashBlock) {
        const hashes = '\n\n---\n#contentcreator #solopreneur #softwareengineering #creators #dailylook #saasgrowth #buildinpublic';
        caption += hashes;
      }

      setGeneratedCaption(caption);
      setIsGenerating(false);
    }, 1110);
  };

  return (
    <div className="space-y-8" id="ig-caption-generator-root">
      
      {/* Visual Header */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-fuchsia-650/10 via-pink-650/15 to-transparent border border-pink-500/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-pink-400 font-bold text-xs uppercase tracking-wider">
            <MessageSquare size={14} className="animate-pulse" />
            Social Copy Architect
          </div>
          <h2 className="text-lg font-black text-slate-100">Instagram Caption Generator</h2>
          <p className="text-xs text-slate-400 font-medium">Generate captivating social media copy paired with clean whitespace intervals, emotional emojis, and targeted tags.</p>
        </div>
        <span className="text-[10px] bg-pink-500/10 border border-pink-500/20 text-pink-400 font-mono py-1 px-3 rounded-full font-bold">
          Style matched templates
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side options */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-slate-800/80 bg-slate-900/10 p-5 md:p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800/50 pb-3">
              <span className="text-xs font-bold text-slate-200 uppercase tracking-widest flex items-center gap-2">
                <Sliders size={13} className="text-pink-500" />
                Parameter Node
              </span>
              <span className="text-[10px] text-slate-500 font-mono">IG Filters</span>
            </div>

            {/* Post details keyword */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block font-mono">What is your post about? (Core detail)</label>
              <textarea
                rows={4}
                className="w-full rounded-xl bg-slate-950/60 border border-slate-850 p-3.5 text-xs text-slate-250 focus:border-pink-500 focus:outline-none transition-all placeholder-slate-650 resize-none font-light"
                placeholder="e.g. Just deployed an amazing visual gradient theme updates with real-time compression speeds..."
                value={context}
                onChange={(e) => setContext(e.target.value)}
              />
            </div>

            {/* Tone filter */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block font-mono">Copy Writing Tone</label>
              <select
                className="w-full rounded-xl bg-slate-950 border border-slate-850 p-2.5 text-xs text-slate-350 focus:border-pink-500 outline-none"
                value={toneMode}
                onChange={(e) => setToneMode(e.target.value)}
              >
                {['Witty & Playful', 'Aesthetic / Minimal', 'Punchy & Hype', 'Inspirational Story', 'Corporate Professional'].map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>

            {/* Toggles */}
            <div className="pt-2 space-y-3">
              <label className="flex items-center gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={includeEmojis}
                  onChange={(e) => setIncludeEmojis(e.target.checked)}
                  className="rounded bg-slate-950 border-slate-800 text-pink-500 focus:ring-0 w-4 h-4"
                />
                <span className="text-xs text-slate-350">Inject highly readable emojis ⚡</span>
              </label>

              <label className="flex items-center gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={addHashBlock}
                  onChange={(e) => setAddHashBlock(e.target.checked)}
                  className="rounded bg-slate-950 border-slate-800 text-pink-500 focus:ring-0 w-4 h-4"
                />
                <span className="text-xs text-slate-350">Append smart trending hashtag bundle</span>
              </label>
            </div>

            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="w-full h-11 bg-gradient-to-r from-pink-500 to-fuchsia-600 hover:brightness-110 active:scale-[0.98] transition-all rounded-xl text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-pink-500/10 disabled:opacity-55"
            >
              <Sparkles size={14} className={isGenerating ? 'animate-spin' : ''} />
              {isGenerating ? 'Drafting copy flow...' : 'Generate Polished Caption'}
            </button>
          </div>
        </div>

        {/* Right Side: Output visual card */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
          <div className="rounded-2xl border border-slate-800/80 bg-slate-950 p-5 md:p-6 space-y-4 flex-1 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-850 pb-3">
                <span className="text-xs font-bold text-slate-205 uppercase tracking-widest flex items-center gap-2">
                  <Eye size={13} className="text-pink-400" />
                  Pre-compiled Caption Display
                </span>
                <span className="text-[10px] text-slate-500">Whitespace Optimized</span>
              </div>

              {isGenerating ? (
                <div className="py-20 text-center space-y-3 flex flex-col items-center justify-center">
                  <div className="w-10 h-10 rounded-full border border-pink-500/20 border-t-pink-500 animate-spin" />
                  <p className="text-xs text-slate-400 font-mono animate-pulse">Designing whitespace gaps...</p>
                </div>
              ) : generatedCaption ? (
                <div className="rounded-xl border border-pink-500/15 bg-pink-500/5 p-4.5 space-y-4 relative shadow-inner animate-fade-in text-left">
                  <pre className="text-xs text-slate-200 leading-relaxed font-sans whitespace-pre-wrap font-light">{generatedCaption}</pre>
                  
                  <div className="flex justify-between items-center pt-3 border-t border-pink-500/10">
                    <span className="text-[9px] text-pink-400 font-mono uppercase">IG Format Compliant</span>
                    <button
                      onClick={handleCopy}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-pink-500/15 border border-pink-500/20 text-pink-400 hover:bg-pink-500/25 transition-all text-xs font-bold cursor-pointer"
                    >
                      {copied ? <Check size={11} className="text-emerald-400" /> : <Copy size={11} />}
                      {copied ? 'Copied' : 'Copy Caption'}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="py-20 text-center space-y-3 text-slate-500 flex flex-col items-center justify-center">
                  <Smile size={24} className="text-slate-750" />
                  <p className="text-xs font-light max-w-sm">Provide your video/post intent on the left and tap generate to blueprint fully-spaced caption copies.</p>
                </div>
              )}
            </div>

            {/* Quick spacing card */}
            <div className="rounded-xl border border-white/5 bg-slate-900/25 p-4 space-y-2 mt-4 text-left">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block flex items-center gap-1.5 text-indigo-400">
                <Info size={12} />
                IG spacing rule
              </span>
              <p className="text-[11px] text-zinc-400 leading-relaxed font-light">
                Do not pack paragraph rows. Instagram and TikTok reader feeds are much easier on eye muscles when separating sentences with <strong className="text-pink-400">clean spaces and dot separators</strong>. This increases swipe read metrics.
              </p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};
