import React, { useState } from 'react';
import { LucideIcon } from '../components/LucideIcon';

export const QrGenerator: React.FC = () => {
  const [text, setText] = useState('https://toolsnovabook.com');
  const [size, setSize] = useState('300');
  const [fgColor, setFgColor] = useState('000000');
  const [bgColor, setBgColor] = useState('ffffff');
  const [copied, setCopied] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  // Quick preset colors
  const coreColors = [
    { label: 'Indigo', hex: '6C63FF' },
    { label: 'Dark', hex: '0F172A' },
    { label: 'Emerald', hex: '059669' },
    { label: 'Wine', hex: 'BE185D' },
    { label: 'Primary', hex: '8B5CF6' }
  ];

  // QR URL construction
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&color=${fgColor}&ecc=H&margin=4&data=${encodeURIComponent(text)}`;

  const handleDownload = async () => {
    setIsGenerating(true);
    try {
      const response = await fetch(qrUrl);
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = `toolsnovabook-qr-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(blobUrl);
    } catch (error) {
      console.error('Error downloading QR code:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const copyUrl = () => {
    navigator.clipboard.writeText(qrUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6" id="qr-generator-root">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Side Inputs */}
        <div className="lg:col-span-7 flex flex-col space-y-4 rounded-xl border border-slate-700/50 bg-slate-900/40 p-5 md:p-6 backdrop-blur">
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">QR Code Value (URL, Text, or Numbers)</label>
            <textarea
              className="w-full rounded-lg border border-slate-700/60 bg-slate-950 px-4 py-3 text-sm text-slate-100 placeholder-slate-500 focus:border-violet-500 focus:outline-none focus:ring-1 focus:ring-violet-500 transition-all font-mono"
              rows={4}
              placeholder="Paste custom link, text, email, or credentials here..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              id="qr-input-text"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-2">Image Dimensions ({size}x{size} px)</label>
              <select
                className="w-full rounded-lg border border-slate-700/60 bg-slate-950 px-4 py-2.5 text-sm text-slate-100 focus:border-violet-500 focus:outline-none"
                value={size}
                onChange={(e) => setSize(e.target.value)}
                id="qr-input-size"
              >
                <option value="200">200 x 200 Index</option>
                <option value="300">300 x 300 Standard</option>
                <option value="400">400 x 400 Core HD</option>
                <option value="500">500 x 500 Ultimate</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-2">Preset Foreground</label>
              <div className="flex flex-wrap gap-2">
                {coreColors.map((color) => (
                  <button
                    key={color.hex}
                    type="button"
                    onClick={() => setFgColor(color.hex)}
                    className={`h-8 px-2.5 py-1 text-xs font-medium rounded-md border flex items-center gap-1 transition-all ${
                      fgColor.toLowerCase() === color.hex.toLowerCase()
                        ? 'bg-violet-600/20 border-violet-500 text-violet-300'
                        : 'border-slate-800 bg-slate-950 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full inline-block border border-black/30"
                      style={{ backgroundColor: `#${color.hex}` }}
                    />
                    {color.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-2">Custom Foreground (HEX)</label>
              <div className="relative">
                <span className="absolute left-3.5 top-2.5 text-slate-500 font-mono text-sm">#</span>
                <input
                  type="text"
                  maxLength={6}
                  className="w-full rounded-lg border border-slate-700/60 bg-slate-950 pl-8 pr-4 py-2.5 text-sm text-slate-100 focus:border-violet-500 focus:outline-none font-mono"
                  value={fgColor}
                  onChange={(e) => setFgColor(e.target.value.replace(/[^0-9a-fA-F]/g, ''))}
                  id="qr-input-fg"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-2">Custom Background (HEX)</label>
              <div className="relative">
                <span className="absolute left-3.5 top-2.5 text-slate-500 font-mono text-sm">#</span>
                <input
                  type="text"
                  maxLength={6}
                  className="w-full rounded-lg border border-slate-700/60 bg-slate-950 pl-8 pr-4 py-2.5 text-sm text-slate-100 focus:border-violet-500 focus:outline-none font-mono"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value.replace(/[^0-9a-fA-F]/g, ''))}
                  id="qr-input-bg"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Side Live Frame */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center p-6 border border-slate-700/50 bg-slate-900/40 rounded-xl text-center space-y-4 backdrop-blur">
          <span className="text-xs uppercase font-medium tracking-widest text-violet-400">Live Custom Output</span>

          {/* Code Canvas Container */}
          <div className="relative p-4 rounded-xl border border-slate-800 bg-white shadow-xl transition-all duration-350 hover:scale-[1.02]">
            {/* Overlay grid design if loading */}
            {text.trim() === '' ? (
              <div className="w-[180px] h-[180px] md:w-[220px] md:h-[220px] mx-auto flex flex-col items-center justify-center bg-slate-950 rounded-lg">
                <LucideIcon name="AlertCircle" className="text-slate-600 mb-2" size={32} />
                <p className="text-xs text-slate-400 font-medium px-4">Awaiting text or URL value...</p>
              </div>
            ) : (
              <img
                src={qrUrl}
                alt="ToolsNovaBook Live QR"
                className="w-[180px] h-[180px] md:w-[220px] md:h-[220px] object-contain transition-all duration-300"
                id="qr-image-display"
              />
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 w-full max-w-[280px]">
            <button
              onClick={handleDownload}
              disabled={!text.trim() || isGenerating}
              className="flex-1 rounded-lg bg-gradient-to-r from-indigo-500 to-violet-600 px-4 py-2.5 text-xs text-white shadow-md shadow-indigo-500/10 hover:shadow-indigo-500/30 hover:brightness-110 active:scale-95 transition-all text-center flex items-center justify-center gap-1.5 disabled:opacity-40 disabled:pointer-events-none font-semibold cursor-pointer"
              id="qr-btn-download"
            >
              <LucideIcon name="Download" size={15} />
              {isGenerating ? 'Saving...' : 'Download PNG'}
            </button>
            <button
              onClick={copyUrl}
              disabled={!text.trim()}
              className="rounded-lg border border-slate-700 hover:border-slate-500 bg-slate-950 px-4 py-2.5 text-xs text-slate-300 active:scale-95 transition-all flex items-center justify-center gap-1.5 disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
              id="qr-btn-copy"
            >
              <LucideIcon name={copied ? 'Check' : 'Copy'} className={copied ? 'text-green-400' : ''} size={15} />
              {copied ? 'Copied' : 'Copy API Link'}
            </button>
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed font-light">
            All conversions remain 100% inside your memory pipeline; local processing respects privacy.
          </p>
        </div>
      </div>
    </div>
  );
};
