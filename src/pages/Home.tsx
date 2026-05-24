import React, { useState } from 'react';
import { tools, categories, blogPosts, faqs } from '../data';
import { blogCategories } from '../blogData';
import { LucideIcon } from '../components/LucideIcon';
import { Tool } from '../types';
import { AdSpace } from '../components/AdSpace';
import { TrendingToolsHub } from '../components/TrendingToolsHub';

interface HomeProps {
  onSelectTool: (tool: Tool) => void;
  onNavigate: (page: string, params?: any) => void;
}

export const Home: React.FC<HomeProps> = ({ onSelectTool, onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [blogSearchQuery, setBlogSearchQuery] = useState('');
  const [selectedHomeBlogCat, setSelectedHomeBlogCat] = useState<string | null>(null);

  // Filter tools relative to queries
  const filteredTools = searchQuery.trim() === ''
    ? []
    : tools.filter(t =>
        t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.description.toLowerCase().includes(searchQuery.toLowerCase())
      );

  const popularTools = tools.filter(t => t.isPopular);
  const trendingTools = tools.filter(t => t.isTrending);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim() !== '') {
      setNewsletterSubscribed(true);
      setNewsletterEmail('');
    }
  };

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <div className="space-y-20 animate-fade-in" id="home-page-root">
      
      {/* 1. Hero Section WITH Premium Immersive UI Glow Effects */}
      <section className="relative py-16 md:py-24 text-center flex flex-col items-center justify-center max-w-4xl mx-auto overflow-visible px-4" id="home-hero">
        {/* Glow ambient design tags */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] rounded-full bg-brand-500/10 blur-[120px] pointer-events-none -z-10" />
        <div className="absolute top-1/4 left-1/4 w-[250px] h-[250px] rounded-full bg-indigo-500/10 blur-[90px] pointer-events-none -z-10" />

        {/* Polished Immersive Tool Count Pulsing Badge */}
        <div className="inline-flex items-center gap-2 px-4.5 py-2 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-500 text-xs font-bold uppercase tracking-widest mb-6 shadow-sm">
          <span className="w-2.5 h-2.5 rounded-full bg-brand-500 animate-pulse"></span>
          100+ Pro Utilities Available
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-100 leading-tight">
          Decentralized Online Utilities, <br />
          <span className="bg-gradient-to-r from-brand-500 via-indigo-400 to-indigo-600 bg-clip-text text-transparent">
            All in One Secure Place.
          </span>
        </h1>

        <p className="mt-5 text-sm md:text-base text-slate-400 max-w-2xl leading-relaxed">
          Access secure, lightning-fast utility calculators, compressors, generators, and file converters constructed to execute fully within your browser memory.
        </p>

        {/* Search Box with Integrated Search Action Button */}
        <div className="mt-10 w-full max-w-xl relative" id="search-engine-wrapper">
          <div className="relative">
            <span className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-slate-400">
              <LucideIcon name="Search" size={18} />
            </span>
            <input
              type="text"
              className="w-full h-14 pl-14 pr-28 rounded-2xl bg-white/5 border border-white/10 focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none text-slate-100 transition-all shadow-2xl text-sm"
              placeholder="Search for image converters, generators, and helpers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              id="hero-search-input"
            />
            {searchQuery ? (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-3.5 p-1 text-slate-500 hover:text-slate-350 cursor-pointer text-xs font-bold"
              >
                ✕
              </button>
            ) : (
              <button className="absolute right-2 top-2 bottom-2 px-5.5 rounded-xl bg-gradient-to-r from-brand-500 to-indigo-600 text-white font-bold text-xs shadow-lg shadow-brand-500/20 hover:brightness-110 active:scale-95 transition-all">
                Search
              </button>
            )}
          </div>

          {/* Real-time search matching items display card */}
          {searchQuery.trim() !== '' && (
            <div className="absolute left-0 right-0 mt-3 rounded-2xl border border-white/10 bg-slate-950/95 p-4 text-left shadow-2xl z-55 backdrop-blur max-h-[280px] overflow-y-auto">
              {filteredTools.length === 0 ? (
                <p className="text-xs text-slate-500 p-2 text-center">No utility matches found for "{searchQuery}"</p>
              ) : (
                <div className="space-y-2">
                  <span className="text-[10px] uppercase font-bold text-slate-500 tracking-widest block px-2 mb-1">Direct matches found</span>
                  {filteredTools.map(tool => (
                    <div
                      key={tool.id}
                      onClick={() => onSelectTool(tool)}
                      className="flex items-center justify-between p-2.5 rounded-xl hover:bg-white/5 cursor-pointer transition-all border border-transparent hover:border-white/5"
                    >
                      <div className="flex items-center gap-3 truncate">
                        <div className="p-2 bg-brand-500/15 text-brand-500 rounded-lg">
                          <LucideIcon name={tool.iconName} size={15} />
                        </div>
                        <span className="text-xs font-bold text-slate-200">{tool.name}</span>
                      </div>
                      <span className="text-[10px] text-brand-500 font-bold bg-brand-500/10 border border-brand-500/15 px-2.5 py-1 rounded-lg uppercase">Launch →</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Quick Launch Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <button
            onClick={() => onSelectTool(tools[0])} // QR Generator
            className="rounded-xl bg-gradient-to-r from-brand-500 to-indigo-600 px-6 py-3 text-xs text-white shadow-xl hover:brightness-115 active:scale-95 shadow-brand-500/25 transition-all flex items-center justify-center gap-2 font-semibold cursor-pointer"
          >
            <LucideIcon name="QrCode" size={14} />
            Quick QR Creator
          </button>
          <button
            onClick={() => onNavigate('categories')}
            className="rounded-xl border border-white/10 bg-white/5 hover:border-white/25 hover:bg-white/10 px-6 py-3 text-xs font-semibold text-slate-200 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <LucideIcon name="Compass" size={14} />
            Explore All Tools
          </button>
        </div>
      </section>

      {/* AdSense Ready space 1 */}
      <AdSpace type="banner" />

      {/* 2. Complete Trending Tools Hub (SaaS Sandbox UI) */}
      <TrendingToolsHub onSelectTool={onSelectTool} onNavigate={onNavigate} />

      {/* 3. Categories Showcase with Immersive UI Border Glows */}
      <section className="space-y-8" id="categories-showcase-section">
        <div className="border-b border-white/5 pb-5">
          <h2 className="text-2xl font-black text-slate-100 flex items-center gap-2.5">
            <span className="w-1.5 h-6 rounded bg-brand-500 inline-block" />
            Browse Tools by Category
          </h2>
          <p className="text-xs text-slate-400 mt-1">Select high quality buckets to solve specific functional layout questions.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.id}
              onClick={() => onNavigate('categories', { categoryId: cat.id })}
              className={`rounded-2xl border border-white/5 bg-white/5 p-6 cursor-pointer hover:border-brand-500/25 transition-all flex items-start gap-4 ${cat.gradient}`}
              id={`category-card-${cat.id}`}
            >
              <div className="p-3.5 bg-slate-950/80 border border-white/10 rounded-xl text-brand-500 font-bold shadow-inner">
                <LucideIcon name={cat.iconName} size={24} />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-200">{cat.name}</h3>
                <p className="text-xs text-slate-400 mt-1.5 line-clamp-2 leading-relaxed font-light">{cat.description}</p>
                <span className="inline-flex gap-1 items-center text-[10px] font-bold text-brand-500 mt-3 hover:underline">
                  Filter Tools <LucideIcon name="ChevronRight" size={10} />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* AdSense Ready space 2 */}
      <AdSpace type="square" className="max-w-md" />

      {/* 5. Blog Section Preview */}
      <section className="space-y-8" id="blog-section">
        {/* Header and Read All routing */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-white/5 pb-5">
          <div>
            <h2 className="text-2xl font-black text-slate-100 flex items-center gap-2.5">
              <span className="w-1.5 h-6 rounded bg-brand-500 inline-block" />
              Latest Knowledge Articles
            </h2>
            <p className="text-xs text-slate-400 mt-1">Tutorials and research behind cyber-security, encoding speeds, and visual asset optimizations.</p>
          </div>
          <button
            onClick={() => onNavigate('blog')}
            className="text-xs font-bold text-brand-500 hover:text-brand-605 flex items-center gap-1 cursor-pointer transition-colors self-start md:self-auto"
          >
            Read all posts <LucideIcon name="ChevronRight" size={13} />
          </button>
        </div>

        {/* Real-time search tools for blogs */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-4 relative">
            <LucideIcon name="Search" size={13} className="absolute left-3.5 top-3.5 text-slate-450" />
            <input
              type="text"
              placeholder="Search guides specifically..."
              value={blogSearchQuery}
              onChange={(e) => setBlogSearchQuery(e.target.value)}
              className="w-full h-10 pl-10 pr-10 rounded-xl bg-slate-900 border border-white/5 focus:border-brand-505 outline-none text-xs text-slate-100"
            />
            {blogSearchQuery && (
              <button onClick={() => setBlogSearchQuery('')} className="absolute right-3 top-3 text-[10px] text-slate-500 hover:text-slate-300">✕</button>
            )}
          </div>
          
          <div className="md:col-span-8 flex gap-1.5 overflow-x-auto pb-1 scrollbar-none select-none">
            <button
              onClick={() => setSelectedHomeBlogCat(null)}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all shrink-0 ${
                selectedHomeBlogCat === null 
                  ? 'bg-brand-500 text-white' 
                  : 'bg-white/5 text-slate-400 hover:bg-white/10'
              }`}
            >
              All Topics
            </button>
            {blogCategories.slice(0, 6).map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedHomeBlogCat(cat.name)}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all shrink-0 flex items-center gap-1 ${
                  selectedHomeBlogCat === cat.name 
                    ? 'bg-brand-500 text-white' 
                    : 'bg-white/5 text-slate-400 hover:bg-white/10'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Blog Header Card (Displays when no specific search is active, or matches criteria) */}
        {blogSearchQuery === '' && selectedHomeBlogCat === null && blogPosts.length > 0 && (
          <div 
            onClick={() => onNavigate('blog', { postSlug: blogPosts[0].slug })}
            className="group grid grid-cols-1 lg:grid-cols-12 gap-6 bg-gradient-to-br from-slate-950/85 to-indigo-950/20 border border-white/5 rounded-2xl overflow-hidden cursor-pointer hover:border-brand-500/25 transition-all p-5 shadow-2xl"
          >
            <div className="lg:col-span-7 aspect-video rounded-xl overflow-hidden relative">
              <img 
                src={blogPosts[0].coverImage} 
                alt={blogPosts[0].title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.01]" 
              />
              <span className="absolute top-4 left-4 bg-brand-500 text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-lg">
                FEATURED GUIDE • {blogPosts[0].category}
              </span>
            </div>
            
            <div className="lg:col-span-5 flex flex-col justify-between py-2 space-y-4">
              <div className="space-y-3">
                <div className="text-[10px] text-slate-500 font-mono flex items-center gap-2">
                  <span>{blogPosts[0].date}</span>
                  <span>•</span>
                  <span>{blogPosts[0].readTime}</span>
                </div>
                <h3 className="text-lg sm:text-xl font-black text-slate-100 group-hover:text-brand-500 transition-all leading-normal">
                  {blogPosts[0].title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed font-light">
                  {blogPosts[0].excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <img src={blogPosts[0].author.avatar} alt={blogPosts[0].author.name} className="w-6 h-6 rounded-full object-cover border border-white/10" />
                  <div>
                    <span className="text-[10px] font-bold text-slate-300 block leading-tight">{blogPosts[0].author.name}</span>
                    <span className="text-[9px] text-slate-550 block leading-none mt-0.5">{blogPosts[0].author.role}</span>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-brand-500 flex items-center gap-1">
                  Read Masterpiece <LucideIcon name="ArrowRight" size={11} className="transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Core dynamic guides grid */}
        {(() => {
          const displayedBlogs = blogPosts.filter(post => {
            const matchesSearch = post.title.toLowerCase().includes(blogSearchQuery.toLowerCase()) ||
                                  post.excerpt.toLowerCase().includes(blogSearchQuery.toLowerCase());
            const matchesCategory = selectedHomeBlogCat ? post.category === selectedHomeBlogCat : true;
            return matchesSearch && matchesCategory;
          });

          // Prune the featured post from the grid list if we are viewing general featured block above
          const itemsToRender = (blogSearchQuery === '' && selectedHomeBlogCat === null) 
            ? displayedBlogs.slice(1, 4) // Show next 3 posts
            : displayedBlogs.slice(0, 3); // Show match outputs

          if (itemsToRender.length === 0) {
            return (
              <div className="text-center py-10 border border-dashed border-white/5 rounded-2xl bg-white/5">
                <p className="text-xs text-slate-500 font-mono">No home blog previews matched your selected filters.</p>
              </div>
            );
          }

          return (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {itemsToRender.map((post) => (
                <div
                  key={post.id}
                  onClick={() => onNavigate('blog', { postSlug: post.slug })}
                  className="group rounded-2xl border border-white/5 bg-slate-950/40 overflow-hidden cursor-pointer hover:border-brand-500/35 transition-all duration-300 hover:scale-[1.01]"
                  id={`blog-card-${post.id}`}
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-slate-900 border-b border-white/5">
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 bg-brand-500 text-white rounded px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider">
                      {post.category}
                    </span>
                  </div>

                  <div className="p-5 space-y-2">
                    <div className="text-[10px] text-slate-500 font-mono font-medium flex items-center gap-2">
                      <span>{post.date}</span>
                      <span>•</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="text-sm font-bold text-slate-200 group-hover:text-brand-500 transition-colors line-clamp-2 leading-relaxed">
                      {post.title}
                    </h3>
                    <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed font-light">{post.excerpt}</p>
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-brand-500 mt-2">
                      Read Article <LucideIcon name="ArrowRight" size={10} />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          );
        })()}
      </section>

      {/* 6. FAQ Section */}
      <section className="space-y-8 max-w-4xl mx-auto" id="home-faq-section">
        <div className="text-center">
          <h2 className="text-2xl font-black text-slate-100">Frequently Asked Questions</h2>
          <p className="text-xs text-slate-400 mt-1.5 max-w-md mx-auto">Get clarifying answers about secure browser memories, local conversions, and tool behaviors.</p>
        </div>

        <div className="space-y-3 mt-8">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="rounded-2xl border border-white/5 bg-white/5 overflow-hidden transition-all"
              id={`faq-item-${index}`}
            >
              <button
                type="button"
                className="w-full text-left p-5 flex items-center justify-between text-sm font-semibold text-slate-200 hover:text-slate-100 transition-colors outline-none cursor-pointer select-none border-b border-transparent"
                onClick={() => toggleFaq(index)}
              >
                <span>{faq.question}</span>
                <span className={`text-slate-500 transition-transform duration-250 shrink-0 ${activeFaq === index ? 'rotate-180 text-brand-500' : ''}`}>
                  <LucideIcon name="ChevronDown" size={15} />
                </span>
              </button>
              {activeFaq === index && (
                <div className="px-5 pb-5 text-xs text-slate-400 leading-relaxed border-t border-white/5 pt-4.5 animate-fade-in font-light">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 7. Stats Footer Section matching Immersive UI Mockup */}
      <div className="w-full flex flex-col md:flex-row items-center justify-between border-t border-white/10 pt-10 gap-8" id="immersive-stats-footer">
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-12">
          <div className="flex flex-col text-center md:text-left">
            <span className="text-3xl font-black bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">1.2M+</span>
            <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1">Monthly Active Users</span>
          </div>
          <div className="flex flex-col text-center md:text-left">
            <span className="text-3xl font-black bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">4.9/5</span>
            <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1">User Satisfaction</span>
          </div>
          <div className="flex flex-col text-center md:text-left">
            <span className="text-3xl font-black text-brand-500">0ms</span>
            <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1">Server Latency</span>
          </div>
        </div>
        
        <div className="flex items-center gap-4 border border-white/5 bg-white/5 rounded-2xl p-3 px-5 shadow-inner">
          <div className="flex -space-x-3">
            <div className="w-9 h-9 rounded-full border-2 border-[#0F172A] bg-slate-750 flex items-center justify-center text-[10px] font-bold text-slate-300">JS</div>
            <div className="w-9 h-9 rounded-full border-2 border-[#0F172A] bg-slate-800 flex items-center justify-center text-[10px] font-bold text-slate-200">TS</div>
            <div className="w-9 h-9 rounded-full border-2 border-[#0F172A] bg-slate-700 flex items-center justify-center text-[10px] font-bold text-slate-100">R</div>
            <div className="w-9 h-9 rounded-full border-2 border-[#0F172A] bg-brand-500 flex items-center justify-center text-[10px] font-bold text-white shadow-md shadow-brand-500/20">+5k</div>
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-bold text-slate-200">Join our community</span>
            <span className="text-[10px] text-slate-500">Get notified about new tools daily</span>
          </div>
        </div>
      </div>

      {/* 8. Newsletter Signup Section WITH Premium Glassmorphism and custom brand accent */}
      <section className="relative rounded-2xl border border-white/10 bg-gradient-to-br from-brand-500/10 to-indigo-600/15 p-6 md:p-12 text-center max-w-4xl mx-auto overflow-hidden shadow-2xl backdrop-blur-md" id="newsletter-section">
        {/* Glow ambient design tags */}
        <div className="absolute -top-10 -left-10 w-28 h-28 rounded-full bg-brand-500/10 blur-xl pointer-events-none" />
        <div className="absolute -bottom-10 -right-10 w-28 h-28 rounded-full bg-indigo-505/10 blur-xl pointer-events-none" />

        <div className="p-3.5 bg-brand-500/15 border border-brand-500/25 text-brand-500 rounded-full w-fit mx-auto mb-5 animate-bounce shadow-inner">
          <LucideIcon name="Mail" size={24} />
        </div>

        <h2 className="text-2xl font-extrabold text-slate-100">Stay Ahead with Tools Updates</h2>
        <p className="mt-2.5 text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
          Be the first to learn about newly integrated browser-side scripts, security protocols, image calculators, and performance speedups. One email per month. Zero spam.
        </p>

        {newsletterSubscribed ? (
          <div className="mt-8 p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-2xl text-center flex items-center justify-center gap-2 max-w-sm mx-auto text-xs font-semibold animate-fade-in shadow-inner">
            <LucideIcon name="CheckCircle2" size={16} />
            Subscription confirmed! Welcome to ToolsNovaBook list.
          </div>
        ) : (
          <form onSubmit={handleNewsletterSubmit} className="mt-8 flex flex-col sm:flex-row gap-2.5 max-w-md mx-auto">
            <input
              type="email"
              required
              placeholder="Your email address (e.g. sara@example.com)"
              className="flex-1 rounded-xl bg-slate-950/80 border border-white/10 px-4.5 py-3 text-xs text-slate-200 focus:border-brand-500 focus:outline-none placeholder-slate-500 transition-all text-sm"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              id="newsletter-email-input"
            />
            <button
              type="submit"
              className="rounded-xl bg-gradient-to-r from-brand-500 to-indigo-600 hover:brightness-110 active:scale-95 px-5 py-2.5 text-xs text-white font-bold tracking-wide shadow-xl shadow-brand-500/10 transition-all flex items-center justify-center gap-1 cursor-pointer shrink-0"
              id="newsletter-btn-submit"
            >
              Subscribe List
            </button>
          </form>
        )}
      </section>

    </div>
  );
};
