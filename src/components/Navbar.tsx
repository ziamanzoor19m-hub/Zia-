import React, { useState } from 'react';
import { LucideIcon } from './LucideIcon';
import { tools } from '../data';
import { Tool } from '../types';

interface NavbarProps {
  currentPage: string;
  isDark: boolean;
  onThemeToggle: () => void;
  onNavigate: (page: string, params?: any) => void;
  onSelectTool: (tool: Tool) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  isDark,
  onThemeToggle,
  onNavigate,
  onSelectTool,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchVal, setSearchVal] = useState('');

  const matchingTools = searchVal.trim() === ''
    ? []
    : tools.filter(t =>
        t.name.toLowerCase().includes(searchVal.toLowerCase()) ||
        t.description.toLowerCase().includes(searchVal.toLowerCase())
      );

  const performSearchSelection = (t: Tool) => {
    onSelectTool(t);
    setSearchVal('');
    setSearchOpen(false);
  };

  const headerBgClass = isDark
    ? 'border-white/10 bg-slate-950/40 backdrop-blur-xl text-white'
    : 'border-slate-200 bg-white/80 backdrop-blur-xl text-slate-900';

  const menuTextClass = isDark ? 'text-slate-350 hover:text-white' : 'text-slate-600 hover:text-slate-900';

  return (
    <header className={`sticky top-0 z-50 w-full border-b transition-colors duration-200 ${headerBgClass}`} id="site-header-navigation">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Brand Logo */}
        <div
          onClick={() => { onNavigate('home'); setMobileMenuOpen(false); }}
          className="flex items-center gap-3 cursor-pointer group"
          id="navbar-brand-logo"
        >
          <div className="h-10 w-10 bg-gradient-to-br from-brand-500 to-indigo-600 rounded-xl flex items-center justify-center text-white font-extrabold text-sm shadow-[0_0_20px_rgba(108,99,255,0.35)] group-hover:scale-105 transition-transform">
            TN
          </div>
          <div className="flex flex-col">
            <span className={`text-base font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r ${isDark ? 'from-white to-gray-400' : 'from-slate-900 to-slate-500'}`}>ToolsNovaBook</span>
            <span className="text-[9px] text-slate-500 uppercase font-bold tracking-widest mt-0.5">Secure Suite</span>
          </div>
        </div>

        {/* Desktop navigation indices */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <button
            onClick={() => onNavigate('home')}
            className={`transition-colors cursor-pointer select-none py-1.5 ${currentPage === 'home' ? 'text-brand-500 border-b-2 border-brand-500' : menuTextClass}`}
          >
            Home
          </button>
          <button
            onClick={() => onNavigate('categories')}
            className={`transition-colors cursor-pointer select-none py-1.5 ${currentPage === 'categories' ? 'text-brand-500 border-b-2 border-brand-500' : menuTextClass}`}
          >
            Categories
          </button>
          <button
            onClick={() => onNavigate('blog')}
            className={`transition-colors cursor-pointer select-none py-1.5 ${currentPage === 'blog' ? 'text-brand-500 border-b-2 border-brand-500' : menuTextClass}`}
          >
            Knowledge Blog
          </button>
          <button
            onClick={() => onNavigate('about')}
            className={`transition-colors cursor-pointer select-none py-1.5 ${currentPage === 'about' ? 'text-brand-500 border-b-2 border-brand-500' : menuTextClass}`}
          >
            About Us
          </button>
          <button
            onClick={() => onNavigate('contact')}
            className={`transition-colors cursor-pointer select-none py-1.5 ${currentPage === 'contact' ? 'text-brand-500 border-b-2 border-brand-500' : menuTextClass}`}
          >
            Contact
          </button>
        </nav>

        {/* Top bar search and action controllers */}
        <div className="flex items-center gap-3">
          {/* Search Trigger */}
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className={`p-2 rounded-lg border transition-all cursor-pointer ${isDark ? 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10 hover:border-white/20' : 'bg-slate-100 border-slate-205 text-slate-700 hover:bg-slate-200'}`}
            title="Search for tool"
          >
            <LucideIcon name="Search" size={16} />
          </button>

          {/* Theme custom preset simulation key */}
          <button
            onClick={onThemeToggle}
            className={`p-2 rounded-lg border transition-all cursor-pointer ${isDark ? 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10 hover:border-white/20' : 'bg-slate-100 border-slate-205 text-slate-700 hover:bg-slate-200'}`}
            title="Toggle Visual Preset"
          >
            <LucideIcon name={isDark ? 'Sun' : 'Moon'} size={16} />
          </button>

          {/* Launch App CTAs */}
          <button
            onClick={() => onNavigate('categories')}
            className="hidden md:flex rounded-lg bg-gradient-to-r from-brand-500 to-indigo-600 hover:brightness-110 active:scale-95 px-6 py-2.5 text-xs text-white font-bold transition-all shadow-[0_0_15px_rgba(108,99,255,0.25)] cursor-pointer"
          >
            Launch Free Sandbox
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`p-2 rounded-lg border transition-all md:hidden cursor-pointer ${isDark ? 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10 hover:border-white/20' : 'bg-slate-100 border-slate-205 text-slate-700 hover:bg-slate-200'}`}
          >
            <LucideIcon name={mobileMenuOpen ? 'X' : 'Menu'} size={16} />
          </button>
        </div>
      </div>

      {/* Floating search dropdown panel */}
      {searchOpen && (
        <div className={`border-t px-4 py-4 animate-fade-in ${isDark ? 'border-white/10 bg-slate-950/95' : 'border-slate-200 bg-white/95'}`} id="navbar-search-bar">
          <div className="mx-auto max-w-2xl relative">
            <span className="absolute left-3.5 top-3.5 text-slate-500">
              <LucideIcon name="Search" size={16} />
            </span>
            <input
              type="text"
              className={`w-full rounded-xl border pl-10 pr-4 py-2.5 text-xs focus:ring-1 focus:ring-brand-500 focus:outline-none transition-all ${isDark ? 'border-white/10 bg-white/5 text-slate-100 focus:border-brand-500 placeholder-slate-500' : 'border-slate-250 bg-slate-50 text-slate-900 focus:border-brand-500 placeholder-slate-400'}`}
              placeholder="Filter online tools catalog instantly..."
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              id="search-overlay-input"
            />
            {searchVal && (
              <div className={`absolute left-0 right-0 mt-2 rounded-xl border p-3 max-h-[220px] overflow-y-auto shadow-2xl z-55 ${isDark ? 'border-white/10 bg-slate-950/95' : 'border-slate-200 bg-white'}`}>
                {matchingTools.length === 0 ? (
                  <span className="text-[10px] text-slate-500 p-2 text-center block">Zero outputs matching search terms.</span>
                ) : (
                  matchingTools.map(t => (
                    <div
                      key={t.id}
                      onClick={() => performSearchSelection(t)}
                      className={`p-2 text-xs font-semibold rounded cursor-pointer flex gap-2 items-center transition-colors ${isDark ? 'text-slate-300 hover:text-brand-500 hover:bg-white/5' : 'text-slate-700 hover:text-brand-500 hover:bg-slate-100'}`}
                    >
                      <LucideIcon name={t.iconName} size={12} className="text-brand-500 shrink-0" />
                      <span>{t.name}</span>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Drawer Menu Screen overlay */}
      {mobileMenuOpen && (
        <div className={`md:hidden border-t px-4 py-5 space-y-3.5 animate-fade-in ${isDark ? 'border-white/10 bg-slate-950/95' : 'border-slate-200 bg-white'}`} id="navbar-mobile-drawer">
          <nav className="flex flex-col gap-3 font-semibold text-xs">
            <button
              onClick={() => { onNavigate('home'); setMobileMenuOpen(false); }}
              className={`text-left py-2 px-3 rounded hover:bg-brand-500/15 ${currentPage === 'home' ? 'text-brand-500 bg-brand-500/10' : 'text-slate-400'}`}
            >
              Home Dashboard
            </button>
            <button
              onClick={() => { onNavigate('categories'); setMobileMenuOpen(false); }}
              className={`text-left py-2 px-3 rounded hover:bg-brand-500/15 ${currentPage === 'categories' ? 'text-brand-500 bg-brand-500/10' : 'text-slate-400'}`}
            >
              Explore Categories
            </button>
            <button
              onClick={() => { onNavigate('blog'); setMobileMenuOpen(false); }}
              className={`text-left py-2 px-3 rounded hover:bg-brand-500/15 ${currentPage === 'blog' ? 'text-brand-500 bg-brand-500/10' : 'text-slate-400'}`}
            >
              Knowledge Blog
            </button>
            <button
              onClick={() => { onNavigate('about'); setMobileMenuOpen(false); }}
              className={`text-left py-2 px-3 rounded hover:bg-brand-500/15 ${currentPage === 'about' ? 'text-brand-500 bg-brand-500/10' : 'text-slate-400'}`}
            >
              About Vision
            </button>
            <button
              onClick={() => { onNavigate('contact'); setMobileMenuOpen(false); }}
              className={`text-left py-2 px-3 rounded hover:bg-brand-500/15 ${currentPage === 'contact' ? 'text-brand-500 bg-brand-500/10' : 'text-slate-400'}`}
            >
              Contact
            </button>
          </nav>
          <div className="pt-3 border-t border-slate-90 shadow-sm">
            <button
              onClick={() => { onNavigate('categories'); setMobileMenuOpen(false); }}
              className="w-full rounded-xl bg-gradient-to-r from-brand-500 to-indigo-600 px-4 py-3 text-xs text-white text-center font-bold tracking-wide cursor-pointer"
            >
              Launch Free Sandbox
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
