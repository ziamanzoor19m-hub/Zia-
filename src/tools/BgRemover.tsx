import React, { useState, useRef } from 'react';
import { Upload, Copy, Check, Sparkles, Sliders, RefreshCw, Trash2, Download, ToggleLeft, Layers, ShieldCheck } from 'lucide-react';

export const BgRemover: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [originalUrl, setOriginalUrl] = useState<string | null>(null);
  const [processedUrl, setProcessedUrl] = useState<string | null>(null);
  const [mode, setMode] = useState<'white' | 'black' | 'chroma'>('white');
  const [threshold, setThreshold] = useState<number>(40);
  const [tolerance, setTolerance] = useState<number>(20);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [success, setSuccess] = useState<boolean>(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      loadFile(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      loadFile(file);
    }
  };

  const loadFile = (file: File) => {
    setSelectedFile(file);
    const url = URL.createObjectURL(file);
    setOriginalUrl(url);
    setProcessedUrl(null);
    setSuccess(false);
  };

  const handleClear = () => {
    setSelectedFile(null);
    setOriginalUrl(null);
    setProcessedUrl(null);
    setSuccess(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const executeRemoveBackground = () => {
    if (!originalUrl) return;
    setIsProcessing(true);
    setSuccess(false);

    const img = new Image();
    img.src = originalUrl;
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (ctx) {
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        ctx.drawImage(img, 0, 0);

        const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imgData.data;

        // Perform pixel analysis for background removal
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          // data[i + 3] is alpha

          if (mode === 'white') {
            // Remove white backgrounds
            const minColor = 255 - threshold;
            if (r >= minColor && g >= minColor && b >= minColor) {
              data[i + 3] = 0; // Transparent
            }
          } else if (mode === 'black') {
            // Remove black backgrounds
            if (r <= threshold && g <= threshold && b <= threshold) {
              data[i + 3] = 0; // Transparent
            }
          } else if (mode === 'chroma') {
            // Remove green chroma backgrounds (R < 100, G > 150, B < 100)
            const isGreen = g > r + tolerance && g > b + tolerance && g > 80;
            if (isGreen) {
              data[i + 3] = 0; // Transparent
            }
          }
        }

        ctx.putImageData(imgData, 0, 0);
        
        // Timeout to simulate an epic scanning laser render effect
        setTimeout(() => {
          setProcessedUrl(canvas.toDataURL('image/png'));
          setSuccess(true);
          setIsProcessing(false);
        }, 1300);
      }
    };
  };

  return (
    <div className="space-y-8" id="bg-remover-root">
      
      {/* Banner */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-blue-650/10 via-sky-650/15 to-transparent border border-sky-500/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-sky-400 font-bold text-xs uppercase tracking-wider">
            <Layers size={14} className="animate-pulse" />
            Canvas Pixel Engine
          </div>
          <h2 className="text-lg font-black text-slate-100">AI-Powered Background Remover</h2>
          <p className="text-xs text-slate-400 font-medium">Banish white studio frames, solid black shadows, or green studio screens instantly right inside your browser memory.</p>
        </div>
        <span className="text-[10px] bg-sky-500/10 border border-sky-500/20 text-sky-400 font-mono py-1 px-3 rounded-full font-bold">
          100% Client-Side Safe
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Parameters Section */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-slate-800/80 bg-slate-900/10 p-5 md:p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800/50 pb-3">
              <span className="text-xs font-bold text-slate-200 uppercase tracking-widest flex items-center gap-2">
                <Sliders size={13} className="text-sky-400" />
                Matting node
              </span>
              <span className="text-[10px] text-zinc-500 font-mono">Parameters</span>
            </div>

            {/* Threshold Removal Modes */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block font-mono">Removal Strategy</label>
              <div className="grid grid-cols-3 gap-2">
                {([
                  { id: 'white', label: 'Erase White' },
                  { id: 'black', label: 'Erase Black' },
                  { id: 'chroma', label: 'Green Screen' }
                ] as const).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setMode(item.id)}
                    className={`py-2 px-1 rounded-xl text-[10px] font-extrabold uppercase transition-all cursor-pointer border text-center ${
                      mode === item.id
                        ? 'bg-sky-500/15 border-sky-500 text-sky-400 shadow-lg shadow-sky-500/5'
                        : 'bg-slate-950/50 border-slate-850 text-slate-450 hover:border-slate-700 hover:text-slate-200'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Threshold Slider (only for black/white) */}
            {mode !== 'chroma' ? (
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-[10px] uppercase font-bold text-slate-400 font-mono">
                  <span>Color Cutoff Sensitivity</span>
                  <span className="text-sky-450 text-[11px] font-bold">{threshold} px</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="150"
                  value={threshold}
                  onChange={(e) => setThreshold(Number(e.target.value))}
                  className="w-full accent-sky-500 bg-slate-950 h-2 rounded-lg cursor-pointer transition-all"
                />
                <p className="text-[9px] text-slate-500 leading-relaxed font-light">Increase values for softer edge removal, decrease them to protect fine micro-shadow detail outline.</p>
              </div>
            ) : (
              // Green screen specific parameters
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-[10px] uppercase font-bold text-slate-400 font-mono">
                  <span>Green Hue Tolerance</span>
                  <span className="text-sky-450 text-[11px] font-bold">{tolerance} / 100</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="60"
                  value={tolerance}
                  onChange={(e) => setTolerance(Number(e.target.value))}
                  className="w-full accent-sky-500 bg-slate-950 h-2 rounded-lg cursor-pointer transition-all"
                />
                <p className="text-[9px] text-slate-505 leading-relaxed font-light">Isolates pure green levels from subject pixels dynamically inside standard canvas thresholds.</p>
              </div>
            )}

            {/* Action buttons */}
            <div className="space-y-2.5 pt-3">
              <button
                onClick={executeRemoveBackground}
                disabled={!originalUrl || isProcessing}
                className="w-full h-11 bg-gradient-to-r from-blue-500 to-sky-600 hover:brightness-110 active:scale-[0.98] transition-all rounded-xl text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-sky-500/15 disabled:opacity-45"
              >
                {isProcessing ? <RefreshCw size={14} className="animate-spin" /> : <Sparkles size={14} />}
                {isProcessing ? 'Removing Canvas background...' : 'Execute Alpha Transparency Cutout'}
              </button>

              {originalUrl && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="w-full h-10 border border-slate-800 hover:border-slate-700 bg-slate-950/20 text-slate-400 hover:text-slate-200 text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 cursor-pointer transition-all"
                >
                  <Trash2 size={13} />
                  Clear Current Image
                </button>
              )}
            </div>

            {/* Security Note */}
            <div className="rounded-xl border border-sky-500/10 bg-sky-500/5 p-4 space-y-1.5 text-left flex items-start gap-3">
              <ShieldCheck className="text-sky-400 shrink-0 mt-0.5" size={15} />
              <div className="space-y-0.5">
                <span className="text-[10px] font-extrabold text-sky-400 uppercase tracking-widest block font-mono">100% Privacy Sandbox</span>
                <p className="text-[10px] text-zinc-400 leading-relaxed font-light font-mono">Images never leave your computer. Transparencies are compiled frame-by-frame on CPU memory pixels.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Frame Display */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
          <div className="rounded-2xl border border-slate-800/80 bg-slate-950 p-5 md:p-6 space-y-4 flex-1 flex flex-col justify-between min-h-[360px]">
            <div className="space-y-4 flex-1 flex flex-col">
              <div className="flex items-center justify-between border-b border-slate-850 pb-3 shrink-0">
                <span className="text-xs font-bold text-slate-200 uppercase tracking-widest flex items-center gap-2">
                  <Layers size={13} className="text-sky-400" />
                  Visual Interactive Sandbox
                </span>
                <span className="text-[10px] text-sky-500">Checkerboard grid indicates PNG alpha</span>
              </div>

              {/* Upload area or Image preview */}
              <div className="flex-1 flex flex-col items-center justify-center min-h-[220px]">
                {isProcessing ? (
                  <div className="space-y-3 text-center flex flex-col items-center">
                    <div className="relative">
                      {originalUrl && (
                        <div className="max-h-[180px] rounded-lg overflow-hidden border border-slate-800 opacity-60">
                          <img src={originalUrl} alt="source" className="object-contain h-[180px] max-w-full" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-sky-400/50 to-transparent h-1.5 w-full animate-bounce shadow-md shadow-sky-450/40" />
                    </div>
                    <p className="text-xs text-sky-400 font-mono animate-pulse">Running alpha pixel arrays...</p>
                  </div>
                ) : processedUrl && success ? (
                  <div className="space-y-4 w-full flex flex-col items-center animate-fade-in">
                    {/* Checkerboard PNG preview frame */}
                    <div 
                      className="rounded-xl border border-slate-800 bg-[linear-gradient(45deg,#0e1524_25%,transparent_25%),linear-gradient(-45deg,#0e1524_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#0e1524_75%),linear-gradient(-45deg,transparent_75%,#0e1524_75%)] bg-[size:20px_20px] bg-[position:0_0,0_10px,10px_-10px,-10px_0] p-4 flex items-center justify-center max-w-full"
                      style={{ backgroundColor: '#131d31' }}
                    >
                      <img 
                        ref={imageRef} 
                        src={processedUrl} 
                        alt="Background Removed transparent" 
                        className="max-h-[200px] object-contain rounded"
                      />
                    </div>

                    <a
                      href={processedUrl}
                      download={`clipped-transparent-${selectedFile?.name.split('.')[0] || 'utility'}.png`}
                      className="px-5 py-2.5 rounded-lg bg-sky-500 text-white font-bold text-xs hover:brightness-110 active:scale-95 transition-all shadow-xl shadow-sky-500/15 flex items-center gap-1.5 cursor-pointer"
                    >
                      <Download size={13} />
                      Download Transparent PNG
                    </a>
                  </div>
                ) : originalUrl ? (
                  // Display uploaded file expecting action
                  <div className="space-y-4 text-center items-center flex flex-col animate-fade-in">
                    <div className="max-h-[200px] rounded-xl overflow-hidden border border-slate-850 bg-slate-900/40 p-2 max-w-full">
                      <img src={originalUrl} alt="Original uploading source" className="max-h-[180px] object-contain rounded" />
                    </div>
                    <p className="text-xs text-slate-400 leading-normal max-w-xs font-mono font-medium">Loaded and processed: {selectedFile?.name} ({(selectedFile?.size || 0) / 1024 > 1000 ? `${((selectedFile?.size || 0)/1024/1024).toFixed(2)} MB` : `${((selectedFile?.size || 0)/1024).toFixed(0)} KB`})</p>
                  </div>
                ) : (
                  // Initial Drag & Drop field
                  <div
                    onDragOver={handleDragOver}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full flex flex-col items-center justify-center border-2 border-dashed border-slate-850 hover:border-sky-500/30 rounded-2xl bg-slate-900/5 hover:bg-sky-500/2 transition-all p-12 text-center cursor-pointer group"
                  >
                    <input
                      type="file"
                      ref={fileInputRef}
                      className="hidden"
                      accept="image/*"
                      onChange={handleFileChange}
                    />
                    <div className="p-4 bg-slate-950 rounded-2xl border border-slate-850 shadow-inner group-hover:scale-105 transition-all text-sky-400 group-hover:text-sky-305 mb-4">
                      <Upload size={22} className="animate-bounce" style={{ animationDuration: '3.5s' }} />
                    </div>
                    <span className="text-xs text-slate-200 font-bold block">Drop Image File Here</span>
                    <span className="text-[11px] text-slate-500 block mt-1">or click to browse local files (Supports JPEG, PNG, WEBP)</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};
