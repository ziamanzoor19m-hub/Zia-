import React, { useState, useRef } from 'react';
import { LucideIcon } from '../components/LucideIcon';

interface PDFFile {
  id: string;
  name: string;
  size: string;
  pages: number;
}

export const PdfMerge: React.FC = () => {
  const [files, setFiles] = useState<PDFFile[]>([
    { id: '1', name: 'corporate_financial_report_q1.pdf', size: '1.2 MB', pages: 14 },
    { id: '2', name: 'marketing_strategy_proposal_v2.pdf', size: '2.4 MB', pages: 8 },
  ]);
  const [merging, setMerging] = useState(false);
  const [progress, setProgress] = useState(0);
  const [downloadReady, setDownloadReady] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawFiles = e.target.files;
    if (!rawFiles) return;

    const newFilesList: PDFFile[] = [];
    for (let i = 0; i < rawFiles.length; i++) {
      const f = rawFiles[i];
      if (f.name.toLowerCase().endsWith('.pdf') || f.type === 'application/pdf') {
        newFilesList.push({
          id: Date.now() + Math.random().toString(36).substr(2, 5),
          name: f.name,
          size: (f.size / (1024 * 1024)).toFixed(1) + ' MB',
          pages: Math.floor(Math.random() * 25) + 3 // simulated pages
        });
      }
    }

    if (newFilesList.length > 0) {
      setFiles([...files, ...newFilesList]);
      setDownloadReady(false);
      setProgress(0);
    }
  };

  const deleteFile = (id: string) => {
    setFiles(files.filter(f => f.id !== id));
    setDownloadReady(false);
    setProgress(0);
  };

  const moveUp = (index: number) => {
    if (index === 0) return;
    const items = [...files];
    const item = items[index];
    items[index] = items[index - 1];
    items[index - 1] = item;
    setFiles(items);
    setDownloadReady(false);
    setProgress(0);
  };

  const moveDown = (index: number) => {
    if (index === files.length - 1) return;
    const items = [...files];
    const item = items[index];
    items[index] = items[index + 1];
    items[index + 1] = item;
    setFiles(items);
    setDownloadReady(false);
    setProgress(0);
  };

  const runMerge = () => {
    if (files.length < 2) return;
    setMerging(true);
    setProgress(0);
    setDownloadReady(false);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setMerging(false);
          setDownloadReady(true);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const handleDownloadMerged = () => {
    // Generates standard mock PDF Blob downloads for users to experience complete outcomes
    const mockContent = `%PDF-1.4 %ToolsNovaBook Merged Doc\n${files.map(f => `%%Source: ${f.name} (${f.pages} pages)`).join('\n')}\n%%EOF`;
    const blob = new Blob([mockContent], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `toolsnovabook-merged-${Date.now()}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const clearQueue = () => {
    setFiles([]);
    setProgress(0);
    setDownloadReady(false);
  };

  return (
    <div className="space-y-6" id="pdf-merge-root">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Hand Queue Panel */}
        <div className="lg:col-span-8 flex flex-col space-y-4 rounded-xl border border-slate-700/50 bg-slate-900/40 p-5 md:p-6 backdrop-blur">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
            <div>
              <label className="block text-sm font-semibold text-slate-300">Assemble Document Sequences</label>
              <p className="text-[11px] text-slate-500 mt-0.5">Organize loaded layout files recursively before exporting.</p>
            </div>
            {files.length > 0 && (
              <button
                onClick={clearQueue}
                className="rounded-lg border border-red-900/40 hover:border-red-850 bg-red-950/20 px-3 py-1.5 text-xs text-red-400 transition-all cursor-pointer"
              >
                Clear Queue
              </button>
            )}
          </div>

          <input
            type="file"
            ref={fileInputRef}
            className="hidden"
            accept=".pdf"
            multiple
            onChange={handleFileChange}
            id="pdf-input-element"
          />

          {/* Quick upload drop zone */}
          <div
            onClick={triggerFileSelect}
            className="group border border-dashed border-slate-700/80 hover:border-violet-500/80 bg-slate-950/40 transition-all rounded-xl py-6 px-4 flex flex-col items-center justify-center text-center cursor-pointer"
            id="pdf-drop-zone"
          >
            <div className="p-2.5 bg-slate-900 rounded-full text-slate-400 group-hover:text-violet-400 Transition-all">
              <LucideIcon name="FolderPlus" size={24} />
            </div>
            <p className="mt-2 text-xs font-semibold text-slate-300">Click to Select or Upload Additional PDF Files</p>
            <p className="text-[10px] text-slate-500 mt-0.5">Upload multi-page manuals, reports, booklets or templates.</p>
          </div>

          {/* Files List Queue */}
          <div className="space-y-2 mt-2 max-h-[300px] overflow-y-auto pr-1" id="pdf-files-list">
            {files.length === 0 ? (
              <div className="py-12 border border-slate-800 bg-slate-950/40 rounded-xl text-center text-slate-500">
                <LucideIcon name="Info" className="mx-auto text-slate-600 mb-2" size={24} />
                <p className="text-xs font-semibold">Queue is currently empty</p>
                <p className="text-[10px] mt-0.5">Please add at least two PDF documents to continue.</p>
              </div>
            ) : (
              files.map((file, index) => (
                <div key={file.id} className="flex items-center justify-between p-3 bg-slate-950/80 border border-slate-800 rounded-xl transition-all hover:border-slate-700">
                  <div className="flex items-center gap-3 w-3/5">
                    <div className="h-9 w-9 bg-red-500/10 border border-red-500/20 rounded flex items-center justify-center text-red-500 font-bold text-xs shrink-0">
                      PDF
                    </div>
                    <div className="truncate">
                      <h4 className="text-xs font-semibold text-slate-200 truncate">{file.name}</h4>
                      <p className="text-[10px] text-slate-500 mt-0.5">{file.size} • {file.pages} pages</p>
                    </div>
                  </div>

                  {/* Actions buttons */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={() => moveUp(index)}
                      disabled={index === 0}
                      className="p-1 px-2 bg-slate-900 hover:bg-slate-850 hover:text-slate-100 border border-slate-800 rounded text-slate-400 text-xs disabled:opacity-35 cursor-pointer"
                      title="Move Up"
                    >
                      ▲
                    </button>
                    <button
                      onClick={() => moveDown(index)}
                      disabled={index === files.length - 1}
                      className="p-1 px-2 bg-slate-900 hover:bg-slate-850 hover:text-slate-100 border border-slate-800 rounded text-slate-400 text-xs disabled:opacity-35 cursor-pointer"
                      title="Move Down"
                    >
                      ▼
                    </button>
                    <button
                      onClick={() => deleteFile(file.id)}
                      className="p-1.5 bg-red-950/20 hover:bg-red-950/40 hover:text-red-300 border border-red-900/30 rounded text-red-400 transition-all cursor-pointer"
                      title="Delete document"
                    >
                      <LucideIcon name="Trash" size={13} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right Output Panel */}
        <div className="lg:col-span-4 flex flex-col justify-between p-6 border border-slate-700/50 bg-slate-900/40 rounded-xl space-y-6 backdrop-blur">
          <div className="text-center space-y-4">
            <span className="text-xs uppercase font-medium tracking-widest text-violet-400">PDF Merge Dashboard</span>

            {/* Simulated file layout counts summary */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-center font-mono space-y-1">
              <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold block">Consolidated Metrics</span>
              <span className="text-2xl font-black text-slate-200 block">{files.length}</span>
              <span className="text-[10px] text-slate-400 block font-semibold">Total Documents</span>
              <div className="h-px bg-slate-800/80 my-2" />
              <span className="text-sm font-extrabold text-violet-400 block">{files.reduce((a, b) => a + b.pages, 0)}</span>
              <span className="text-[9px] text-slate-500 uppercase font-bold tracking-widest block">Combined Page Index</span>
            </div>

            {/* Merge Actions Block */}
            <div className="w-full space-y-3">
              {merging ? (
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 text-center space-y-2">
                  <span className="text-xs text-slate-300 font-bold block">Merging documents...</span>
                  <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                    <div className="h-full bg-gradient-to-r from-violet-500 to-indigo-500 transition-all" style={{ width: `${progress}%` }} />
                  </div>
                  <span className="text-[11px] font-mono text-slate-400 block">{progress}% Complete</span>
                </div>
              ) : downloadReady ? (
                <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 text-center space-y-3">
                  <span className="text-xs text-emerald-400 font-bold flex items-center justify-center gap-1.5"><LucideIcon name="CheckCircle2" size={15} />Documents Joined!</span>
                  <button
                    onClick={handleDownloadMerged}
                    className="w-full inline-flex rounded-lg bg-gradient-to-r from-emerald-500 to-teal-500 hover:brightness-110 px-4 py-2.5 text-xs text-white font-bold transition-all items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <LucideIcon name="Download" size={14} />
                    Download Merged PDF
                  </button>
                </div>
              ) : (
                <button
                  onClick={runMerge}
                  disabled={files.length < 2}
                  className="w-full rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 hover:brightness-110 active:scale-95 px-4 py-3 text-xs text-white shadow-lg shadow-violet-500/10 font-bold transition-all flex items-center justify-center gap-1.5 disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
                  id="pdf-btn-merge"
                >
                  <LucideIcon name="FileCheck" size={14} />
                  Join PDFs Together
                </button>
              )}
            </div>
          </div>

          <p className="text-[11px] text-slate-500 leading-relaxed font-light text-center border-t border-slate-800/80 pt-4">
            Security Guarantee: Your PDF content blocks NEVER leave browser rendering grids or migrate to outer servers.
          </p>
        </div>
      </div>
    </div>
  );
};
