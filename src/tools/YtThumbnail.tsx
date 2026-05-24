import React, { useState } from 'react';
import { LucideIcon } from '../components/LucideIcon';

export const YtThumbnail: React.FC = () => {
  const [url, setUrl] = useState('https://www.youtube.com/watch?v=dQw4w9WgXcQ');
  const [videoId, setVideoId] = useState('dQw4w9WgXcQ');
  const [errorWord, setErrorWord] = useState('');
  const [isDownloading, setIsDownloading] = useState<string | null>(null);

  const extractVideoId = (inputUrl: string) => {
    setErrorWord('');
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = inputUrl.match(regExp);

    if (match && match[2].length === 11) {
      setVideoId(match[2]);
    } else if (inputUrl.trim().length === 11) {
      // Assumed video ID directly
      setVideoId(inputUrl.trim());
    } else {
      setErrorWord('Invalid YouTube URL format. Please paste a standard URL.');
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setUrl(value);
    extractVideoId(value);
  };

  // Predefined levels of quality
  const qualities = [
    {
      id: 'maxres',
      title: 'Ultimate High Resolution (HD)',
      resolution: '1280 x 720 px',
      url: `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`,
      fileName: 'maxresdefault.jpg'
    },
    {
      id: 'hq',
      title: 'High Quality (HQ Standard)',
      resolution: '480 x 360 px',
      url: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
      fileName: 'hqdefault.jpg'
    },
    {
      id: 'mq',
      title: 'Medium Quality (MQ Web)',
      resolution: '320 x 180 px',
      url: `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`,
      fileName: 'mqdefault.jpg'
    },
    {
      id: 'default',
      title: 'Pocket Default (LQ)',
      resolution: '120 x 90 px',
      url: `https://img.youtube.com/vi/${videoId}/default.jpg`,
      fileName: 'default.jpg'
    }
  ];

  // Canvas drawing download for cross-origin compliance
  const downloadThumbnail = async (imageUrl: string, fileName: string, id: string) => {
    setIsDownloading(id);
    try {
      const img = new Image();
      img.crossOrigin = 'anonymous'; // critical for CORS drawing permission
      img.src = imageUrl;
      
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
      });

      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth || img.width;
      canvas.height = img.naturalHeight || img.height;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(img, 0, 0);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.95);
        const link = document.createElement('a');
        link.href = dataUrl;
        link.download = `toolsnovabook-yt-${videoId}-${fileName}`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
    } catch {
      // Fallback open in new tab
      window.open(imageUrl, '_blank');
    } finally {
      setIsDownloading(null);
    }
  };

  return (
    <div className="space-y-6" id="yt-thumbnail-root">
      <div className="flex flex-col space-y-4 rounded-xl border border-slate-700/50 bg-slate-900/40 p-5 md:p-6 backdrop-blur">
        <label className="block text-sm font-semibold text-slate-300">Enter YouTube Video URL or Video ID</label>
        <div className="relative">
          <span className="absolute left-4 top-3 text-red-500">
            <LucideIcon name="Video" size={20} />
          </span>
          <input
            type="text"
            className="w-full rounded-lg border border-slate-700/60 bg-slate-950 pl-12 pr-4 py-3 text-sm text-slate-100 placeholder-slate-500 focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500 transition-all font-mono"
            placeholder="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
            value={url}
            onChange={handleInputChange}
            id="yt-url-input"
          />
        </div>
        {errorWord && <span className="text-xs text-rose-400 flex items-center gap-1.5"><LucideIcon name="AlertCircle" size={14} />{errorWord}</span>}
        <p className="text-xs text-slate-400">
          Tip: You can paste absolute video links, embed links, share links, or directly the 11-digit video ID.
        </p>
      </div>

      {videoId && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {qualities.map((q) => (
            <div key={q.id} className="group relative overflow-hidden rounded-xl border border-slate-700/40 bg-slate-950 p-4 flex flex-col justify-between transition-all hover:border-indigo-500/40" id={`yt-${q.id}-card`}>
              <div className="relative aspect-video w-full rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                <img
                  src={q.url}
                  alt={q.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  onError={(e) => {
                    // Falls back gracefully if YouTube doesn't support that thumbnail quality (e.g. standard format maxres default fails on medium videos)
                    (e.target as HTMLImageElement).src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
                  }}
                />
                <span className="absolute bottom-2 right-2 bg-slate-950/80 backdrop-blur rounded px-2 py-0.5 text-[10px] font-mono font-medium text-slate-300">
                  {q.resolution}
                </span>
              </div>

              <div className="mt-4">
                <h4 className="text-sm font-semibold text-slate-200">{q.title}</h4>
                <div className="mt-3 flex gap-2">
                  <button
                    onClick={() => downloadThumbnail(q.url, q.fileName, q.id)}
                    className="flex-1 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-2 text-xs text-white shadow-lg shadow-violet-500/10 hover:brightness-110 active:scale-95 transition-all text-center flex items-center justify-center gap-1.5 font-semibold cursor-pointer"
                  >
                    <LucideIcon name="Download" size={14} />
                    {isDownloading === q.id ? 'Loading asset...' : 'Download Image'}
                  </button>
                  <a
                    href={q.url}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg border border-slate-800 hover:border-slate-600 bg-slate-950 px-3.5 py-2 text-xs text-slate-400 transition-all flex items-center justify-center cursor-pointer"
                  >
                    <LucideIcon name="ExternalLink" size={14} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
