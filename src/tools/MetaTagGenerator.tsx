import React, { useState } from 'react';
import { LucideIcon } from '../components/LucideIcon';

interface MetaDataState {
  title: string;
  description: string;
  keywords: string;
  author: string;
  robots: string;
  ogType: string;
  ogUrl: string;
  ogImage: string;
  twitterCard: string;
}

export const MetaTagGenerator: React.FC = () => {
  const [meta, setMeta] = useState<MetaDataState>({
    title: 'ToolsNovaBook - Fast Secure Browser Utilities Suite',
    description: 'Access secure, decentralized online utility calculators, image compressors, generators, and Converters running fully in your browser memory.',
    keywords: 'browser tools, online utilities, image compressor, pdf merger, qr generator, secure tools',
    author: 'ToolsNovaBook Studio',
    robots: 'index, follow',
    ogType: 'website',
    ogUrl: 'https://toolsnovabook.com',
    ogImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&q=80',
    twitterCard: 'summary_large_image',
  });

  const [copied, setCopied] = useState<string | null>(null);

  const handleInputChange = (key: keyof MetaDataState, val: string) => {
    setMeta(prev => ({ ...prev, [key]: val }));
  };

  const generateHTMLCode = () => {
    return `<!-- Must-have Meta Tags -->
<title>${meta.title}</title>
<meta name="title" content="${meta.title}">
<meta name="description" content="${meta.description}">
${meta.keywords ? `<meta name="keywords" content="${meta.keywords}">` : ''}
${meta.author ? `<meta name="author" content="${meta.author}">` : ''}
<meta name="robots" content="${meta.robots}">

<!-- Open Graph / Facebook -->
<meta property="og:type" content="${meta.ogType}">
<meta property="og:url" content="${meta.ogUrl}">
<meta property="og:title" content="${meta.title}">
<meta property="og:description" content="${meta.description}">
${meta.ogImage ? `<meta property="og:image" content="${meta.ogImage}">` : ''}

<!-- Twitter -->
<meta property="twitter:card" content="${meta.twitterCard}">
<meta property="twitter:url" content="${meta.ogUrl}">
<meta property="twitter:title" content="${meta.title}">
<meta property="twitter:description" content="${meta.description}">
${meta.ogImage ? `<meta property="twitter:image" content="${meta.ogImage}">` : ''}`;
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generateHTMLCode());
    setCopied('html');
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="space-y-6" id="meta-tag-generator-root">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Form Inputs */}
        <div className="lg:col-span-6 space-y-4 rounded-xl border border-slate-800 bg-slate-900/35 p-5">
          <h3 className="text-xs font-bold text-slate-350 uppercase tracking-widest flex items-center gap-2">
            <LucideIcon name="Edit" size={13} className="text-violet-400" />
            SEO Configurations
          </h3>

          <div className="space-y-3">
            {/* Title */}
            <div>
              <label className="text-[10px] uppercase font-bold text-slate-450 block mb-1">Meta Title</label>
              <input
                type="text"
                value={meta.title}
                onChange={e => handleInputChange('title', e.target.value)}
                placeholder="Enter title (recommended under 60 characters)..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 placeholder-slate-650 focus:border-violet-500/50 focus:outline-none"
              />
              <span className={`text-[9px] font-mono block mt-1 text-right ${meta.title.length > 60 ? 'text-amber-400' : 'text-slate-500'}`}>
                {meta.title.length} / 60 characters
              </span>
            </div>

            {/* Description */}
            <div>
              <label className="text-[10px] uppercase font-bold text-slate-450 block mb-1">Meta Description</label>
              <textarea
                rows={3}
                value={meta.description}
                onChange={e => handleInputChange('description', e.target.value)}
                placeholder="Enter descriptive overview (recommended under 160 characters)..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 placeholder-slate-650 focus:border-violet-500/50 focus:outline-none"
              />
              <span className={`text-[9px] font-mono block mt-1 text-right ${meta.description.length > 160 ? 'text-amber-400' : 'text-slate-500'}`}>
                {meta.description.length} / 160 characters
              </span>
            </div>

            {/* Keywords */}
            <div>
              <label className="text-[10px] uppercase font-bold text-slate-450 block mb-1">Keywords (Comma separated)</label>
              <input
                type="text"
                value={meta.keywords}
                onChange={e => handleInputChange('keywords', e.target.value)}
                placeholder="seo tools, online generators, images, etc."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-violet-500/50 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              {/* Author */}
              <div>
                <label className="text-[10px] uppercase font-bold text-slate-450 block mb-1">Author / Brand</label>
                <input
                  type="text"
                  value={meta.author}
                  onChange={e => handleInputChange('author', e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-violet-500/50 focus:outline-none"
                />
              </div>

              {/* Robots */}
              <div>
                <label className="text-[10px] uppercase font-bold text-slate-450 block mb-1">Robots Directives</label>
                <select
                  value={meta.robots}
                  onChange={e => handleInputChange('robots', e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-violet-500/50 focus:outline-none"
                >
                  <option value="index, follow">Index, Follow</option>
                  <option value="noindex, nofollow">Noindex, Nofollow</option>
                  <option value="index, nofollow">Index, Nofollow</option>
                  <option value="noindex, follow">Noindex, Follow</option>
                </select>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800 mt-3 space-y-3">
              <span className="text-[10px] uppercase font-bold text-slate-450 block">Social Settings (Open Graph / Cards)</span>

              <div className="grid grid-cols-2 gap-3">
                {/* OG Type */}
                <div>
                  <label className="text-[9px] uppercase font-bold text-slate-500 block mb-1">OG Type</label>
                  <select
                    value={meta.ogType}
                    onChange={e => handleInputChange('ogType', e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-violet-500/50 focus:outline-none"
                  >
                    <option value="website">Website</option>
                    <option value="article">Article</option>
                    <option value="book">Book</option>
                    <option value="profile">Profile</option>
                  </select>
                </div>

                {/* Twitter Card */}
                <div>
                  <label className="text-[9px] uppercase font-bold text-slate-500 block mb-1">Twitter Card</label>
                  <select
                    value={meta.twitterCard}
                    onChange={e => handleInputChange('twitterCard', e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-violet-500/50 focus:outline-none"
                  >
                    <option value="summary_large_image">Summary Large Image</option>
                    <option value="summary">Summary Card</option>
                    <option value="app">App Card</option>
                  </select>
                </div>
              </div>

              {/* OG URL */}
              <div>
                <label className="text-[9px] uppercase font-bold text-slate-500 block mb-1">Canonical URL</label>
                <input
                  type="text"
                  value={meta.ogUrl}
                  onChange={e => handleInputChange('ogUrl', e.target.value)}
                  placeholder="https://example.com"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-violet-500/50 focus:outline-none"
                />
              </div>

              {/* OG Image */}
              <div>
                <label className="text-[9px] uppercase font-bold text-slate-500 block mb-1">Meta Cover Image URL</label>
                <input
                  type="text"
                  value={meta.ogImage}
                  onChange={e => handleInputChange('ogImage', e.target.value)}
                  placeholder="https://example.com/cover.jpg"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-violet-500/50 focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Live Output & Previews */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-4">
          {/* HTML Output Block */}
          <div className="rounded-xl border border-slate-800 bg-slate-950 p-5 space-y-3 relative flex-1 flex flex-col">
            <div className="flex items-center justify-between border-b border-slate-900 pb-2">
              <span className="text-xs font-mono font-purple-400 text-violet-400">meta_tags_output.html</span>
              <button
                onClick={copyToClipboard}
                className="py-1 px-3 rounded-lg bg-slate-900 hover:bg-slate-850 border border-slate-800 text-slate-200 text-[10px] font-bold transition-all flex items-center gap-1 cursor-pointer select-none"
              >
                <LucideIcon name={copied === 'html' ? 'Check' : 'Copy'} size={11} />
                {copied === 'html' ? 'Copied' : 'Copy HTML'}
              </button>
            </div>

            <pre className="text-[10px] leading-relaxed font-mono text-slate-350 p-3 bg-slate-955 rounded-xl border border-slate-900 overflow-x-auto overflow-y-auto max-h-[170px] lg:max-h-none flex-1">
              <code>{generateHTMLCode()}</code>
            </pre>
          </div>

          {/* Social Simulation Preview Block */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/10 p-5 space-y-4">
            <h4 className="text-[10px] uppercase font-bold text-slate-450 tracking-widest block border-b border-slate-850 pb-2">
              Live Mock Previews
            </h4>

            {/* Google Search Engine Preview */}
            <div className="space-y-1">
              <span className="text-[9px] text-slate-500 font-bold font-mono">GOOGLE SERP PREVIEW</span>
              <div className="rounded-xl border border-slate-850 bg-slate-950 p-3.5 space-y-1">
                <span className="text-[10px] text-slate-400 font-sans block truncate">
                  {meta.ogUrl.replace(/^https?:\/\//i, '')} &gt; ...
                </span>
                <span className="text-sm font-bold text-blue-400 hover:underline cursor-pointer block truncate leading-tight">
                  {meta.title}
                </span>
                <p className="text-xs text-slate-400 line-clamp-2 leading-snug font-light">
                  {meta.description || 'Provide a beautiful meta description to optimize immediate viewer engagement records in search crawlers.'}
                </p>
              </div>
            </div>

            {/* Twitter Card social preview */}
            <div className="space-y-1">
              <span className="text-[9px] text-slate-500 font-bold font-mono">TWITTER / X SOCIAL CARD PREVIEW</span>
              <div className="rounded-xl border border-slate-850 bg-slate-950 overflow-hidden text-left border">
                {meta.ogImage && (
                  <div className="aspect-[1.91/1] w-full bg-slate-900">
                    <img src={meta.ogImage} alt="Social mockup preview" className="w-full h-full object-cover" />
                  </div>
                )}
                <div className="p-3 bg-slate-905 border-t border-slate-900">
                  <span className="text-[9px] text-slate-500 uppercase tracking-wider block font-mono">
                    {meta.ogUrl.replace(/^https?:\/\//i, '')}
                  </span>
                  <span className="text-xs font-bold text-slate-200 block truncate mt-0.5">{meta.title}</span>
                  <p className="text-[11px] text-slate-400 line-clamp-2 mt-0.5 leading-normal font-light">
                    {meta.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
