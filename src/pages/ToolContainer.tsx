import React, { useState, useEffect } from 'react';
import { Tool } from '../types';
import { tools, categories } from '../data';
import { LucideIcon } from '../components/LucideIcon';
import { QrGenerator } from '../tools/QrGenerator';
import { YtThumbnail } from '../tools/YtThumbnail';
import { ImageConverter } from '../tools/ImageConverter';
import { PasswordGenerator } from '../tools/PasswordGenerator';
import { WordCounter } from '../tools/WordCounter';
import { AgeCalculator } from '../tools/AgeCalculator';
import { PdfMerge } from '../tools/PdfMerge';
import { ColorPicker } from '../tools/ColorPicker';
import { ImageCompressor } from '../tools/ImageCompressor';
import { AIPromptGenerator } from '../tools/AIPromptGenerator';
import { YtTitleGenerator } from '../tools/YtTitleGenerator';
import { HashtagGenerator } from '../tools/HashtagGenerator';
import { IgCaptionGenerator } from '../tools/IgCaptionGenerator';
import { BgRemover } from '../tools/BgRemover';
import { StylishFontGenerator } from '../tools/StylishFontGenerator';
import { UsernameGenerator } from '../tools/UsernameGenerator';
import { MetaTagGenerator } from '../tools/MetaTagGenerator';
import { GamingNameGenerator } from '../tools/GamingNameGenerator';
import { AdSpace } from '../components/AdSpace';

interface ToolContainerProps {
  tool: Tool;
  onSelectTool: (tool: Tool) => void;
  onNavigate: (page: string, params?: any) => void;
}

