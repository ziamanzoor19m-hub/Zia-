import React, { useState, useEffect } from 'react';
import { LucideIcon } from '../components/LucideIcon';

export const PasswordGenerator: React.FC = () => {
  const [password, setPassword] = useState('');
  const [length, setLength] = useState(16);
  const [includeUpper, setIncludeUpper] = useState(true);
  const [includeLower, setIncludeLower] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [excludeSimilar, setExcludeSimilar] = useState(false);
  const [copied, setCopied] = useState(false);
  const [strength, setStrength] = useState({ label: 'Strong', color: 'text-green-400 bg-green-500/10 border-green-500/20', width: 'w-3/4 bg-green-500' });

  const lowercaseChars = 'abcdefghijklmnopqrstuvwxyz';
  const uppercaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const numberChars = '0123456789';
  const symbolChars = '!@#$%^&*()_+-=[]{}|;:,.<>?';
  const similarChars = /[l1I|o0O]/g;

  useEffect(() => {
    generatePassword();
  }, [length, includeUpper, includeLower, includeNumbers, includeSymbols, excludeSimilar]);

  const generatePassword = () => {
    let charset = '';
    if (includeLower) charset += lowercaseChars;
    if (includeUpper) charset += uppercaseChars;
    if (includeNumbers) charset += numberChars;
    if (includeSymbols) charset += symbolChars;

    if (charset === '') {
      setPassword('Select at least one variable option');
      setStrength({ label: 'None', color: 'text-slate-500 bg-slate-900', width: 'w-0 bg-slate-800' });
      return;
    }

    let generated = '';
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * charset.length);
      generated += charset[randomIndex];
    }

    if (excludeSimilar) {
      generated = generated.replace(similarChars, (m) => {
        // simple replacements
        const fallbacks = 'abcdefghkmnpqrstuvwxyz23456789';
        return fallbacks[Math.floor(Math.random() * fallbacks.length)];
      });
    }

    setPassword(generated);
    calculateStrength(generated);
  };

  const calculateStrength = (pass: string) => {
    let score = 0;
    if (pass.length >= 8) score += 1;
    if (pass.length >= 14) score += 2;
    if (pass.length >= 20) score += 1;
    if (/[A-Z]/.test(pass)) score += 1;
    if (/[a-z]/.test(pass)) score += 1;
    if (/[0-9]/.test(pass)) score += 1;
    if (/[^A-Za-z0-9]/.test(pass)) score += 2;

    if (score < 4) {
      setStrength({
        label: 'Weak Index (Unsafe)',
        color: 'text-red-400 bg-red-500/10 border-red-500/20',
        width: 'w-1/4 bg-red-500',
      });
    } else if (score < 6) {
      setStrength({
        label: 'Medium Security',
        color: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
        width: 'w-2/4 bg-amber-500',
      });
    } else if (score < 8) {
      setStrength({
        label: 'Strong (Highly Stable)',
        color: 'text-green-400 bg-green-500/10 border-green-500/20',
        width: 'w-3/4 bg-green-500',
      });
    } else {
      setStrength({
        label: 'Unbreakable Deep Entropy',
        color: 'text-teal-400 bg-teal-500/10 border-teal-500/20',
        width: 'w-full bg-teal-500',
      });
    }
  };

  const copyToClipboard = () => {
    if (password === 'Select at least one variable option') return;
    navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6" id="password-generator-root">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Advanced Controls Left Side */}
        <div className="lg:col-span-7 flex flex-col space-y-4 rounded-xl border border-slate-700/50 bg-slate-900/40 p-5 md:p-6 backdrop-blur">
          <label className="block text-sm font-semibold text-slate-300">Target Configuration Options</label>

          {/* Slider for Length */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-400">Total Key Length</span>
              <span className="text-violet-400 font-mono text-sm">{length} characters</span>
            </div>
            <input
              type="range"
              min={6}
              max={64}
              value={length}
              onChange={(e) => setLength(parseInt(e.target.value))}
              className="w-full h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-violet-500"
              id="password-slider-length"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
            <label className="flex items-center gap-3 rounded-lg border border-slate-800 bg-slate-950/40 p-3 select-none cursor-pointer hover:border-slate-700 transition-all">
              <input
                type="checkbox"
                checked={includeUpper}
                onChange={() => setIncludeUpper(!includeUpper)}
                className="rounded border-slate-700 text-violet-600 focus:ring-violet-500 focus:ring-offset-slate-900 bg-slate-950 h-4.5 w-4.5"
                id="checkbox-upper"
              />
              <div className="flex flex-col">
                <span className="text-xs font-bold text-slate-200">Uppercase Letters</span>
                <span className="text-[10px] text-slate-500">Includes values like A, B, C...</span>
              </div>
            </label>

            <label className="flex items-center gap-3 rounded-lg border border-slate-800 bg-slate-950/40 p-3 select-none cursor-pointer hover:border-slate-700 transition-all">
              <input
                type="checkbox"
                checked={includeLower}
                onChange={() => setIncludeLower(!includeLower)}
                className="rounded border-slate-700 text-violet-600 focus:ring-violet-500 focus:ring-offset-slate-900 bg-slate-950 h-4.5 w-4.5"
                id="checkbox-lower"
              />
              <div className="flex flex-col">
                <span className="text-xs font-bold text-slate-200">Lowercase Letters</span>
                <span className="text-[10px] text-slate-500">Includes values like a, b, c...</span>
              </div>
            </label>

            <label className="flex items-center gap-3 rounded-lg border border-slate-800 bg-slate-950/40 p-3 select-none cursor-pointer hover:border-slate-700 transition-all">
              <input
                type="checkbox"
                checked={includeNumbers}
                onChange={() => setIncludeNumbers(!includeNumbers)}
                className="rounded border-slate-700 text-violet-600 focus:ring-violet-500 focus:ring-offset-slate-900 bg-slate-950 h-4.5 w-4.5"
                id="checkbox-numbers"
              />
              <div className="flex flex-col">
                <span className="text-xs font-bold text-slate-200">Numerical Values</span>
                <span className="text-[10px] text-slate-500">Includes indicators 0, 1, 2...</span>
              </div>
            </label>

            <label className="flex items-center gap-3 rounded-lg border border-slate-800 bg-slate-950/40 p-3 select-none cursor-pointer hover:border-slate-700 transition-all">
              <input
                type="checkbox"
                checked={includeSymbols}
                onChange={() => setIncludeSymbols(!includeSymbols)}
                className="rounded border-slate-700 text-violet-600 focus:ring-violet-500 focus:ring-offset-slate-900 bg-slate-950 h-4.5 w-4.5"
                id="checkbox-symbols"
              />
              <div className="flex flex-col">
                <span className="text-xs font-bold text-slate-200">Complex Symbols</span>
                <span className="text-[10px] text-slate-500">Symbols like !, @, #, $...</span>
              </div>
            </label>
          </div>

          <label className="flex items-center gap-3 rounded-lg border border-slate-800 bg-slate-950/60 p-3.5 select-none cursor-pointer hover:border-slate-700 transition-all mt-1">
            <input
              type="checkbox"
              checked={excludeSimilar}
              onChange={() => setExcludeSimilar(!excludeSimilar)}
              className="rounded border-slate-700 text-violet-600 focus:ring-violet-500 focus:ring-offset-slate-900 bg-slate-950 h-4.5 w-4.5"
              id="checkbox-similar"
            />
            <div className="flex flex-col">
              <span className="text-xs font-bold text-slate-200">Avoid Similar Characters</span>
              <span className="text-[10px] text-slate-500">Prevents confusion among glyphs like (1, l, I) and (0, o, O).</span>
            </div>
          </label>
        </div>

        {/* Live Presentation Right Side */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center p-6 border border-slate-700/50 bg-slate-900/40 rounded-xl text-center space-y-5 backdrop-blur">
          <span className="text-xs uppercase font-medium tracking-widest text-violet-400">Cryptographical Output</span>

          <div className="w-full relative">
            <input
              type="text"
              readOnly
              className="w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-4.5 pr-12 text-sm text-center font-mono font-bold text-slate-100 select-all tracking-wide shadow-inner focus:outline-none"
              value={password}
              id="password-output-box"
            />
            <button
              onClick={copyToClipboard}
              className="absolute right-3 top-3.5 p-2 bg-slate-900 rounded-lg hover:bg-slate-850 hover:text-slate-100 text-slate-400 transition-all border border-slate-800 cursor-pointer"
              title="Copy credentials"
            >
              <LucideIcon name={copied ? 'Check' : 'Copy'} className={copied ? 'text-green-400 animate-bounce' : ''} size={15} />
            </button>
          </div>

          {/* Strength Grid */}
          <div className="w-full space-y-2 mt-1">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400 font-semibold">Entropy Shield Score</span>
              <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${strength.color}`}>
                {strength.label}
              </span>
            </div>

            {/* visual fill bar */}
            <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden border border-slate-800">
              <div className={`h-full rounded-full transition-all duration-350 ${strength.width}`} />
            </div>
          </div>

          <div className="w-full pt-1.5">
            <button
              onClick={generatePassword}
              className="w-full rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 hover:brightness-110 active:scale-95 px-4 py-3 text-xs text-white font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-lg shadow-violet-500/10"
              id="password-btn-regenerate"
            >
              <LucideIcon name="RefreshCw" size={14} />
              Re-Generate Credentials
            </button>
          </div>

          <p className="text-[11px] text-slate-500 leading-relaxed font-light">
            Calculated offline using high browser index values. Never communicated over any external networks.
          </p>
        </div>
      </div>
    </div>
  );
};
