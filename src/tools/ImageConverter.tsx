import React, { useState, useRef } from 'react';
import { LucideIcon } from '../components/LucideIcon';

export const ImageConverter: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [targetMime, setTargetMime] = useState<string>('image/webp');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [success, setSuccess] = useState<boolean>(false);
  const [convertedUrl, setConvertedUrl] = useState<string | null>(null);
  const [convertedSize, setConvertedSize] = useState<string>('');

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      // Clear legacy
      setSuccess(false);
      setConvertedUrl(null);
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
      setPreviewUrl(URL.createObjectURL(file));
      setSuccess(false);
      setConvertedUrl(null);
    }
  };

  const runConversion = () => {
    if (!selectedFile || !previewUrl) return;
    setIsProcessing(true);

    const img = new Image();
    img.src = previewUrl;
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        // Draw image keeping bounds
        ctx.drawImage(img, 0, 0);

        // Convert mime
        const resultDataUrl = canvas.toDataURL(targetMime, 0.95);
        setConvertedUrl(resultDataUrl);

        // Estimate size from Base64 string length
        const stringLength = resultDataUrl.length - 'data:image/webp;base64,'.length;
        const sizeInBytes = 4 * Math.ceil(stringLength / 3) * 0.562489633; // rough estimation factor
        const formattedSize = (sizeInBytes / 1024).toFixed(1) + ' KB';

        setConvertedSize(formattedSize);
        setSuccess(true);
      }
      setIsProcessing(false);
    };
  };

  const clearSelection = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setConvertedUrl(null);
    setSuccess(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-6" id="image-converter-root">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Control Panel */}
        <div className="lg:col-span-7 flex flex-col space-y-4 rounded-xl border border-slate-700/50 bg-slate-900/40 p-5 md:p-6 backdrop-blur">
          <label className="block text-sm font-semibold text-slate-300">Convert Your Image Format Securely</label>
          
          <input
            type="file"
            ref={fileInputRef}
            className="hidden"
            accept="image/*"
            onChange={handleFileChange}
            id="converter-file-input"
          />

          {!selectedFile ? (
            <div
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className="group border border-dashed border-slate-700 hover:border-violet-500/80 bg-slate-950/60 transition-all rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer min-h-[220px]"
              id="converter-drop-zone"
            >
              <div className="p-3 bg-slate-900/80 rounded-full text-slate-400 group-hover:text-violet-400 border border-slate-800 transition-colors">
                <LucideIcon name="Image" size={32} />
              </div>
              <h4 className="mt-4 text-sm font-semibold text-slate-200">Drag & Drop Image File</h4>
              <p className="mt-1 text-xs text-slate-500 max-w-xs">
                Supports PNG, JPEG, WebP, SVG, GIF, BMP, HEIC models. Maximum storage size: 25MB.
              </p>
              <button className="mt-4 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 px-4 py-1.5 text-xs text-slate-300 font-medium transition-all pointer-events-none">
                Or Browse from Device
              </button>
            </div>
          ) : (
            <div className="relative border border-slate-800 bg-slate-950 rounded-xl p-4 flex flex-col items-center justify-center" id="converter-preview-zone">
              <button
                onClick={clearSelection}
                className="absolute top-3 right-3 p-1.5 bg-slate-905 hover:bg-slate-800 text-slate-400 hover:text-slate-200 rounded-full border border-slate-800 transition-all cursor-pointer"
                title="Remove image"
              >
                <LucideIcon name="X" size={14} />
              </button>

              <div className="max-h-[200px] rounded overflow-hidden shadow-inner flex items-center justify-center mt-4">
                <img
                  src={previewUrl!}
                  alt="Conversion Preview source"
                  className="max-h-[160px] object-contain"
                />
              </div>

              <div className="mt-4 text-center w-full border-t border-slate-800 pt-3">
                <p className="text-xs font-mono text-slate-400 truncate max-w-sm mx-auto">{selectedFile.name}</p>
                <p className="text-[10px] text-slate-500 mt-0.5">{(selectedFile.size / (1024 * 1024)).toFixed(2)} MB • {selectedFile.type}</p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-2">Target Format Extension</label>
              <select
                className="w-full rounded-lg border border-slate-700/60 bg-slate-950 px-4 py-2.5 text-sm text-slate-100 focus:border-violet-500 focus:outline-none"
                value={targetMime}
                onChange={(e) => setTargetMime(e.target.value)}
                id="converter-select-target"
              >
                <option value="image/webp">WebP (Optimized Next-Gen)</option>
                <option value="image/png">PNG (Lossless Transparency)</option>
                <option value="image/jpeg">JPEG (High Quality Print)</option>
              </select>
            </div>

            <div className="flex flex-col justify-end">
              <button
                onClick={runConversion}
                disabled={!selectedFile || isProcessing}
                className="w-full rounded-lg bg-gradient-to-r from-emerald-500 to-teal-500 hover:brightness-110 px-4 py-2.5 text-sm text-white shadow-lg shadow-emerald-500/10 font-bold transition-all flex items-center justify-center gap-2 disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
                id="converter-btn-execute"
              >
                <LucideIcon name="RefreshCw" size={16} className={isProcessing ? 'animate-spin' : ''} />
                {isProcessing ? 'Processing canvas...' : 'Convert Image Now'}
              </button>
            </div>
          </div>
        </div>

        {/* Right Preview Panel */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center p-6 border border-slate-700/50 bg-slate-900/40 rounded-xl text-center space-y-4 backdrop-blur">
          <span className="text-xs uppercase font-medium tracking-widest text-emerald-400">Conversion Sandbox</span>

          {success && convertedUrl ? (
            <div className="w-full space-y-4" id="converter-success-zone">
              <div className="p-3 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-lg flex items-center justify-center gap-2 text-xs font-semibold">
                <LucideIcon name="CheckCircle2" size={16} />
                Converted successfully! Ready for save.
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-col items-center justify-center">
                <img
                  src={convertedUrl}
                  alt="Converted Output preview"
                  className="max-h-[160px] object-contain rounded"
                />
                <div className="mt-3 text-xs text-slate-400 font-mono">
                  <span>Approx weight: <strong>{convertedSize}</strong></span>
                </div>
              </div>

              <a
                href={convertedUrl}
                download={`toolsnovabook-converted-${Date.now()}.${targetMime.split('/')[1]}`}
                className="w-full inline-flex rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-2.5 text-xs text-white shadow-xl hover:brightness-110 shadow-violet-500/10 transition-all items-center justify-center gap-1.5 font-bold cursor-pointer"
                id="converter-download-link"
              >
                <LucideIcon name="Download" size={14} />
                Save Converted Image
              </a>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-10" id="converter-await-zone">
              <div className="h-16 w-16 rounded-full bg-slate-950/80 hover:bg-slate-950 border border-slate-800 flex items-center justify-center text-slate-600">
                <LucideIcon name="RefreshCcw" size={24} />
              </div>
              <h4 className="mt-4 text-sm font-semibold text-slate-400">Converted File Preview</h4>
              <p className="mt-2 text-xs text-slate-500 max-w-[220px] leading-relaxed">
                Provide or drag an image and choose click "Convert" to analyze outputs.
              </p>
            </div>
          )}
          <p className="text-[11px] text-slate-500 leading-relaxed font-light">
            This converter is offline-authoritative. No elements migrate outside your sandbox system.
          </p>
        </div>
      </div>
    </div>
  );
};
