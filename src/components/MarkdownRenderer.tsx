import React, { useState } from 'react';
import { LucideIcon } from './LucideIcon';

interface MarkdownRendererProps {
  content: string;
}

export const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content }) => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopyCode = (code: string, index: number) => {
    navigator.clipboard.writeText(code);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  // Pre-parse content into block tokens for high accuracy layout styling
  const blocks = content.split('\n\n');

  return (
    <div className="space-y-6 text-slate-300 leading-relaxed font-normal text-sm md:text-[15px] font-sans">
      {blocks.map((block, index) => {
        const trimmed = block.trim();
        if (!trimmed) return null;

        // Code block parser (starting with ```)
        if (trimmed.startsWith('```')) {
          const lines = trimmed.split('\n');
          const firstLine = lines[0];
          const lang = firstLine.replace('```', '').trim() || 'code';
          const codeLines = lines.slice(1, lines.length - (lines[lines.length - 1] === '```' ? 1 : 0));
          const codeString = codeLines.join('\n');

          return (
            <div key={index} className="relative rounded-xl overflow-hidden border border-slate-800/80 bg-slate-950/90 my-5 font-mono group shadow-xl transition-all hover:border-violet-500/20">
              {/* Header bar */}
              <div className="flex items-center justify-between px-4 py-2 bg-slate-900/40 border-b border-slate-800/60 text-xs text-slate-400 font-mono">
                <span className="flex items-center gap-1.5 uppercase tracking-wider font-semibold text-[10px] text-violet-400">
                  <LucideIcon name="Code" size={11} /> {lang}
                </span>
                <button
                  onClick={() => handleCopyCode(codeString, index)}
                  className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-705 text-slate-300 text-[10px] font-bold transition-all flex items-center gap-1 cursor-pointer select-none"
                  title="Copy snippet"
                >
                  <LucideIcon name={copiedIndex === index ? "Check" : "Copy"} size={11} className={copiedIndex === index ? "text-emerald-400" : ""} />
                  {copiedIndex === index ? "Copied" : "Copy"}
                </button>
              </div>
              {/* Pre/code view */}
              <pre className="p-4 overflow-x-auto text-[12px] leading-relaxed text-violet-200/90 font-mono scrolling-touch custom-scrollbar">
                <code>{codeString}</code>
              </pre>
            </div>
          );
        }

        // Heading 1 (# title)
        if (trimmed.startsWith('# ')) {
          return (
            <h1 key={index} className="text-2xl sm:text-3xl font-extrabold text-white mt-8 mb-4 tracking-tight border-b border-slate-850 pb-2">
              {trimmed.replace('# ', '')}
            </h1>
          );
        }

        // Heading 2 (## subtitle)
        if (trimmed.startsWith('## ')) {
          const rawText = trimmed.replace('## ', '');
          const id = rawText.toLowerCase().replace(/[^a-z0-9]+/g, '-');
          return (
            <h2 key={index} id={id} className="text-xl sm:text-2xl font-bold text-white mt-7 mb-3 tracking-tight flex items-center gap-2">
              <span className="text-violet-500 font-mono text-lg font-normal">#</span> {rawText}
            </h2>
          );
        }

        // Heading 3 (### header)
        if (trimmed.startsWith('### ')) {
          const rawText = trimmed.replace('### ', '');
          // Parse dynamic id matching toc configurations
          let id = '';
          if (rawText.toLowerCase().includes('introduction')) id = 'introduction';
          else if (rawText.toLowerCase().includes('best-generators') || rawText.toLowerCase().includes('imagery') || rawText.toLowerCase().includes('creators')) id = 'best-generators';
          else if (rawText.toLowerCase().includes('workflow')) id = 'workflow-hacks';
          else if (rawText.toLowerCase().includes('privacy')) id = 'privacy';
          else if (rawText.toLowerCase().includes('cloud') || rawText.toLowerCase().includes('bulk')) id = 'cloud-threats';
          else if (rawText.toLowerCase().includes('sandbox')) id = 'browser-sandbox';
          else if (rawText.toLowerCase().includes('clicks-importance') || rawText.toLowerCase().includes('rate')) id = 'clicks-importance';
          else if (rawText.toLowerCase().includes('title-pattern') || rawText.toLowerCase().includes('title')) id = 'title-patterns';
          else if (rawText.toLowerCase().includes('graphics') || rawText.toLowerCase().includes('thumbnail')) id = 'graphics-rules';
          else if (rawText.toLowerCase().includes('system-latency') || rawText.toLowerCase().includes('delay')) id = 'system-latency';
          else if (rawText.toLowerCase().includes('os-optimization') || rawText.toLowerCase().includes('operating')) id = 'os-optimizations';
          else if (rawText.toLowerCase().includes('display-refresh') || rawText.toLowerCase().includes('frame')) id = 'display-refresh';
          else if (rawText.toLowerCase().includes('first-3-seconds') || rawText.toLowerCase().includes('retention')) id = 'first-3-seconds';
          else if (rawText.toLowerCase().includes('hashtag')) id = 'hashtag-formula';
          else if (rawText.toLowerCase().includes('caption-layout') || rawText.toLowerCase().includes('copy')) id = 'caption-layouts';
          else if (rawText.toLowerCase().includes('semantic') || rawText.toLowerCase().includes('headings')) id = 'semantic-hierarchy';
          else if (rawText.toLowerCase().includes('schema') || rawText.toLowerCase().includes('snippet')) id = 'schema-markup';
          else if (rawText.toLowerCase().includes('internal-links') || rawText.toLowerCase().includes('pathway')) id = 'internal-links';
          else if (rawText.toLowerCase().includes('skilset') || rawText.toLowerCase().includes('niche')) id = 'skilset-mapping';
          else if (rawText.toLowerCase().includes('micro-saas') || rawText.toLowerCase().includes('utility')) id = 'micro-saas';
          else if (rawText.toLowerCase().includes('pitch') || rawText.toLowerCase().includes('strategy')) id = 'client-outreach';
          else if (rawText.toLowerCase().includes('compiler') || rawText.toLowerCase().includes('memoization')) id = 'react19-compiler';
          else if (rawText.toLowerCase().includes('styling') || rawText.toLowerCase().includes('tailwind') || rawText.toLowerCase().includes('css')) id = 'tailwind-v4';
          else if (rawText.toLowerCase().includes('bundler') || rawText.toLowerCase().includes('tree')) id = 'vite-optimization';
          else if (rawText.toLowerCase().includes('color-harm') || rawText.toLowerCase().includes('palette')) id = 'color-harmonies';
          else if (rawText.toLowerCase().includes('grid') || rawText.toLowerCase().includes('spacing')) id = 'grid-alignments';
          else if (rawText.toLowerCase().includes('typography') || rawText.toLowerCase().includes('pairing')) id = 'type-pairings';
          else if (rawText.toLowerCase().includes('files') || rawText.toLowerCase().includes('compress')) id = 'organizing-files';
          else if (rawText.toLowerCase().includes('picks') || rawText.toLowerCase().includes('app')) id = 'top-10-apps';
          else if (rawText.toLowerCase().includes('batching') || rawText.toLowerCase().includes('block')) id = 'task-batching';
          else if (rawText.toLowerCase().includes('milestone') || rawText.toLowerCase().includes('psychology')) id = 'milestone-systems';
          else if (rawText.toLowerCase().includes('chronos') || rawText.toLowerCase().includes('time')) id = 'chronos-metrics';
          else if (rawText.toLowerCase().includes('recom-tools') || rawText.toLowerCase().includes('scheduler') || rawText.toLowerCase().includes('recommend')) id = 'recom-tools';
          else id = rawText.toLowerCase().replace(/[^a-z0-9]+/g, '-');

          return (
            <h3 key={index} id={id} className="text-lg sm:text-xl font-bold text-slate-100 mt-6 mb-3 tracking-wide border-l-2 border-violet-500 pl-3">
              {rawText}
            </h3>
          );
        }

        // Blockquotes (> text)
        if (trimmed.startsWith('> ')) {
          return (
            <blockquote key={index} className="border-l-4 border-violet-500 bg-slate-950/50 rounded-r-lg px-4 py-3 text-xs md:text-sm text-slate-350 italic font-light my-5">
              {trimmed.replace('> ', '').replace('**', '').replace('**', '')}
            </blockquote>
          );
        }

        // Bullet point list (- text or * text)
        if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
          const lines = trimmed.split('\n');
          return (
            <ul key={index} className="list-disc pl-5 space-y-2 my-4 text-xs md:text-sm text-slate-300">
              {lines.map((line, lIndex) => {
                const inner = line.replace(/^[-*]\s+/, '');
                // Handle bold inside bullets
                return (
                  <li key={lIndex} className="leading-relaxed">
                    {parseInlineStyling(inner)}
                  </li>
                );
              })}
            </ul>
          );
        }

        // Numbered lists (1. text)
        if (/^\d+\.\s+/.test(trimmed)) {
          const lines = trimmed.split('\n');
          return (
            <ol key={index} className="list-decimal pl-5 space-y-2 my-4 text-xs md:text-sm text-slate-300">
              {lines.map((line, lIndex) => {
                const inner = line.replace(/^\d+\.\s+/, '');
                return (
                  <li key={lIndex} className="leading-relaxed">
                    {parseInlineStyling(inner)}
                  </li>
                );
              })}
            </ol>
          );
        }

        // Default Paragraph
        return (
          <p key={index} className="font-light leading-relaxed my-4 text-slate-300">
            {parseInlineStyling(trimmed)}
          </p>
        );
      })}
    </div>
  );
};

// Quick inline styling processor (bold, italic markers support)
function parseInlineStyling(text: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  let currentText = text;

  // Render basic bold **bold**
  const regex = /\*\*([^*]+)\*\*/g;
  let match;
  let lastIndex = 0;

  class Token {
    constructor(public type: 'text' | 'bold', public value: string) {}
  }

  const tokens: Token[] = [];
  let lastIdx = 0;
  let m;

  // Reset regex
  regex.lastIndex = 0;
  while ((m = regex.exec(text)) !== null) {
    if (m.index > lastIdx) {
      tokens.push(new Token('text', text.substring(lastIdx, m.index)));
    }
    tokens.push(new Token('bold', m[1]));
    lastIdx = regex.lastIndex;
  }
  if (lastIdx < text.length) {
    tokens.push(new Token('text', text.substring(lastIdx)));
  }

  return tokens.map((t, idx) => {
    if (t.type === 'bold') {
      return <strong key={idx} className="font-bold text-white bg-violet-950/20 px-1 rounded">{t.value}</strong>;
    }
    return t.value;
  });
}
