import React, { useState } from 'react';
import { LucideIcon } from '../components/LucideIcon';

export const WordCounter: React.FC = () => {
  const [text, setText] = useState('');

  const charWithSpaces = text.length;
  const charWithoutSpaces = text.replace(/\s/g, '').length;
  
  const words = text.trim() === '' ? [] : text.trim().split(/\s+/);
  const wordCount = words.length;

  const sentences = text.trim() === '' ? [] : text.split(/[.!?]+\s*/).filter(Boolean);
  const sentenceCount = sentences.length;

  const paragraphs = text.trim() === '' ? [] : text.split(/\n+\s*/).filter(Boolean);
  const paragraphCount = paragraphs.length;

  // Assumes average reading speed of 200 words/minute
  const readingTime = Math.ceil(wordCount / 200);

  const clearText = () => {
    setText('');
  };

  const handlePaste = async () => {
    try {
      const clipboardText = await navigator.clipboard.readText();
      setText(clipboardText);
    } catch {
      // Ignore fallback
    }
  };

  return (
    <div className="space-y-6" id="word-counter-root">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 text-center">
          <span className="text-2xl font-black text-violet-400 font-mono">{wordCount}</span>
          <p className="text-xs text-slate-400 font-semibold mt-1">Total Words</p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 text-center">
          <span className="text-2xl font-black text-emerald-400 font-mono">{charWithSpaces}</span>
          <p className="text-xs text-slate-400 font-semibold mt-1">Characters (with space)</p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 text-center">
          <span className="text-2xl font-black text-amber-400 font-mono">{charWithoutSpaces}</span>
          <p className="text-xs text-slate-400 font-semibold mt-1">Letters (no space)</p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 text-center">
          <span className="text-2xl font-black text-rose-400 font-mono">~ {readingTime}m</span>
          <p className="text-xs text-slate-400 font-semibold mt-1">Estimated Read Speed</p>
        </div>
      </div>

      <div className="flex flex-col space-y-3 rounded-xl border border-slate-700/50 bg-slate-900/40 p-5 backdrop-blur">
        <div className="flex items-center justify-between">
          <label className="block text-sm font-semibold text-slate-300">Insert or Paste Your Copy</label>
          <div className="flex gap-2">
            <button
              onClick={handlePaste}
              className="rounded-lg border border-slate-800 hover:border-slate-700 bg-slate-950 px-3 py-1.5 text-xs text-slate-400 hover:text-slate-200 transition-all flex items-center gap-1 cursor-pointer"
            >
              <LucideIcon name="Copy" size={12} />
              Paste From Clipboard
            </button>
            <button
              onClick={clearText}
              disabled={text.trim() === ''}
              className="rounded-lg border border-red-900/40 hover:border-red-850 bg-red-950/20 px-3 py-1.5 text-xs text-red-400 transition-all flex items-center gap-1 disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
            >
              <LucideIcon name="Trash" size={12} />
              Clear Selection
            </button>
          </div>
        </div>

        <textarea
          className="w-full rounded-xl border border-slate-700/60 bg-slate-950 px-4 py-4.5 text-sm text-slate-100 placeholder-slate-500 focus:border-violet-500 focus:outline-none focus:ring-1 focus:ring-violet-500 transition-all font-sans leading-relaxed min-h-[220px]"
          placeholder="Start writing or paste custom documents to perform analytics in real-time..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          id="word-counter-textarea"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-1 border-t border-slate-800/60 pt-3">
          <div className="flex justify-between items-center text-xs text-slate-400">
            <span>Sentences Measured:</span>
            <span className="font-mono font-bold text-slate-200">{sentenceCount}</span>
          </div>

          <div className="flex justify-between items-center text-xs text-slate-400">
            <span>Paragraph Blocks:</span>
            <span className="font-mono font-bold text-slate-200">{paragraphCount}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