export const ToolContainer: React.FC<ToolContainerProps> = ({ tool, onSelectTool, onNavigate }) => {
  const [userRating, setUserRating] = useState<number | null>(null);
  const [rated, setRated] = useState(false);
  const [recentTools, setRecentTools] = useState<Tool[]>([]);

  // Update recent tools list using localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('recent_tools_list');
      let parsed: string[] = saved ? JSON.parse(saved) : [];
      
      // filter and push current
      parsed = parsed.filter(id => id !== tool.id);
      parsed.unshift(tool.id);
      parsed = parsed.slice(0, 4); // max 4 items

      localStorage.setItem('recent_tools_list', JSON.stringify(parsed));
      
      const loadedTools = parsed
        .map(id => tools.find(t => t.id === id))
        .filter((t): t is Tool => !!t && t.id !== tool.id);

      setRecentTools(loadedTools);
    } catch {
      // safe fallback
    }
    // reset rating state for new tool load
    setUserRating(null);
    setRated(false);
  }, [tool]);

  const handleRate = (stars: number) => {
    setUserRating(stars);
    setRated(true);
  };

  const relatedTools = tools.filter(
    t => t.category === tool.category && t.id !== tool.id
  ).slice(0, 3);

  // Switch map loader
  const renderSelectedTool = () => {
    switch (tool.id) {
      case 'qr-generator':
        return <QrGenerator />;
      case 'yt-thumbnail':
        return <YtThumbnail />;
      case 'image-converter':
        return <ImageConverter />;
      case 'password-generator':
        return <PasswordGenerator />;
      case 'word-counter':
        return <WordCounter />;
      case 'age-calculator':
        return <AgeCalculator />;
      case 'pdf-merge':
        return <PdfMerge />;
      case 'color-picker':
        return <ColorPicker />;
      case 'image-compressor':
        return <ImageCompressor />;
      case 'ai-prompt-generator':
        return <AIPromptGenerator />;
      case 'yt-title-generator':
        return <YtTitleGenerator />;
      case 'hashtag-generator':
        return <HashtagGenerator />;
      case 'ig-caption-generator':
        return <IgCaptionGenerator />;
      case 'bg-remover':
        return <BgRemover />;
      case 'stylish-font-generator':
        return <StylishFontGenerator />;
      case 'username-generator':
        return <UsernameGenerator />;
      case 'meta-tag-generator':
        return <MetaTagGenerator />;
      case 'gaming-name-generator':
        return <GamingNameGenerator />;
      default:
        return (
          <div className="p-10 text-center text-slate-400 font-mono">
            Utility sandbox currently under construction.
          </div>
        );
    }
  };

  const categoryName = categories.find(c => c.id === tool.category)?.name || 'Utility';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in" id="tool-container-root">
      {/* Left side: Main Tool + Instruction detail panels */}
      <div className="lg:col-span-9 space-y-8">
        
        {/* Breadcrumbs and headers */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <button onClick={() => onNavigate('home')} className="hover:text-slate-300 font-bold select-none cursor-pointer">Home</button>
            <span>/</span>
            <button onClick={() => onNavigate('categories', { categoryId: tool.category })} className="hover:text-slate-300 select-none cursor-pointer">{categoryName}</button>
            <span>/</span>
            <span className="text-violet-400 font-semibold">{tool.name}</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-black text-slate-100 flex items-center gap-3">
                <span className="p-2 bg-gradient-to-br from-violet-500/10 to-indigo-505/10 text-violet-400 rounded-xl border border-violet-500/15">
                  <LucideIcon name={tool.iconName} size={24} />
                </span>
                {tool.name}
              </h1>
              <p className="text-xs text-slate-400 mt-2 font-medium leading-relaxed max-w-2xl">{tool.description}</p>
            </div>
            
            <div className="flex gap-2 shrink-0">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-3 py-1 text-[10px] font-bold text-emerald-400 uppercase tracking-wider">
                ● Browser Local Execution
              </span>
            </div>
          </div>
        </div>

        {/* AdSense display spacing top */}
        <AdSpace type="banner" />

        {/* Core Tool execution panel visual */}
        <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 shadow-2xl relative overflow-visible" id="active-tool-render-box">
          {renderSelectedTool()}
        </div>

        {/* Thorough instruction writeup layout */}
        <div className="rounded-xl border border-slate-805 bg-slate-900/10 p-5 md:p-6 space-y-4">
          <h3 className="text-sm font-extrabold text-slate-201 flex items-center gap-2">
            <LucideIcon name="Info" size={16} className="text-violet-400" />
            Detailed Operational Guide
          </h3>
          <p className="text-xs text-slate-450 leading-relaxed font-light">
            {tool.longDescription}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2 pt-3 border-t border-slate-850/80">
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider block">Security Safeguard</span>
              <p className="text-xs text-slate-400 leading-normal font-light">
                This platform implements native local state wrappers. Your files cannot leave your browser or land on foreign hosting directories.
              </p>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider block">Format Compatibility</span>
              <p className="text-xs text-slate-400 leading-normal font-light">
                Supports exports directly in standard, hardware-encoded extensions like PNG, JPEG, PDF, HSL, or WebP.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Right side Sidebar: Related tools + Rating systems feedback */}
      <div className="lg:col-span-3 space-y-6">
        
        {/* Helper Rating Form Card */}
        <div className="rounded-xl border border-slate-800 bg-slate-950 p-4.5 space-y-4 shadow text-center">
          <span className="text-[10px] uppercase font-bold text-slate-500 tracking-widest block border-b border-slate-850 pb-1.5">Rate this tool</span>
          
          {rated ? (
            <div className="space-y-1.5 animate-fade-in" id="rating-success-message">
              <p className="text-xs text-emerald-400 font-bold">Feedback Registered! ✓</p>
              <p className="text-[11px] text-slate-500 leading-normal">
                Thank you for rating ToolsNovaBook! We utilize feedback lists to streamline calculators algorithms.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-xs text-slate-400 font-light leading-snug">How satisfied are you with this tool's browser performance?</p>
              <div className="flex items-center justify-center gap-1">
                {[1, 2, 3, 4, 5].map((stars) => (
                  <button
                    key={stars}
                    onClick={() => handleRate(stars)}
                    className="p-1 text-slate-600 hover:text-amber-400 transition-colors cursor-pointer text-xl"
                    title={`Rate ${stars} Stars`}
                  >
                    ★
                  </button>
                ))}
              </div>
              <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider block">Click star levels above</span>
            </div>
          )}
        </div>

        {/* AdSense ready display sidebar */}
        <AdSpace type="sidebar" />

        {/* Related Category Tools list */}
        {relatedTools.length > 0 && (
          <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4.5 space-y-3 shadow-inner" id="related-tools-deck">
            <span className="text-[10px] uppercase font-bold text-slate-500 tracking-widest block border-b border-slate-850 pb-1.5">Related Utilities</span>
            <div className="space-y-2.5">
              {relatedTools.map((t) => (
                <div
                  key={t.id}
                  onClick={() => onSelectTool(t)}
                  className="group flex flex-col justify-between p-2.5 rounded-lg border border-slate-850 hover:border-violet-500/30 bg-slate-900/40 cursor-pointer transition-colors"
                >
                  <span className="text-xs font-bold text-slate-300 group-hover:text-violet-300 line-clamp-1">{t.name}</span>
                  <p className="text-[10px] text-slate-550 line-clamp-1 mt-0.5 leading-normal">{t.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recent tools checklist */}
        {recentTools.length > 0 && (
          <div className="rounded-xl border border-slate-800 bg-slate-950/40 p-4.5 space-y-3" id="recent-tools-deck">
            <span className="text-[10px] uppercase font-bold text-slate-500 tracking-widest block border-b border-slate-850 pb-1.5">Recent sandboxes</span>
            <div className="space-y-2">
              {recentTools.map((t) => (
                <div
                  key={t.id}
                  onClick={() => onSelectTool(t)}
                  className="flex items-center gap-2 text-xs text-slate-400 hover:text-slate-200 cursor-pointer transition-colors"
                >
                  <LucideIcon name={t.iconName} size={12} className="text-slate-500 shrink-0" />
                  <span className="truncate">{t.name}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
