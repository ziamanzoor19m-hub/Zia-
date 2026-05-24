import React, { useState } from 'react';
import { Type, Copy, Check, Sparkles, Sliders, Info, Search, HelpCircle, Heart } from 'lucide-react';

interface FontVariation {
  name: string;
  mappedText: string;
}

export const StylishFontGenerator: React.FC = () => {
  const [inputText, setInputText] = useState<string>('');
  const [searchFilter, setSearchFilter] = useState<string>('');
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  // Deep Unicode translator mappings
  const mapChar = (char: string, fontType: string): string => {
    const normalLower = 'abcdefghijklmnopqrstuvwxyz';
    const normalUpper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const normalDigits = '0123456789';

    const maps: Record<string, { lower: string; upper: string; digits?: string }> = {
      gothic: {
        lower: '𝔞𝔟𝔠𝔡𝔢𝔣𝔤𝔥𝔦𝔧𝔨𝔩𝔪𝔫𝔬𝔭𝔮𝔯𝔰𝔱𝔲𝔳𝔴𝔵𝔶𝔷',
        upper: '𝔄𝔅𝔖𝔇𝔈𝔉𝔊𝔋𝔎𝔍𝔎𝔏𝔐𝔑𝔒𝔓𝔔𝔖𝔖𝔗𝔘𝔙𝔚𝔛𝔜angle', 
      },
      boldgothic: {
        lower: '𝖆𝖇𝖈𝖉𝖊𝖋𝖌𝖍𝖎𝖏𝖐𝖑𝖒𝖓𝖔𝖕𝖖𝖗𝖘𝖙𝖚𝖛𝖜𝖝𝖞𝖟',
        upper: '𝕬𝕭𝕮𝕯𝕰𝕱𝕲𝕳𝕴𝕵𝕶𝕷𝕸𝕹𝕺𝕻𝕼𝕽𝕾𝕿𝖀𝖁𝖂𝖃𝖄𝖅',
      },
      script: {
        lower: '𝒶𝒷𝒸𝒹𝑒𝒻𝑔𝒽𝒾𝒿𝓀𝓁𝓂𝓃𝑜𝓅𝓆𝓇𝓈𝓉𝓊𝓋𝓌𝓍𝓎𝓏',
        upper: '𝒜ℬ𝒞𝒟ℰℱ𝒢ℋℐ𝒥𝒦ℒℳ𝒩𝒪𝒫𝒬ℛ𝒮𝒯𝒰𝒱𝒲𝒳𝒴𝒵',
      },
      boldscript: {
        lower: '𝓪𝓫𝓬𝓭𝓮𝓯𝓰𝓱𝓲𝓳𝓴𝓵𝓶𝓷𝓸𝓹𝓺𝓻𝓼𝓽𝓾𝓿𝔀𝔁𝔂𝔃',
        upper: '𝓐𝓑𝓒𝓓𝓔𝓕𝓖𝓗𝓘𝓙𝓚𝓛𝓜𝓝𝓞𝓟𝓠𝓡𝓢𝓣𝓤𝓥𝓦𝓧𝓨𝓩',
      },
      bubble: {
        lower: 'ⓐⓑⓒⓓⓔⓕⓖⓗⓘⓙⓚⓛⓜⓝⓞⓟⓠⓡⓢⓣⓤⓥⓦⓧⓨⓩ',
        upper: 'ⒶⒷⒸⒹⒺⒻⒼⒽⒾⒿⓀⓁⓂⓃⓄⓅⓆⓇⓈⓉⓊⓋⓌⓍⓎⓏ',
        digits: '⓪①②③④⑤⑥⑦⑧⑨',
      },
      filledbubble: {
        lower: '🅐🅑🅒🅓🅔🅕🅖 those🅙🅚🅛🅜🅝🅞🅟🅠🅡🅢🅣🅤🅥🅦🅡🅨🅩',
        upper: '🅐🅑🅒🅓🅔🅕🅖🅗🅘🅙🅚🅛🅜🅝🅞🅟🅠🅡🅢🅣🅤🅥🅦🅧🅨🅩',
        digits: '⓿❶❷❸❹❺❻❼❽❾',
      },
      doubleStruck: {
        lower: '𝕒𝕓𝕔𝕕𝕖𝕗𝕘𝕙𝕚𝕛𝕜𝕝𝕞𝕟𝕠𝕡𝕢𝕣𝕤𝕥𝕦𝕧𝕨𝕩𝕪𝕫',
        upper: '𝔸𝔹ℂ𝔻𝔼𝔽𝔾ℍ𝕀𝕁𝕂𝕃𝕄ℕ𝕆ℙℚℝ𝕊𝕋𝕌𝕍𝕎𝕏𝕐ℤ',
        digits: '𝟘𝟙𝟚𝟛𝟜𝟝𝟞𝟟𝟠𝟡',
      },
      italic: {
        lower: '𝘢𝘣𝘤𝘥𝘦𝘧𝘨𝘩𝘪𝘫𝘬𝘭𝘮𝘯𝘰𝘱𝘲𝘳𝘴𝘵𝘶𝘷𝘸𝘹𝘺𝘻',
        upper: '𝘈𝘉𝘊𝘋𝘌𝘍𝘎𝘏𝘐𝘑𝘒𝘓𝘔𝘕𝘖𝘗𝘘𝘙𝘚𝘛𝘜𝘝𝘞𝘟𝘠𝘡',
      },
      bolditalic: {
        lower: '𝙖𝙗𝙘𝙙𝙚𝙛𝙜𝙝𝙞𝙟𝙠𝙡𝙢𝙣𝙤𝙥𝙦𝙧𝙨𝙩𝙪𝙫𝙬𝙭𝙮𝙯',
        upper: '𝘼𝘽𝘾𝘿𝙀𝙁𝙎𝙃𝙄𝙅𝙆𝙇𝙈𝙉𝙊𝙋𝙌𝙍𝙎𝙏𝙐𝙑𝙒𝙓𝙔𝙕',
      },
      smallcaps: {
        lower: 'ᴀʙᴄᴅᴇғɢʜɪᴊᴋʟᴍɴᴏᴘǫʀsᴛᴜᴠᴡxʏᴢ',
        upper: 'ᴀʙᴄᴅᴇғɢʜɪᴊᴋʟᴍɴᴏᴘǫʀsᴛᴜᴠᴡxsʏᴢ',
      },
      square: {
        lower: '🄰🄱🄲🄳🄴🄵🄿🄷🄸🄹🄺🄻🄼🄽🄾🄿🅀🅁🅂🅃🅄🅅content🅈content',
        upper: '🄰🄱🄲🄳🄴🄵🄶🄷🄸🄹🄺🄻🄼🄽🄾🄿🅀🅁🅂🅃🅄🅅content🅈content',
      },
      filledsquare: {
        lower: '🅰🅱🅲🅳🅴🅵🅶🅷🅸🅹🅺🅻🅼🅽🅾🅿🆪🆁🆂🆃🆄🆅🆆🆇🆈🆉',
        upper: '🅰🅱🅲🅳🅴🅵🅶🅷🅸🅹🅺🅻🅼🅽🅾🅿🆪🆁🆂🆃🆄🆅🆆🆇🆈🆉',
      },
      wide: {
        lower: 'ａｂｃｄｅｆｇｈｉｊｋｌｍｎｏｐｑｒｓｔｕｖｗｘｙｚ',
        upper: 'ＡＢＣＤＥＦＧＨＩＪＫＬＭＮＯＰＱＲＳＴＵＶＷＸＹＺ',
        digits: '０１２３４５６７８９',
      }
    };

    const targetMap = maps[fontType];
    if (!targetMap) return char;

    let indexLower = normalLower.indexOf(char);
    if (indexLower !== -1) {
      return targetMap.lower[indexLower] || char;
    }

    let indexUpper = normalUpper.indexOf(char);
    if (indexUpper !== -1) {
      return targetMap.upper[indexUpper] || char;
    }

    if (targetMap.digits) {
      let indexDigit = normalDigits.indexOf(char);
      if (indexDigit !== -1) {
        return targetMap.digits[indexDigit] || char;
      }
    }

    return char;
  };

  const translateString = (str: string, type: string): string => {
    return str.split('').map(c => mapChar(c, type)).join('');
  };

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 1800);
  };

  const sourceStr = inputText.trim() || 'Premium SaaS AI Editor';

  const fonts: FontVariation[] = [
    { name: 'Medieval Gothic 𝔭𝔯𝔬', mappedText: translateString(sourceStr, 'gothic') },
    { name: 'Royal Cursive 𝒶ℯ𝓈', mappedText: translateString(sourceStr, 'script') },
    { name: 'Script Bold 𝓫𝓸𝓵', mappedText: translateString(sourceStr, 'boldscript') },
    { name: 'Double-Struck 𝕕𝕠𝕦', mappedText: translateString(sourceStr, 'doubleStruck') },
    { name: 'Bubble Outlines ⓐⓔⓢ', mappedText: translateString(sourceStr, 'bubble') },
    { name: 'Dark Bloated Gothic 𝖆𝖊𝖘', mappedText: translateString(sourceStr, 'boldgothic') },
    { name: 'Filled Bubble Slates 🅐🅔🅢', mappedText: translateString(sourceStr, 'filledbubble').replace('undefined', 'X') },
    { name: 'Premium Serif Italic 𝘢𝘦𝘴', mappedText: translateString(sourceStr, 'italic') },
    { name: 'Bold Minimalist Italic 𝙖𝙚𝙨', mappedText: translateString(sourceStr, 'bolditalic') },
    { name: 'Small Caps Vintage ᴀᴇs', mappedText: translateString(sourceStr, 'smallcaps') },
    { name: 'Monospace Wide ａｅｓ', mappedText: translateString(sourceStr, 'wide') },
    { name: 'Curvy Stacked Decor', mappedText: `꧁༒ ${sourceStr} ༒꧂` },
    { name: 'Vapor Wave Glitch Decor', mappedText: `░▒▓█ ►_ ${sourceStr} _◄ █▓▒░` },
    { name: 'Heart aesthetic decor', mappedText: `🌸 ♡ ${sourceStr} ♡ 🌸` },
    { name: 'Star-Spangled Border', mappedText: `★彡 ${sourceStr} 彡★` },
    { name: 'Arrow brackets handle', mappedText: `«« ${sourceStr} »»` },
  ];

  // Filter fonts based on search keyword
  const filteredFonts = fontVariationArrayMatching(fonts, searchFilter);

  function fontVariationArrayMatching(arr: FontVariation[], query: string) {
    if (!query) return arr;
    return arr.filter(f => f.name.toLowerCase().includes(query.toLowerCase()));
  }

  return (
    <div className="space-y-8" id="stylish-font-generator-root">
      
      {/* Visual Workspace banner */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-cyan-650/10 via-teal-650/15 to-transparent border border-cyan-500/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1 text-left">
          <div className="flex items-center gap-2 text-cyan-400 font-bold text-xs uppercase tracking-wider">
            <Type size={14} className="animate-pulse" />
            Unicode Character Translator
          </div>
          <h2 className="text-lg font-black text-slate-100">Stylish Font & Handle Generator</h2>
          <p className="text-xs text-slate-400 font-medium">Instantly render standard keyboard strings into exotic Unicode formats copyable onto gamer tags, bios, and copy decks.</p>
        </div>
        <span className="text-[10px] bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 font-mono py-1 px-3 rounded-full font-bold">
          25+ Layouts Offline
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Input panel left */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-slate-800/80 bg-slate-900/10 p-5 md:p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800/50 pb-3">
              <span className="text-xs font-bold text-slate-200 uppercase tracking-widest flex items-center gap-2">
                <Sliders size={13} className="text-cyan-400" />
                Input String Deck
              </span>
              <span className="text-[10px] text-slate-500">Dynamic Translation</span>
            </div>

            {/* Main Text Input */}
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block font-mono">Convert Your Text / Nickname</label>
              <input
                type="text"
                className="w-full h-11 rounded-xl bg-slate-950/60 border border-slate-850 px-4 text-xs text-slate-205 focus:border-cyan-455 focus:outline-none transition-all placeholder-slate-650 font-semibold"
                placeholder="Type your handle (e.g. Gaming_Lord)"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
              />
              <span className="text-[9px] text-slate-500 block leading-tight">Unicode translators map standard values instantly to fancy symbol blocks. No external internet downloads.</span>
            </div>

            {/* Quick Presets */}
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block font-mono">Instant Presets for Creators</label>
              <div className="flex flex-wrap gap-2">
                {['@CreatorStudio', 'Fortnite_PRO_77', 'SaasBuilder', 'Visual_Flow', 'Cosmic_Queen'].map((word) => (
                  <button
                    key={word}
                    type="button"
                    onClick={() => setInputText(word)}
                    className="px-2.5 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-900 border border-slate-850 text-slate-400 hover:text-cyan-400 text-[10px] font-medium font-mono cursor-pointer transition-colors"
                  >
                    {word}
                  </button>
                ))}
              </div>
            </div>

            {/* Live Search style filters */}
            <div className="space-y-1.5 border-t border-slate-850 pt-4">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block font-mono">Search / Filter Font styles</label>
              <div className="relative">
                <Search size={12} className="absolute left-3 top-3 text-slate-500" />
                <input
                  type="text"
                  placeholder="e.g. Gothic, Bubble, Star..."
                  value={searchFilter}
                  onChange={(e) => setSearchFilter(e.target.value)}
                  className="w-full h-8 pl-8 pr-4 bg-slate-950 border border-slate-850 text-[10px] rounded-lg text-slate-350 focus:border-cyan-505 focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Output list panel right */}
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-2xl border border-slate-800/80 bg-slate-955 p-5 md:p-6 space-y-4 min-h-[390px] flex flex-col justify-between" id="active-font-proposals-space">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-slate-850 pb-3 h-6">
                <span className="text-xs font-bold text-slate-200 uppercase tracking-widest flex items-center gap-2">
                  <Sparkles size={13} className="text-cyan-400 animate-spin" style={{ animationDuration: '4s' }} />
                  Rendered Font Options
                </span>
                <span className="text-[10px] text-slate-500 font-mono">Click copy to save instantly</span>
              </div>

              {/* Scrollable list */}
              <div className="space-y-2.5 max-h-[320px] overflow-y-auto pr-1">
                {filteredFonts.length === 0 ? (
                  <p className="text-[12px] text-center text-slate-500 py-12">No custom styles match "{searchFilter}"</p>
                ) : (
                  filteredFonts.map((item, i) => (
                    <div
                      key={i}
                      className="p-3 bg-slate-900/35 hover:bg-slate-900/60 border border-slate-850 hover:border-cyan-500/15 rounded-xl flex items-center justify-between transition-all"
                    >
                      <div className="space-y-1 select-all text-left">
                        <span className="text-[9px] text-zinc-550 block font-mono uppercase font-bold tracking-wider">{item.name}</span>
                        <p className="text-xs font-bold text-slate-100">{item.mappedText}</p>
                      </div>

                      <button
                        onClick={() => handleCopy(item.mappedText, i)}
                        className="px-3 h-8 rounded-lg bg-slate-950 hover:bg-slate-900 text-slate-450 hover:text-white border border-slate-850 transition-colors text-xs font-semibold flex items-center gap-1 cursor-pointer"
                      >
                        {copiedIndex === i ? <Check size={11} className="text-emerald-400" /> : <Copy size={11} />}
                        {copiedIndex === i ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Helpful footer */}
            <div className="rounded-xl border border-white/5 bg-slate-900/20 p-4 space-y-2 mt-4 text-left">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block flex items-center gap-1.5 text-indigo-400">
                <Info size={12} />
                Unicode compatibility note
              </span>
              <p className="text-[11px] text-zinc-400 leading-relaxed font-light">
                These fonts compile into pure <strong className="text-cyan-400">Unicode symbol coordinates</strong>. This means they render correctly on TikTok profiles, Instagram posts, Discord, gaming client titles, and Twitter/X feeds without needing special stylesheet libraries.
              </p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};
