import React, { useState } from 'react';
import { Sparkles, Copy, Check, Info, LayoutGrid, Palette, Sliders, Type, Compass, Rocket } from 'lucide-react';

interface PromptPreset {
  title: string;
  category: 'image' | 'text' | 'code' | 'marketing';
  platform: string;
  prompt: string;
}

const TRENDING_PRESETS: PromptPreset[] = [
  {
    title: 'Photorealistic Macro Portrait',
    category: 'image',
    platform: 'Midjourney',
    prompt: 'Macro shot of rain drops reflecting miniature neon Tokyo streets on a sleek window pane, dark background, cinematic volumetric lighting, shot on 85mm lens, f/1.4, photorealistic, 8k resolution, detailed texture --ar 16:9 --style raw --v 6.0',
  },
  {
    title: 'Interactive 3D Glass Bento Card',
    category: 'image',
    platform: 'Midjourney',
    prompt: 'Premium 3D render of a futuristic bento-grid user interface dashboard, frosted translucent glassmorphism cards, glowing pink and cyan neon lasers, cybernetic icons floating, clean dark slate UI, Cinema4D, Octane Render, crisp clean render --ar 4:3 --v 6.0',
  },
  {
    title: 'SaaS Product Copy Writer',
    category: 'text',
    platform: 'ChatGPT',
    prompt: 'Acts as an expert SaaS copywriter. Rewrite this description to be extremely punchy, benefit-driven, and designed to maximize click-through rates. Focus on the core value proposition of saving time and client-side privacy. Use short sentences, high contrast formatting, and include exactly 3 clear value bullets.',
  },
  {
    title: 'Ultra-Secure API Express Wrapper',
    category: 'code',
    platform: 'ChatGPT',
    prompt: 'Write an Express middleware wrapper in TypeScript that rate-limits incoming REST requests natively using browser memory (token bucket algorithm), validates input payloads strictly using basic structural schemas, sanitizes text strings against script injections, and logs secure headers.',
  },
  {
    title: 'TikTok hook & script writer',
    category: 'marketing',
    platform: 'Instagram/TikTok',
    prompt: 'Generate 5 high-impact viral hook lines followed by a 30-second video script outline for a technical product. The hook must trigger intense visual curiosity within the first 1.8 seconds. Use conversational, relatable language, and specify sound effects and camera transitions inside brackets [like this].',
  }
];

