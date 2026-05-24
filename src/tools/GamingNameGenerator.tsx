import React, { useState } from 'react';
import { LucideIcon } from '../components/LucideIcon';

interface GeneratorOptions {
  theme: 'cyberpunk' | 'medieval' | 'tactical' | 'anime' | 'minimalist';
  decorations: boolean;
  leetspeak: boolean;
  casing: 'uppercase' | 'lowercase' | 'classic' | 'mixed';
  lengthLimit: 'all' | 'short' | 'long';
}

const themeWords = {
  cyberpunk: {
    prefixes: ['Neon', 'Hex', 'Cyber', 'Null', 'Quantum', 'Glitch', 'Kilo', 'Zero', 'Byte', 'Sync', 'Grid', 'Static', 'Ghost'],
    suffixes: ['Viper', 'Phreak', 'Wire', 'Daemon', 'Matrix', 'Circuit', 'Cipher', 'Flux', 'Protocol', 'Vector', 'Pixel', 'Pulse', 'Node'],
  },
  medieval: {
    prefixes: ['Sir', 'Aldor', 'Thorgar', 'Elysian', 'Grim', 'Iron', 'Elder', 'Rune', 'Frost', 'Shadow', 'Dragon', 'Valor', 'Aether'],
    suffixes: ['Shield', 'Blade', 'Bane', 'Slayer', 'Thorne', 'Heart', 'Fang', 'Pyre', 'Gale', 'Forge', 'Keeper', 'Wrath', 'Valor'],
  },
  tactical: {
    prefixes: ['Alpha', 'Bravo', 'Delta', 'Apex', 'Spectre', 'Ranger', 'Striker', 'Ghost', 'Vanguard', 'Task', 'Zero', 'Shadow', 'Vector'],
    suffixes: ['Force', 'Squad', 'Sentry', 'Recon', 'Breacher', 'Agent', 'Sniper', 'Tactics', 'Patrol', 'Unit', 'Scythe', 'Reaper', 'Rogue'],
  },
  anime: {
    prefixes: ['Kuro', 'Shiro', 'Chibi', 'Sora', 'Yuki', 'Kage', 'Ryu', 'Senpai', 'Akuma', 'Tenshi', 'Goku', 'Sasuke', 'Shinobi', 'Manga'],
    suffixes: ['Kun', 'Chan', 'Sama', 'Kami', 'Zod', 'San', 'Gami', 'Tsuki', 'Hime', 'Neko', 'Fuji', 'Kira', 'Luffy', 'Zoro'],
  },
  minimalist: {
    prefixes: ['Aero', 'Nova', 'Lumi', 'Nox', 'Lux', 'Sol', 'Zen', 'Koda', 'Ivy', 'Vibe', 'Apex', 'Hype', 'Mono', 'Echo'],
    suffixes: ['Wav', 'Ink', 'X', 'Z', 'Dot', 'Dash', 'Pxl', 'Air', 'Flow', 'Key', 'Box', 'Run', 'Net', 'Hub'],
  }
};

const decorationsList = [
  { prefix: 'xX_', suffix: '_Xx' },
  { prefix: '〆_', suffix: '_〆' },
  { prefix: '⚡', suffix: '⚡' },
  { prefix: '『', suffix: '』' },
  { prefix: '★_', suffix: '_★' },
  { prefix: '々', suffix: '々' },
  { prefix: '[', suffix: ']' },
];

