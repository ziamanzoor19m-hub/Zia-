import React, { useState, useEffect } from 'react';
import { LucideIcon } from '../components/LucideIcon';

export const ColorPicker: React.FC = () => {
  const [hex, setHex] = useState('6C63FF');
  const [rgb, setRgb] = useState({ r: 108, g: 99, b: 255 });
  const [hsl, setHsl] = useState({ h: 243, s: 100, l: 69 });
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  // Synchronize from HEX
  const updateFromHex = (inputHex: string) => {
    let cleanHex = inputHex.replace(/[^0-9a-fA-F]/g, '');
    if (cleanHex.length > 6) cleanHex = cleanHex.slice(0, 6);
    setHex(cleanHex);

    if (cleanHex.length === 6) {
      const r = parseInt(cleanHex.slice(0, 2), 16);
      const g = parseInt(cleanHex.slice(2, 4), 16);
      const b = parseInt(cleanHex.slice(4, 6), 16);
      setRgb({ r, g, b });
      calculateHsl(r, g, b);
    }
  };

  // Synchronize from RGB
  const updateFromRgb = (updatedRgb: { r: number; g: number; b: number }) => {
    setRgb(updatedRgb);
    const toHex = (n: number) => {
      const hStr = n.toString(16);
      return hStr.length === 1 ? '0' + hStr : hStr;
    };
    const compiledHex = (toHex(updatedRgb.r) + toHex(updatedRgb.g) + toHex(updatedRgb.b)).toUpperCase();
    setHex(compiledHex);
    calculateHsl(updatedRgb.r, updatedRgb.g, updatedRgb.b);
  };

  const calculateHsl = (r: number, g: number, b: number) => {
    const rNorm = r / 255;
    const gNorm = g / 255;
    const bNorm = b / 255;

    const max = Math.max(rNorm, gNorm, bNorm);
    const min = Math.min(rNorm, gNorm, bNorm);
    let h = 0;
    let s = 0;
    const l = (max + min) / 2;

    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case rNorm: h = (gNorm - bNorm) / d + (gNorm < bNorm ? 6 : 0); break;
        case gNorm: h = (bNorm - rNorm) / d + 2; break;
        case bNorm: h = (rNorm - gNorm) / d + 4; break;
      }
      h /= 6;
    }

    setHsl({
      h: Math.round(h * 360),
      s: Math.round(s * 100),
      l: Math.round(l * 100)
    });
  };

  const copyHexToClipboard = (colorHex: string) => {
    navigator.clipboard.writeText(`#${colorHex}`);
    setCopiedHex(colorHex);
    setTimeout(() => setCopiedHex(null), 1800);
  };

  // Hardcoded harmonies lists calculated relative to active state
  const complementaryHex = () => {
    const compR = 255 - rgb.r;
    const compG = 255 - rgb.g;
    const compB = 255 - rgb.b;
    const toHex = (n: number) => {
      const hs = n.toString(16);
      return hs.length === 1 ? '0' + hs : hs;
    };
    return (toHex(compR) + toHex(compG) + toHex(compB)).toUpperCase();
  };

  const analogousColors = () => {
    const h1 = (hsl.h + 30) % 360;
    const h2 = (hsl.h + 330) % 360;
    return [
      `hsl(${h1}, ${hsl.s}%, ${hsl.l}%)`,
      `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`,
      `hsl(${h2}, ${hsl.s}%, ${hsl.l}%)`
    ];
  };

  const monochromaticColors = () => {
    const l1 = Math.max(hsl.l - 20, 10);
    const l2 = hsl.l;
    const l3 = Math.min(hsl.l + 20, 90);
    return [
      `hsl(${hsl.h}, ${hsl.s}%, ${l1}%)`,
      `hsl(${hsl.h}, ${hsl.s}%, ${l2}%)`,
      `hsl(${hsl.h}, ${hsl.s}%, ${l3}%)`
    ];
  };

  return (
    <div className="space-y-6" id="color-picker-root">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Swatch Color controllers left */}
        <div className="lg:col-span-7 flex flex-col space-y-4 rounded-xl border border-slate-700/50 bg-slate-900/40 p-5 md:p-6 backdrop-blur">
          <label className="block text-sm font-semibold text-slate-300">Synchronize Sliders & Values</label>

          {/* HTML5 swatch input row */}
          <div className="flex items-center gap-4 bg-slate-950 p-3 rounded-lg border border-slate-800">
            <input
              type="color"
              value={`#${hex}`}
              onChange={(e) => updateFromHex(e.target.value.substring(1))}
              className="w-14 h-14 rounded-md border-0 bg-transparent cursor-pointer shrink-0"
              id="color-swatch-picker"
            />
            <div className="flex-1">
              <span className="text-xs uppercase font-bold text-slate-400">HEX Code Format</span>
              <div className="relative mt-1">
                <span className="absolute left-3 top-2 text-slate-500 font-mono text-xs">#</span>
                <input
                  type="text"
                  value={hex}
                  onChange={(e) => updateFromHex(e.target.value)}
                  className="w-full rounded-md border border-slate-700 bg-slate-900 pl-7 pr-3 py-1.5 text-xs text-slate-100 font-mono focus:border-violet-500 focus:outline-none"
                  id="color-hex-textbox"
                />
              </div>
            </div>
          </div>

          {/* RGB Sliders stack */}
          <div className="space-y-3 bg-slate-950/60 p-4 rounded-xl border border-slate-800">
            <span className="text-xs font-semibold text-slate-400 block pb-1 border-b border-slate-800/85">RGB Channel Levels</span>
            
            <div className="space-y-1">
              <div className="flex justify-between text-[11px] font-mono font-semibold">
                <span className="text-red-400">R: Red Code</span>
                <span className="text-slate-305">{rgb.r}</span>
              </div>
              <input
                type="range"
                min={0}
                max={255}
                value={rgb.r}
                onChange={(e) => updateFromRgb({ ...rgb, r: parseInt(e.target.value) })}
                className="w-full h-1 bg-slate-900 rounded appearance-none cursor-pointer accent-red-500"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-[11px] font-mono font-semibold">
                <span className="text-green-400">G: Green Code</span>
                <span className="text-slate-305">{rgb.g}</span>
              </div>
              <input
                type="range"
                min={0}
                max={255}
                value={rgb.g}
                onChange={(e) => updateFromRgb({ ...rgb, g: parseInt(e.target.value) })}
                className="w-full h-1 bg-slate-900 rounded appearance-none cursor-pointer accent-green-500"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-[11px] font-mono font-semibold">
                <span className="text-blue-400">B: Blue Code</span>
                <span className="text-slate-305">{rgb.b}</span>
              </div>
              <input
                type="range"
                min={0}
                max={255}
                value={rgb.b}
                onChange={(e) => updateFromRgb({ ...rgb, b: parseInt(e.target.value) })}
                className="w-full h-1 bg-slate-900 rounded appearance-none cursor-pointer accent-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Live Presentation Harmonies grid right */}
        <div className="lg:col-span-5 flex flex-col justify-between p-6 border border-slate-700/50 bg-slate-900/40 rounded-xl space-y-6 backdrop-blur" id="color-preview-dashboard">
          <div className="space-y-4">
            <span className="text-xs uppercase font-medium tracking-widest text-violet-400 block text-center">Harmonies Sandbox</span>

            {/* Main swatch frame */}
            <div
              className="w-full h-24 rounded-xl border border-white/10 shadow-lg relative flex items-end justify-between p-3"
              style={{ backgroundColor: `#${hex}` }}
            >
              <button
                onClick={() => copyHexToClipboard(hex)}
                className="absolute top-3 right-3 p-1.5 bg-black/45 hover:bg-black/60 text-white rounded-md border border-white/10 select-none cursor-pointer text-xs flex items-center gap-1 font-mono transition-all"
              >
                <LucideIcon name={copiedHex === hex ? 'Check' : 'Copy'} size={12} />
                {copiedHex === hex ? 'Copied' : `#${hex}`}
              </button>
            </div>

            {/* Complementary item swatch */}
            <div className="flex items-center justify-between p-2.5 bg-slate-950 rounded-lg border border-slate-800">
              <div className="flex items-center gap-2">
                <div
                  className="w-6 h-6 rounded border border-white/10 shrink-0"
                  style={{ backgroundColor: `#${complementaryHex()}` }}
                />
                <div className="text-[11px]">
                  <span className="text-slate-400 font-bold block uppercase tracking-wide">Complementary</span>
                  <span className="text-slate-500 font-mono">#{complementaryHex()}</span>
                </div>
              </div>
              <button
                onClick={() => copyHexToClipboard(complementaryHex())}
                className="p-1 px-2 border border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700 bg-slate-900 rounded text-[10px] font-mono cursor-pointer"
              >
                {copiedHex === complementaryHex() ? '✓' : 'Copy'}
              </button>
            </div>

            {/* Analogous Swatches Line */}
            <div className="space-y-2">
              <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold block">Analogous Palettes</span>
              <div className="grid grid-cols-3 gap-1.5">
                {analogousColors().map((c, i) => (
                  <div
                    key={i}
                    className="h-10 rounded border border-white/10 relative transition-transform hover:scale-105"
                    style={{ backgroundColor: c }}
                    title={`Analogous Tone ${i + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* Monochromatic Swatches Line */}
            <div className="space-y-2">
              <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold block">Monochromatic Gradients</span>
              <div className="grid grid-cols-3 gap-1.5">
                {monochromaticColors().map((c, i) => (
                  <div
                    key={i}
                    className="h-10 rounded border border-white/10 relative transition-transform hover:scale-105"
                    style={{ backgroundColor: c }}
                    title={`Monochromatic Tone ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>

          <p className="text-[11px] text-slate-500 font-light text-center border-t border-slate-800/80 pt-3">
            Click color swatches directly to copy standard HEX format arrays immediately.
          </p>
        </div>
      </div>
    </div>
  );
};