export const AIPromptGenerator: React.FC = () => {
  const [platform, setPlatform] = useState<string>('Midjourney');
  const [coreSubject, setCoreSubject] = useState<string>('');
  const [mood, setMood] = useState<string>('Cinematic');
  const [lighting, setLighting] = useState<string>('Volumetric');
  const [styleMode, setStyleMode] = useState<string>('Photorealistic');
  const [aspectRatio, setAspectRatio] = useState<string>('16:9');
  const [toneMode, setToneMode] = useState<string>('Captivating & Bold');
  const [targetLength, setTargetLength] = useState<string>('Medium Paragraph');
  const [customRole, setCustomRole] = useState<string>('SaaS Marketing Architect');
  
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generatedPrompt, setGeneratedPrompt] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);
  const [copiedPresetIndex, setCopiedPresetIndex] = useState<number | null>(null);

  const handleCopy = (text: string, isPreset: boolean = false, index: number | null = null) => {
    navigator.clipboard.writeText(text);
    if (isPreset && index !== null) {
      setCopiedPresetIndex(index);
      setTimeout(() => setCopiedPresetIndex(null), 1800);
    } else {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleGenerate = () => {
    setIsGenerating(true);
    setGeneratedPrompt('');
    
    // Simulate smart local prompt-engineering compiling
    setTimeout(() => {
      let result = '';
      const cleanSubject = coreSubject.trim() || 'A sleek cybernetic workspace with interactive holographic canvas grids';

      if (['Midjourney', 'Stable Diffusion', 'DALL-E 3'].includes(platform)) {
        const arValue = aspectRatio !== 'Default' ? ` --ar ${aspectRatio}` : '';
        const rawStyle = platform === 'Midjourney' ? ' --style raw --v 6.0' : '';
        
        result = `${styleMode} shot of ${cleanSubject}, defined by a ${mood.toLowerCase()} mood and wrapped in elegant ${lighting.toLowerCase()} setup. Designed in the signature style of premium Octane Render and Unreal Engine 5, high-fidelity textures, global illumination textures, vivid color grading, pristine focus, masterpiece quality${arValue}${rawStyle}`;
      } else {
        result = `You will act as an elite, world-class ${customRole}. Your job is to draft a ${targetLength.toLowerCase()} detailing "${cleanSubject}". Use a highly ${toneMode.toLowerCase()} writing tone and structure. Emphasize visual readability, list structural benefits where useful, and eliminate all generic buzzwords. Start direct and deliver immediate value.`;
      }
      
      setGeneratedPrompt(result);
      setIsGenerating(false);
    }, 1200);
  };

  return (
    <div className="space-y-8" id="ai-prompt-generator-root">
      
      {/* Visual Workspace banner */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-violet-600/10 via-fuchsia-600/10 to-transparent border border-violet-500/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-violet-400 font-bold text-xs uppercase tracking-wider">
            <Sparkles size={14} className="animate-pulse" />
            Interactive Prompt Architect
          </div>
          <h2 className="text-lg font-black text-slate-100">AI Prompt Generator Studio</h2>
          <p className="text-xs text-slate-400">Formulate pristine, high-density prompts for image engines and LLMs instantly with optimal parameter nodes.</p>
        </div>
        <span className="text-[10px] bg-violet-500/10 border border-violet-500/20 text-violet-400 font-mono py-1 px-3 rounded-full font-bold">
          v2.5 Local Core Active
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Parameters Node */}
        <div className="lg:col-span-6 space-y-6">
          <div className="rounded-2xl border border-slate-800/80 bg-slate-900/10 p-5 md:p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800/50 pb-3">
              <span className="text-xs font-bold text-slate-200 uppercase tracking-widest flex items-center gap-2">
                <Sliders size={13} className="text-violet-400" />
                Parameter Nodes
              </span>
              <span className="text-[10px] text-slate-500 font-mono">Select Studio Target</span>
            </div>

            {/* Platform Selector buttons */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Target Machine / Environment</label>
              <div className="grid grid-cols-3 gap-2">
                {['Midjourney', 'Stable Diffusion', 'ChatGPT', 'Claude', 'DALL-E 3'].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      setPlatform(item);
                      setGeneratedPrompt('');
                    }}
                    className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                      platform === item
                        ? 'bg-violet-600/15 border-violet-500 text-violet-400 shadow-lg shadow-violet-500/5'
                        : 'bg-slate-950/50 border-slate-850 text-slate-400 hover:border-slate-700/50 hover:text-slate-250'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {/* Core Idea prompt input */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Core Concept / Idea Subject</label>
              <textarea
                rows={3}
                className="w-full rounded-xl bg-slate-950/60 border border-slate-850 p-3.5 text-xs text-slate-200 focus:border-violet-500 focus:outline-none transition-all placeholder-slate-600 resize-none"
                placeholder={
                  ['Midjourney', 'Stable Diffusion', 'DALL-E 3'].includes(platform)
                    ? 'e.g. A gorgeous cyberpunk gamer girl in neon tinted glasses holding high-tech gear, vivid colors...'
                    : 'e.g. Refactoring a complex legacy async state loop in Node.js to be fully server-side and modular...'
                }
                value={coreSubject}
                onChange={(e) => setCoreSubject(e.target.value)}
              />
            </div>

            {/* Image specific inputs */}
            {['Midjourney', 'Stable Diffusion', 'DALL-E 3'].includes(platform) ? (
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Visual Mood Vibe</label>
                  <select
                    className="w-full rounded-xl bg-slate-950 border border-slate-850 p-2.5 text-xs text-slate-350 focus:border-violet-500 outline-none"
                    value={mood}
                    onChange={(e) => setMood(e.target.value)}
                  >
                    {['Cinematic', 'Ethereal', 'Gothic & Dark', 'Cyberpunk', 'Vaporwave', 'Dreamy Pastel', 'Hyper Brutalist'].map((m) => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Lighting Technique</label>
                  <select
                    className="w-full rounded-xl bg-slate-950 border border-slate-850 p-2.5 text-xs text-slate-350 focus:border-violet-500 outline-none"
                    value={lighting}
                    onChange={(e) => setLighting(e.target.value)}
                  >
                    {['Volumetric', 'Moody Neon Shadow', 'Soft Ambient Studio', 'Golden Hour Raytrace', 'Cyberpunk Laser Flare', 'Dramatic High Contrast'].map((l) => (
                      <option key={l} value={l}>{l}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Artistic Medium Style</label>
                  <select
                    className="w-full rounded-xl bg-slate-950 border border-slate-850 p-2.5 text-xs text-slate-350 focus:border-violet-500 outline-none"
                    value={styleMode}
                    onChange={(e) => setStyleMode(e.target.value)}
                  >
                    {['Photorealistic', 'Sleek 3D Glass Render', 'Watercolor Concept Art', 'Cyber-Retro Pixel Art', 'Abstract Oil Painting', 'Voxel Isometric Layout'].map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Aspect Ratio Node (MJ)</label>
                  <select
                    className="w-full rounded-xl bg-slate-950 border border-slate-850 p-2.5 text-xs text-slate-350 focus:border-violet-500 outline-none"
                    value={aspectRatio}
                    onChange={(e) => setAspectRatio(e.target.value)}
                  >
                    {['16:9', '4:3', '1:1', '9:16', '2:3', 'Default'].map((ar) => (
                      <option key={ar} value={ar}>{ar}</option>
                    ))}
                  </select>
                </div>
              </div>
            ) : (
              // LLM text specific inputs
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Assigned AI Persona Role</label>
                  <select
                    className="w-full rounded-xl bg-slate-950 border border-slate-850 p-2.5 text-xs text-slate-350 focus:border-violet-500 outline-none"
                    value={customRole}
                    onChange={(e) => setCustomRole(e.target.value)}
                  >
                    {['SaaS Marketing Architect', 'Elite Senior Engineer', 'SEO Copywriter Specialist', 'Academics Tutor Guide', 'UX Copy Designer'].map((r) => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Target Writing Tone</label>
                  <select
                    className="w-full rounded-xl bg-slate-950 border border-slate-850 p-2.5 text-xs text-slate-350 focus:border-violet-500 outline-none"
                    value={toneMode}
                    onChange={(e) => setToneMode(e.target.value)}
                  >
                    {['Captivating & Bold', 'Direct & Technical', 'Playful & Witty', 'Inspiring & Mindful', 'Skeptical & Analytical'].map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>

                <div className="col-span-2 space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Expected Output Formatting</label>
                  <select
                    className="w-full rounded-xl bg-slate-950 border border-slate-850 p-2.5 text-xs text-slate-350 focus:border-violet-500 outline-none"
                    value={targetLength}
                    onChange={(e) => setTargetLength(e.target.value)}
                  >
                    {['Medium Paragraph', 'Step-by-step bulleted guide', 'Extensive comprehensive essay', 'Short interactive punchy lines', 'Modular clean code file'].map((tl) => (
                      <option key={tl} value={tl}>{tl}</option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="w-full h-11 bg-gradient-to-r from-violet-500 to-fuchsia-600 hover:brightness-110 active:scale-[0.98] transition-all rounded-xl text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-violet-500/10 disabled:opacity-50"
            >
              <Rocket size={14} className={isGenerating ? 'animate-spin' : ''} />
              {isGenerating ? 'Compiling Hyper Prompt...' : 'Generate Optimized Prompt Blueprint'}
            </button>
          </div>
        </div>

        {/* Right Side: Visual Output Deck & Preset Panels */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
          <div className="rounded-2xl border border-slate-800/80 bg-slate-950 p-5 md:p-6 space-y-4 flex-1 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-xs font-bold text-slate-200 uppercase tracking-widest flex items-center gap-2">
                  <Type size={13} className="text-fuchsia-400" />
                  Pruned Prompt Output
                </span>
                <span className="text-[9px] bg-slate-900 border border-slate-850 font-mono text-emerald-400 font-bold px-2.5 py-0.5 rounded-lg">
                  READY
                </span>
              </div>

              {/* Loader display for Prompt Compilation */}
              {isGenerating ? (
                <div className="rounded-xl border border-slate-850 bg-slate-900/10 p-12 text-center space-y-3 flex flex-col items-center justify-center min-h-[160px]">
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full border border-violet-500/20 border-t-violet-400 animate-spin" />
                    <Sparkles className="absolute inset-2.5 text-violet-400 animate-pulse" size={15} />
                  </div>
                  <p className="text-xs text-slate-400 animate-pulse font-mono">Formulating structural layers...</p>
                </div>
              ) : generatedPrompt ? (
                <div className="rounded-xl border border-violet-500/20 bg-violet-500/5 p-4 space-y-3.5 relative shadow-inner animate-fade-in">
                  <p className="text-xs text-slate-200 leading-relaxed font-light">{generatedPrompt}</p>
                  <div className="flex justify-between items-center pt-3 border-t border-violet-500/10">
                    <span className="text-[10px] text-fuchsia-400 font-mono font-semibold uppercase">{platform} Syntax Compliant</span>
                    <button
                      onClick={() => handleCopy(generatedPrompt)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-violet-500/15 border border-violet-500/20 text-violet-400 hover:bg-violet-500/25 transition-all text-xs font-bold cursor-pointer"
                    >
                      {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                      {copied ? 'Copied' : 'Copy Prompt'}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="rounded-xl border border-slate-850 border-dashed bg-slate-900/10 p-10 text-center space-y-2 text-slate-500 min-h-[160px] flex flex-col justify-center items-center">
                  <LayoutGrid size={24} className="text-slate-650" />
                  <p className="text-xs font-light max-w-xs">Enter a core subject or adjust options, then click generate to compile a high-payload prompt layout.</p>
                </div>
              )}
            </div>

            {/* Quick tips */}
            <div className="rounded-xl border border-white/5 bg-slate-900/25 p-4 space-y-2 mt-4">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block flex items-center gap-1.5 text-indigo-400">
                <Info size={12} />
                Prompting Pro Tip
              </span>
              <p className="text-[11px] text-zinc-400 leading-relaxed font-light">
                {platform === 'Midjourney' 
                  ? "Adding specific lighting types like 'volumetric lighting' or 'neon glow' guides Midjourney to render breathtaking 3D depth. Use 'macro' for extreme detail."
                  : "Assigning helper personas (like 'Senior Software Engineer') aligns LLM weights towards precise, production-ready outputs, discarding fluff words."}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Grid: Trending ready-to-copy prompts section */}
      <div className="space-y-4" id="trending-presets-deck">
        <div className="flex items-center gap-2 border-b border-slate-850 pb-2">
          <Compass size={15} className="text-violet-400 animate-spin" style={{ animationDuration: '6s' }} />
          <h3 className="text-xs uppercase font-extrabold text-slate-400 tracking-wider">Trending Creator Prompts</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {TRENDING_PRESETS.map((item, index) => (
            <div
              key={index}
              className="rounded-xl border border-slate-850 bg-slate-900/10 p-4 hover:border-slate-700/50 transition-all flex flex-col justify-between space-y-3.5 group relative"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold uppercase font-mono tracking-widest text-violet-400">
                    {item.platform} • {item.category}
                  </span>
                  <button
                    onClick={() => handleCopy(item.prompt, true, index)}
                    className="p-1.5 rounded-lg bg-slate-950 text-slate-500 hover:text-white transition-colors cursor-pointer"
                    title="Quick Copy"
                  >
                    {copiedPresetIndex === index ? <Check size={11} className="text-emerald-400" /> : <Copy size={11} />}
                  </button>
                </div>
                <h4 className="text-xs font-bold text-slate-200">{item.title}</h4>
                <p className="text-[11px] text-slate-450 leading-relaxed line-clamp-2 select-none pointer-events-none font-light">
                  {item.prompt}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