export const GamingNameGenerator: React.FC = () => {
  const [customSeed, setCustomSeed] = useState<string>('');
  const [options, setOptions] = useState<GeneratorOptions>({
    theme: 'cyberpunk',
    decorations: true,
    leetspeak: false,
    casing: 'classic',
    lengthLimit: 'all',
  });

  const [names, setNames] = useState<string[]>([
    '⚡CyberViper⚡',
    'xX_NeonDaemon_Xx',
    '〆_GlitchFlux_〆',
    'sir_elderheart',
    '『NullMatrix』',
    'ZeroCircuit'
  ]);

  const [copied, setCopied] = useState<string | null>(null);

  const applyLeetspeak = (str: string) => {
    return str
      .replace(/[aA]/g, '4')
      .replace(/[eE]/g, '3')
      .replace(/[oO]/g, '0')
      .replace(/[iI]/g, '1')
      .replace(/[sS]/g, '5')
      .replace(/[tT]/g, '7');
  };

  const applyCasing = (str: string, style: 'uppercase' | 'lowercase' | 'classic' | 'mixed') => {
    switch (style) {
      case 'uppercase':
        return str.toUpperCase();
      case 'lowercase':
        return str.toLowerCase();
      case 'mixed':
        return str.split('').map((char, index) => index % 2 === 0 ? char.toUpperCase() : char.toLowerCase()).join('');
      case 'classic':
      default:
        return str; // Already CamelCase or PascalCase via template setup
    }
  };

  const handleGenerate = () => {
    const themeData = themeWords[options.theme];
    const generated: string[] = [];
    const seed = customSeed.trim();

    // Make 8 distinct combinations
    for (let i = 0; i < 8; i++) {
      let baseName = '';

      if (seed) {
        // If they provided a custom seed name, weave it into the combinations beautifully!
        const randPref = themeData.prefixes[Math.floor(Math.random() * themeData.prefixes.length)];
        const randSuff = themeData.suffixes[Math.floor(Math.random() * themeData.suffixes.length)];
        
        switch (i % 5) {
          case 0:
            // Dynamic combination: Prefix + Seed
            baseName = `${randPref}${seed}`;
            break;
          case 1:
            // Dynamic combination: Seed + Suffix
            baseName = `${seed}${randSuff}`;
            break;
          case 2:
            // Pure seed with random number at end
            baseName = `${seed}${Math.floor(10 + Math.random() * 89)}`;
            break;
          case 3:
            // Double decker: Prefix + Seed + Suffix
            baseName = `${randPref}${seed}${randSuff}`;
            break;
          case 4:
          default:
            // Pure seed
            baseName = seed;
            break;
        }
      } else {
        // Fallback: Random pure themed combos
        let pref = themeData.prefixes[Math.floor(Math.random() * themeData.prefixes.length)];
        let suff = themeData.suffixes[Math.floor(Math.random() * themeData.suffixes.length)];
        baseName = `${pref}${suff}`;
      }

      // Enforce length logic
      if (options.lengthLimit === 'short') {
        baseName = baseName.substring(0, 10);
      } else if (options.lengthLimit === 'long' && baseName.length < 12) {
        // Add random number or padding
        baseName += Math.floor(10 + Math.random() * 89); // adds 2 digits
      }

      // Apply leetspeak conversions
      if (options.leetspeak) {
        baseName = applyLeetspeak(baseName);
      }

      // Apply casing structure
      baseName = applyCasing(baseName, options.casing);

      // Apply decors
      if (options.decorations) {
        const dec = decorationsList[Math.floor(Math.random() * decorationsList.length)];
        baseName = `${dec.prefix}${baseName}${dec.suffix}`;
      }

      // Unique guard
      if (!generated.includes(baseName)) {
        generated.push(baseName);
      }
    }

    setNames(generated);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(text);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="space-y-6" id="gaming-name-generator-root">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Controls block */}
        <div className="lg:col-span-5 space-y-4 rounded-xl border border-slate-800 bg-slate-900/35 p-5">
          <h3 className="text-xs font-bold text-slate-350 uppercase tracking-widest flex items-center gap-2">
            <LucideIcon name="Settings" size={13} className="text-violet-400" />
            Generator Rules
          </h3>

          <div className="space-y-3">
            {/* Custom Seed Input */}
            <div>
              <label className="text-[10px] uppercase font-bold text-slate-450 block mb-1">Your Name / Seed Word (Optional)</label>
              <div className="relative">
                <input
                  type="text"
                  maxLength={15}
                  value={customSeed}
                  onChange={e => setCustomSeed(e.target.value)}
                  placeholder="e.g. Alex, Slayer, Ninja"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-3 pr-8 py-2 text-xs text-slate-200 placeholder-slate-600 focus:border-violet-500/50 focus:outline-none"
                  id="custom-gamer-name-input"
                />
                {customSeed && (
                  <button
                    onClick={() => setCustomSeed('')}
                    className="absolute right-2.5 top-2.5 text-[10px] text-slate-500 hover:text-white"
                  >
                    ✕
                  </button>
                )}
              </div>
              <span className="text-[9px] text-slate-500 font-mono block mt-1">If provided, we will style and ornament your seed!</span>
            </div>

            {/* Theme Select */}
            <div>
              <label className="text-[10px] uppercase font-bold text-slate-450 block mb-1">Guild / Genre Vibe</label>
              <select
                value={options.theme}
                onChange={e => setOptions(prev => ({ ...prev, theme: e.target.value as any }))}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-violet-500/50 focus:outline-none"
              >
                <option value="cyberpunk">Cyberpunk / Neon Future</option>
                <option value="medieval">Medieval / Fantasy Guild</option>
                <option value="tactical">Tactical / military Recon</option>
                <option value="anime">Anime / Japanese Shinobi</option>
                <option value="minimalist">Minimalist / Esports Pro</option>
              </select>
            </div>

            {/* Letter Replacements & Decors Toggles */}
            <div className="space-y-2 pt-1">
              <label className="text-[10px] uppercase font-bold text-slate-450 block">Formatting Flags</label>
              
              <label className="flex items-center gap-2.5 cursor-pointer text-xs text-slate-300">
                <input
                  type="checkbox"
                  checked={options.decorations}
                  onChange={e => setOptions(prev => ({ ...prev, decorations: e.target.checked }))}
                  className="rounded bg-slate-950 border-slate-800 text-violet-500 focus:ring-0"
                />
                Apply Gaming Ornaments (e.g. 〆, ⚡, xX)
              </label>

              <label className="flex items-center gap-2.5 cursor-pointer text-xs text-slate-300">
                <input
                  type="checkbox"
                  checked={options.leetspeak}
                  onChange={e => setOptions(prev => ({ ...prev, leetspeak: e.target.checked }))}
                  className="rounded bg-slate-950 border-slate-800 text-violet-500 focus:ring-0"
                />
                Compile in Leetspeak (e.g. a ➟ 4, e ➟ 3)
              </label>
            </div>

            {/* Case style */}
            <div>
              <label className="text-[10px] uppercase font-bold text-slate-450 block mb-1">Casing Style</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { style: 'classic', label: 'CamelCase' },
                  { style: 'uppercase', label: 'ALL CAPS' },
                  { style: 'lowercase', label: 'lowercase' },
                  { style: 'mixed', label: 'AlTeRnAtE' }
                ].map(item => (
                  <button
                    key={item.style}
                    onClick={() => setOptions(prev => ({ ...prev, casing: item.style as any }))}
                    className={`py-1.5 px-2 rounded-lg text-[10px] font-bold border transition-all ${
                      options.casing === item.style
                        ? 'bg-violet-600 border-violet-500 text-white'
                        : 'bg-slate-950 border-slate-850 hover:border-slate-800 text-slate-400'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Length Bounds */}
            <div>
              <label className="text-[10px] uppercase font-bold text-slate-450 block mb-1">Length Scope</label>
              <div className="flex gap-2">
                {[
                  { id: 'all', label: 'Any length' },
                  { id: 'short', label: 'Max 10 chars' },
                  { id: 'long', label: 'Min 12 Chars' }
                ].map(b => (
                  <button
                    key={b.id}
                    onClick={() => setOptions(prev => ({ ...prev, lengthLimit: b.id as any }))}
                    className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold border transition-all ${
                      options.lengthLimit === b.id
                        ? 'bg-violet-600 border-violet-500 text-white'
                        : 'bg-slate-950 border-slate-850 hover:border-slate-800 text-slate-400'
                    }`}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Submit Trigger */}
            <button
              onClick={handleGenerate}
              className="w-full mt-4 py-3 bg-gradient-to-r from-violet-600 to-indigo-600 hover:brightness-115 text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-lg shadow-violet-600/15"
            >
              <LucideIcon name="Sparkles" size={13} />
              Generate Gaming Names
            </button>
          </div>
        </div>

        {/* Output List Display */}
        <div className="lg:col-span-7 rounded-xl border border-slate-800 bg-slate-950 p-5 flex flex-col justify-between">
          <div className="space-y-3.5">
            <span className="text-[10px] uppercase font-bold text-slate-450 tracking-widest block border-b border-slate-900 pb-2">
              Generated Handles
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {names.map((name, index) => (
                <div
                  key={index}
                  className="p-3 bg-slate-900/60 border border-slate-900/80 rounded-xl flex items-center justify-between hover:border-violet-500/20 transition-all group"
                >
                  <span className="text-xs font-mono text-slate-200 select-all font-bold">{name}</span>
                  <button
                    onClick={() => copyToClipboard(name)}
                    className="p-1 px-2.5 bg-slate-950 hover:bg-slate-850 border border-slate-850 text-[10px] font-bold text-slate-400 hover:text-white rounded-lg transition-all flex items-center gap-1 cursor-pointer select-none"
                  >
                    <LucideIcon name={copied === name ? 'Check' : 'Copy'} size={11} className={copied === name ? 'text-emerald-400' : ''} />
                    {copied === name ? 'Copied' : 'Copy'}
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-900 flex items-center justify-between text-[10px] text-slate-500 font-mono">
            <span>Click Copy to save individual handles</span>
            <span className="text-emerald-400">⚡ Decent, zero server storage</span>
          </div>
        </div>

      </div>
    </div>
  );
};
