import React, { useState, useRef, useEffect } from 'react';
import { LucideIcon } from '../components/LucideIcon';

export const ImageCompressor: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [compressedUrl, setCompressedUrl] = useState<string | null>(null);
  const [originalSize, setOriginalSize] = useState<number>(0);
  const [compressedSize, setCompressedSize] = useState<number>(0);
  const [quality, setQuality] = useState<number>(75);
  const [scale, setScale] = useState<number>(90);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [success, setSuccess] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (selectedFile) {
      compressImage();
    }
  }, [quality, scale]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setOriginalSize(file.size);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      setSuccess(false);
      setCompressedUrl(null);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      setSelectedFile(file);
      setOriginalSize(file.size);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      setSuccess(false);
      setCompressedUrl(null);
    }
  };

  const compressImage = () => {
    if (!selectedFile || !previewUrl) return;
    setIsProcessing(true);

    const img = new Image();
    img.src = previewUrl;
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (ctx) {
        // Calculate scaled dimensions
        const width = img.naturalWidth * (scale / 100);
        const height = img.naturalHeight * (scale / 100);
        canvas.width = width;
        canvas.height = height;

        // Draw scaled
        ctx.drawImage(img, 0, 0, width, height);

        // Convert and compress to jpeg
        const cDataUrl = canvas.toDataURL('image/jpeg', quality / 100);
        setCompressedUrl(cDataUrl);

        // Calculate size from Base64
        const stringLength = cDataUrl.length - 'data:image/jpeg;base64,'.length;
        const sizeInBytes = 4 * Math.ceil(stringLength / 3) * 0.562489633;
        setCompressedSize(sizeInBytes);
        setSuccess(true);
      }
      setIsProcessing(false);
    };
  };

  const clearInputs = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setCompressedUrl(null);
    setSuccess(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const savingsPercentage = () => {
    if (!originalSize || !compressedSize) return 0;
    const diff = originalSize - compressedSize;
    const pct = (diff / originalSize) * 100;
    return pct > 0 ? pct.toFixed(1) : '0';
  };

  return (
    <div className="space-y-6" id="image-compressor-root">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Hand Options Panel */}
        <div className="lg:col-span-7 flex flex-col space-y-4 rounded-xl border border-slate-700/50 bg-slate-900/40 p-5 md:p-6 backdrop-blur">
          <label className="block text-sm font-semibold text-slate-300">Set Compression Parameters</label>

          <input
            type="file"
            ref={fileInputRef}
            className="hidden"
            accept="image/*"
            onChange={handleFileChange}
            id="compressor-file-input"
          />

          {!selectedFile ? (
            <div
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className="group border border-dashed border-slate-700 hover:border-violet-500/80 bg-slate-950/60 transition-all rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer min-h-[220px]"
              id="compressor-drop-zone"
            >
              <div className="p-3 bg-slate-900 rounded-full text-slate-400 group-hover:text-violet-400 border border-slate-800 transition-colors">
                <LucideIcon name="Minimize2" size={32} />
              </div>
              <h4 className="mt-4 text-sm font-semibold text-slate-200">Drag & Drop Image File</h4>
              <p className="mt-1 text-xs text-slate-500 max-w-xs">
                Supports camera roll, screenshots, WebP/PNG/JPEG formats. Max size limit: 30MB.
              </p>
              <button className="mt-4 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 px-4 py-1.5 text-xs text-slate-300 font-medium transition-all pointer-events-none">
                Or Browse Device Assets
              </button>
            </div>
          ) : (
            <div className="relative border border-slate-800 bg-slate-950 rounded-xl p-4 flex flex-col items-center justify-center">
              <button
                onClick={clearInputs}
                className="absolute top-3 right-3 p-1.5 bg-slate-900 hover:bg-slate-850 text-slate-300 hover:text-slate-100 rounded-full border border-slate-800 transition-all cursor-pointer"
                title="Remove image"
              >
                <LucideIcon name="X" size={14} />
              </button>

              <div className="max-h-[180px] rounded overflow-hidden shadow duration-350 hover:scale-102 flex items-center justify-center mt-4">
                <img
                  src={previewUrl!}
                  alt="Original to compress"
                  className="max-h-[140px] object-contain"
                />
              </div>

              <div className="mt-4 text-center w-full border-t border-slate-800 pt-3">
                <p className="text-xs font-mono text-slate-400 truncate max-w-sm mx-auto">{selectedFile.name}</p>
                <p className="text-[10px] text-slate-500 mt-0.5">Original: <strong>{(originalSize / 1024).toFixed(1)} KB</strong> • {selectedFile.type}</p>
              </div>
            </div>
          )}

          {/* Silder Quality Factor */}
          <div className="space-y-2 pt-1">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-400">Compression Quality</span>
              <span className="text-violet-400 font-mono text-sm">{quality}% Rate</span>
            </div>
            <input
              type="range"
              min={10}
              max={100}
              value={quality}
              onChange={(e) => setQuality(parseInt(e.target.value))}
              className="w-full h-1.5 bg-slate-950 rounded appearance-none cursor-pointer accent-violet-500"
              disabled={!selectedFile}
            />
            <p className="text-[10px] text-slate-500 leading-relaxed">
              Lower percentages trigger smaller file weights but reduce tiny rendering fine details.
            </p>
          </div>

          {/* Slider Scale reduction */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-400">Scale Resolution</span>
              <span className="text-violet-400 font-mono text-sm">{scale}% Scale</span>
            </div>
            <input
              type="range"
              min={10}
              max={100}
              value={scale}
              onChange={(e) => setScale(parseInt(e.target.value))}
              className="w-full h-1.5 bg-slate-950 rounded appearance-none cursor-pointer accent-violet-500"
              disabled={!selectedFile}
            />
            <p className="text-[10px] text-slate-500 leading-relaxed font-light">
              Downscales target width/height dimensions. Great for saving massive loads on web assets.
            </p>
          </div>
        </div>

        {/* Right Output Sandbox metrics panel */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center p-6 border border-slate-700/50 bg-slate-900/40 rounded-xl text-center space-y-4 backdrop-blur">
          <span className="text-xs uppercase font-medium tracking-widest text-violet-400">Optimization Feedback</span>

          {success && compressedUrl ? (
            <div className="w-full space-y-4" id="compressor-results-zone">
              {compressedSize < originalSize ? (
                <div className="p-3 bg-emerald-500/10 text-emerald-400 border border-emerald-500/15 rounded-lg flex items-center justify-center gap-2 text-xs font-bold leading-none">
                  <LucideIcon name="ThumbsUp" size={15} />
                  Bandwidth Reduced by {savingsPercentage()}%!
                </div>
              ) : (
                <div className="p-3 bg-amber-500/10 text-amber-400 border border-amber-500/15 rounded-lg flex items-center justify-center gap-2 text-xs font-bold leading-normal">
                  <LucideIcon name="Info" size={15} />
                  Scale ratio is too high to reduce weight. Slide levels down!
                </div>
              )}

              <div className="grid grid-cols-2 gap-2 text-mono text-center">
                <div className="p-2 border border-slate-800 bg-slate-950 rounded-lg">
                  <span className="text-xs text-slate-500 block">Original</span>
                  <span className="text-sm font-bold text-slate-350">{(originalSize / 1024).toFixed(1)} KB</span>
                </div>
                <div className="p-2 border border-slate-800 bg-slate-950 rounded-lg">
                  <span className="text-xs text-slate-500 block">Saving Output</span>
                  <span className="text-sm font-bold text-violet-400">{(compressedSize / 1024).toFixed(1)} KB</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center">
                <img
                  src={compressedUrl}
                  alt="Compressed preview output"
                  className="max-h-[140px] object-contain rounded"
                />
              </div>

              <a
                href={compressedUrl}
                download={`toolsnovabook-compressed-${Date.now()}.jpg`}
                className="w-full inline-flex rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 hover:brightness-110 px-4 py-2.5 text-xs text-white shadow-xl shadow-violet-500/10 transition-all items-center justify-center gap-1.5 font-bold cursor-pointer"
              >
                <LucideIcon name="Download" size={14} />
                Save Compressed Asset
              </a>
            </div>
          ) : (
            <div className="py-12 text-center" id="compressor-await-zone">
              <div className="h-16 w-16 bg-slate-950/80 rounded-full border border-slate-800 flex items-center justify-center text-slate-600 mx-auto">
                <LucideIcon name="Minimize2" size={24} />
              </div>
              <h4 className="mt-4 text-sm font-semibold text-slate-400">Compressed File Preview</h4>
              <p className="mt-2 text-xs text-slate-500 max-w-[220px] leading-relaxed mx-auto">
                Analyze before & after weights, savings ratio levels, and export options dynamically.
              </p>
            </div>
          )}

          <p className="text-[11px] text-slate-500 leading-relaxed font-light">
            All algorithms are browser-contained. No frames upload weights to external cloud storage tiers.
          </p>
        </div>
      </div>
    </div>
  );
};
