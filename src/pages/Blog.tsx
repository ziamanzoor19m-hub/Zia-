import React, { useState, useEffect, useRef } from 'react';
import { blogPosts, blogCategories } from '../blogData';
import { tools } from '../data';
import { LucideIcon } from '../components/LucideIcon';
import { BlogPost, Tool } from '../types';
import { MarkdownRenderer } from '../components/MarkdownRenderer';

interface BlogProps {
  initialPostSlug?: string;
  onSelectTool: (tool: Tool) => void;
  onNavigate: (page: string, params?: any) => void;
}

interface CommentItem {
  id: string;
  author: string;
  avatar: string;
  date: string;
  text: string;
}

export const Blog: React.FC<BlogProps> = ({ initialPostSlug, onSelectTool, onNavigate }) => {
  const [activePost, setActivePost] = useState<BlogPost | null>(null);
  
  // Archival and filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Social share indicators
  const [shareSuccess, setShareSuccess] = useState(false);

  // Scroll tracking for reading progress
  const [scrollProgress, setScrollProgress] = useState(0);

  // Comment interactive states
  const [comments, setComments] = useState<CommentItem[]>([
    {
      id: 'c-1',
      author: 'Alex Rivera',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80',
      date: 'May 21, 2026',
      text: 'This is the most detailed on-page explanation of browser-side sandboxes I have read in 2026. The technical setup of the compiler block has saved me hours of manual configuration!'
    },
    {
      id: 'c-2',
      author: 'Aiko Tanaka',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80',
      date: 'May 19, 2026',
      text: 'Thanks for putting local privacy at the center. I always check tools for cloud trackers first. ToolsNovaBook is definitely going on my browser bookmark bar.'
    }
  ]);
  const [commentName, setCommentName] = useState('');
  const [commentText, setCommentText] = useState('');

  // Accordion open tracker
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Active heading identifier (for Table of Contents highlights)
  const [activeHeadingId, setActiveHeadingId] = useState<string>('introduction');

  useEffect(() => {
    if (initialPostSlug) {
      const found = blogPosts.find(p => p.slug === initialPostSlug);
      if (found) {
        setActivePost(found);
        // Reset reading scroll coordinates/progress
        setScrollProgress(0);
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }
    } else {
      setActivePost(null);
    }
  }, [initialPostSlug]);

  // Listener for scroll progression & table of contents spy
  useEffect(() => {
    if (!activePost) return;

    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }

      // Check current visible heading sections for active marker
      const headingIds = activePost.tableOfContents?.map(item => item.id) || [];
      for (const id of headingIds) {
        const element = document.getElementById(id);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top >= 0 && rect.top <= 200) {
            setActiveHeadingId(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activePost]);

  const handleShare = () => {
    const pageUrl = window.location.href;
    navigator.clipboard.writeText(pageUrl);
    setShareSuccess(true);
    setTimeout(() => setShareSuccess(false), 2000);
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentName.trim() || !commentText.trim()) return;

    const newComment: CommentItem = {
      id: 'c-user-' + Date.now(),
      author: commentName.trim(),
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80', // default playful avatar
      date: 'Today',
      text: commentText.trim()
    };

    setComments([newComment, ...comments]);
    setCommentName('');
    setCommentText('');
  };

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex(openFaqIndex === idx ? null : idx);
  };

  // Archive Filter Logic
  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          post.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory ? post.category.toLowerCase() === selectedCategory.toLowerCase() : true;
    return matchesSearch && matchesCategory;
  });

  // Related posts selection (same category, or newest)
  const getRelatedPosts = (currPost: BlogPost) => {
    return blogPosts
      .filter(p => p.id !== currPost.id && (p.category === currPost.category || p.tags.some(t => currPost.tags.includes(t))))
      .slice(0, 3);
  };

  if (activePost) {
    const relatedPosts = getRelatedPosts(activePost);

    return (
      <div className="max-w-7xl mx-auto space-y-10 animate-fade-in relative px-4" id="blog-reading-root">
        
        {/* Schema markup script injection for strict local indexers */}
        <script type="application/ld+json">
          {activePost.schemaMarkup}
        </script>

        {/* 1. Header/Progress Tracker */}
        <div className="fixed top-0 left-0 w-full h-1 z-50 bg-slate-900/40">
          <div 
            className="h-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-indigo-500 transition-all duration-75"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>

        {/* Breadcrumbs Row */}
        <div className="flex items-center justify-between pt-4 pb-2 border-b border-slate-900">
          <button
            onClick={() => onNavigate('blog')}
            className="text-xs font-bold text-slate-400 hover:text-slate-100 transition-all flex items-center gap-1.5 cursor-pointer select-none group"
          >
            <LucideIcon name="ArrowLeft" size={13} className="transition-transform group-hover:-translate-x-1" />
            Back to Articles Archive
          </button>
          <div className="text-[10px] text-slate-500 font-mono">
            Reading progress: <span className="text-violet-400 font-bold">{Math.round(scrollProgress)}%</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Main Article Side */}
          <div className="lg:col-span-8 space-y-10">
            
            {/* Title Block Box */}
            <div className="space-y-4">
              <span className="inline-block bg-violet-600/10 text-violet-300 border border-violet-500/20 rounded px-2.5 py-1 text-xs font-medium uppercase tracking-wider font-mono">
                {activePost.category}
              </span>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-100 leading-tight tracking-tight">
                {activePost.title}
              </h1>
              
              {/* Meta indicators */}
              <div className="text-xs text-slate-500 font-mono flex flex-wrap items-center gap-4">
                <span className="flex items-center gap-1.5 text-slate-400">
                  <LucideIcon name="Calendar" size={12} /> {activePost.date}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1.5 text-slate-400">
                  <LucideIcon name="Clock" size={12} /> {activePost.readTime}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1 text-emerald-400">
                  <LucideIcon name="ShieldAlert" size={12} /> Privacy Guaranteed (Local Exec)
                </span>
              </div>
            </div>

            {/* Featured Hero Photo */}
            <div className="aspect-video w-full rounded-2xl overflow-hidden shadow-2xl bg-slate-950 border border-slate-900 relative group">
              <img
                src={activePost.coverImage}
                alt={activePost.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.01]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
            </div>

            {/* Render parsed contents */}
            <article className="prose prose-invert max-w-none pt-4" id="blog-content-body">
              <MarkdownRenderer content={activePost.content} />
            </article>

            {/* Dynamic Tags Box */}
            <div className="pt-6 border-t border-slate-900 flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono text-slate-500 uppercase tracking-widest mr-2">INDEXED UNDER:</span>
              {activePost.tags.map(t => (
                <span key={t} className="text-xs px-2.5 py-1 bg-slate-900/60 border border-slate-850 text-slate-400 rounded-lg hover:border-violet-500/20 transition-all cursor-pointer">
                  #{t}
                </span>
              ))}
            </div>

            {/* Accordion FAQ Area */}
            {activePost.faqs && activePost.faqs.length > 0 && (
              <div className="space-y-4 pt-8 border-t border-slate-905">
                <h3 className="text-lg font-bold text-slate-200 flex items-center gap-2 font-mono">
                  <LucideIcon name="HelpCircle" className="text-violet-400" size={18} /> Article FAQ & Checklists
                </h3>
                <div className="space-y-2.5">
                  {activePost.faqs.map((faq, fIdx) => (
                    <div 
                      key={fIdx} 
                      className="border border-slate-900 rounded-xl bg-slate-950/30 overflow-hidden transition-all duration-300"
                    >
                      <button
                        onClick={() => toggleFaq(fIdx)}
                        className="w-full flex items-center justify-between p-4 bg-slate-905/40 hover:bg-slate-900/30 transition-all text-left font-bold text-xs sm:text-sm text-slate-300"
                      >
                        <span>{faq.question}</span>
                        <LucideIcon 
                          name="ChevronDown" 
                          size={14} 
                          className={`text-slate-500 transition-transform ${openFaqIndex === fIdx ? 'rotate-180 text-violet-400' : ''}`} 
                        />
                      </button>
                      <div 
                        className={`transition-all duration-300 overflow-hidden ${openFaqIndex === fIdx ? 'max-h-40 border-t border-slate-900/40' : 'max-h-0'}`}
                      >
                        <p className="p-4 text-xs sm:text-sm text-slate-400 font-light leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Share action banner */}
            <div className="p-6 rounded-2xl border border-slate-900 bg-slate-950/40 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
              <div>
                <h4 className="text-sm font-bold text-slate-200">Share this guide with other creators</h4>
                <p className="text-xs text-slate-500 font-light">Copy the private URL to share insights on Instagram directly.</p>
              </div>
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  onClick={handleShare}
                  className="flex-1 sm:flex-none py-2 px-4 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-505 text-white text-xs font-bold transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer select-none"
                >
                  <LucideIcon name={shareSuccess ? "Check" : "Share2"} size={13} />
                  {shareSuccess ? "Link Copied!" : "Copy Link"}
                </button>
              </div>
            </div>

            {/* Dynamic Comment Section */}
            <div className="pt-8 border-t border-slate-900 space-y-6">
              <h3 className="text-lg font-bold text-slate-200 flex items-center gap-2">
                <LucideIcon name="MessageSquare" className="text-violet-400" size={18} /> Audience Discussions ({comments.length})
              </h3>

              {/* Add Comment and Submit */}
              <form onSubmit={handleAddComment} className="p-5 rounded-2xl border border-slate-900 bg-slate-950/20 space-y-3 shadow-inner">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Enter pseudonym name..."
                    value={commentName}
                    onChange={(e) => setCommentName(e.target.value)}
                    className="w-full bg-slate-955/80 border border-slate-850 rounded-xl px-3.5 py-2 text-xs text-slate-200 placeholder-slate-550 focus:outline-none focus:border-violet-500/50 transition-all font-medium"
                  />
                  <span className="text-[10px] text-slate-500 font-mono flex items-center gap-1.5 px-1">
                    <LucideIcon name="Lock" size={11} className="text-emerald-500" /> Fully decentralized anonymous post
                  </span>
                </div>
                <textarea
                  required
                  rows={3}
                  placeholder="Share your thoughts or debugging context..."
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  className="w-full bg-slate-955/80 border border-slate-850 rounded-xl px-3.5 py-2 text-xs text-slate-200 placeholder-slate-550 focus:outline-none focus:border-violet-500/50 transition-all font-light"
                />
                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="px-4 py-2 bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-violet-500/25 text-slate-100 rounded-xl text-xs font-bold font-mono transition-all flex items-center gap-1.5 cursor-pointer select-none"
                  >
                    Post Comment <LucideIcon name="Send" size={11} />
                  </button>
                </div>
              </form>

              {/* Comments Feed list */}
              <div className="space-y-4">
                {comments.map((comment) => (
                  <div 
                    key={comment.id} 
                    className="group p-4 rounded-xl border border-slate-900/60 bg-slate-950/30 space-y-2 flex gap-4 items-start transition-all hover:border-slate-850/40"
                  >
                    <img
                      src={comment.avatar}
                      alt={comment.author}
                      className="w-9 h-9 rounded-full object-cover border border-slate-800 shrink-0 shadow-md"
                    />
                    <div className="space-y-1 w-full">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-200 block">{comment.author}</span>
                        <span className="text-[10px] text-slate-550 font-mono block">{comment.date}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-light">
                        {comment.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Sticky Sidebar elements */}
          <aside className="lg:col-span-4 space-y-6">
            
            <div className="sticky top-24 space-y-6">
              
              {/* Author Descriptor Bio */}
              <div className="rounded-2xl border border-slate-900 bg-slate-955/40 p-5 space-y-4 shadow-xl">
                <span className="text-[9px] uppercase font-bold text-slate-500 tracking-widest block border-b border-slate-900 pb-2">About The Author</span>
                <div className="flex items-center gap-3">
                  <img
                    src={activePost.author.avatar}
                    alt={activePost.author.name}
                    className="w-12 h-12 rounded-full object-cover border border-slate-850 shadow-md"
                  />
                  <div>
                    <h5 className="text-xs font-extrabold text-slate-200">{activePost.author.name}</h5>
                    <p className="text-[10px] text-slate-450 mt-0.5">{activePost.author.role}</p>
                  </div>
                </div>
                <p className="text-[11px] text-slate-400 font-light leading-relaxed">
                  Elena and Sarah are technical writers building open browser utilities, configuring offline algorithms, and studying developer metrics.
                </p>
              </div>

              {/* Table of Contents interactive link spy */}
              {activePost.tableOfContents && activePost.tableOfContents.length > 0 && (
                <div className="rounded-2xl border border-slate-900 bg-slate-955/40 p-5 space-y-3.5 shadow-xl">
                  <span className="text-[9px] uppercase font-bold text-slate-500 tracking-widest block border-b border-slate-900 pb-2">Table of Contents</span>
                  <nav className="flex flex-col gap-2.5">
                    {activePost.tableOfContents.map((toc) => {
                      const isActive = activeHeadingId === toc.id;
                      return (
                        <a
                          key={toc.id}
                          href={`#${toc.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            document.getElementById(toc.id)?.scrollIntoView({ behavior: 'smooth' });
                            setActiveHeadingId(toc.id);
                          }}
                          className={`text-xs text-left transition-all duration-300 font-medium pl-2.5 border-l-2 ${
                            isActive 
                              ? 'text-violet-400 border-violet-500 font-bold ml-1' 
                              : 'text-slate-450 border-slate-900 hover:text-slate-200 hover:border-slate-800'
                          }`}
                        >
                          {toc.text}
                        </a>
                      );
                    })}
                  </nav>
                </div>
              )}

              {/* Related Articles Selector panel */}
              {relatedPosts.length > 0 && (
                <div className="rounded-2xl border border-slate-900 bg-slate-955/40 p-5 space-y-3.5 shadow-xl">
                  <span className="text-[9px] uppercase font-bold text-slate-500 tracking-widest block border-b border-slate-900 pb-2">Related Articles</span>
                  <div className="space-y-3 text-left">
                    {relatedPosts.map(p => (
                      <div
                        key={p.id}
                        onClick={() => onNavigate('blog', { postSlug: p.slug })}
                        className="group flex gap-3 cursor-pointer items-start"
                      >
                        <img 
                          src={p.coverImage} 
                          alt={p.title} 
                          className="w-14 h-10 object-cover rounded-lg border border-slate-850 transition-all group-hover:border-violet-500/30"
                        />
                        <div className="min-w-0 flex-1">
                          <h6 className="text-xs font-bold text-slate-300 group-hover:text-violet-400 transition-all leading-normal line-clamp-2">{p.title}</h6>
                          <span className="text-[9px] text-slate-550 font-mono mt-0.5 block">{p.readTime}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Side Launch Related Utilities */}
              <div className="rounded-2xl border border-slate-900 bg-slate-955/40 p-5 space-y-3.5 shadow-xl">
                <span className="text-[9px] uppercase font-bold text-slate-500 tracking-widest block border-b border-slate-900 pb-2">Launch AI Creator Tools</span>
                <div className="space-y-2">
                  {tools.slice(0, 3).map(t => (
                    <div
                      key={t.id}
                      onClick={() => onSelectTool(t)}
                      className="group flex items-center justify-between p-2 rounded-xl bg-slate-900 hover:bg-slate-850/30 border border-slate-850 hover:border-violet-500/20 cursor-pointer transition-all"
                    >
                      <div className="flex items-center gap-2 truncate">
                        <LucideIcon name={t.iconName} className="text-violet-400 shrink-0" size={13} />
                        <span className="text-[11px] font-bold text-slate-350 truncate">{t.name}</span>
                      </div>
                      <span className="text-[9px] text-violet-500 shrink-0 font-bold uppercase group-hover:underline">Start →</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Newsletter subscription widget */}
              <div className="rounded-2xl border border-slate-900 bg-slate-955/40 p-5 space-y-3 shadow-xl">
                <span className="text-[10px] uppercase font-bold text-slate-500 tracking-widest block border-b border-slate-900 pb-2">Creators Newsletter</span>
                <p className="text-[11px] text-slate-450 leading-relaxed font-light">Join 24,000+ YouTubers, web developers, and freelancers receiving direct hacks every Sunday.</p>
                <div className="space-y-2 pt-1">
                  <input
                    type="email"
                    required
                    placeholder="Enter creator email..."
                    className="w-full bg-slate-905 border border-slate-850 rounded-xl px-3 py-2 text-xs text-slate-200 placeholder-slate-550 focus:outline-none focus:border-violet-500/50"
                  />
                  <button
                    onClick={() => {
                      alert('Thank you for subscribing to Creator Insights! Weekly newsletters are headed your way.');
                    }}
                    className="w-full py-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-550 hover:to-indigo-550 text-white rounded-xl text-xs font-bold transition-all shadow cursor-pointer text-center block"
                  >
                    Subscribe Weekly
                  </button>
                </div>
              </div>

            </div>

          </aside>

        </div>

      </div>
    );
  }

  // General Blog Archive List View
  return (
    <div className="space-y-8 animate-fade-in px-4 max-w-7xl mx-auto" id="blog-archive-root">
      
      {/* Title block */}
      <div className="space-y-1 text-center sm:text-left">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-none bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
          Knowledge Blog Tutorials
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 font-light max-w-2xl leading-relaxed">
          Level up with 11 specialized categories! Discover low latency gaming tweaks, search triggers, code layouts, and local-first browser converters.
        </p>
      </div>

      {/* Categories Horizontal Carousel */}
      <div className="space-y-2">
        <span className="text-[10px] text-slate-500 font-mono tracking-widest uppercase block text-center sm:text-left">filter categories:</span>
        <div className="flex gap-2 overflow-x-auto pb-3 scrollbar-none snap-x select-none scrolling-touch -mx-4 px-4 sm:mx-0 sm:px-0">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`snap-start shrink-0 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer border flex items-center gap-1.5 ${
              selectedCategory === null 
                ? 'bg-violet-600 text-white border-violet-500 shadow-md' 
                : 'bg-slate-950/60 border-slate-900 text-slate-400 hover:border-slate-800'
            }`}
          >
            All Categories ({blogPosts.length})
          </button>
          {blogCategories.map(cat => {
            const isCatActive = selectedCategory?.toLowerCase() === cat.id.toLowerCase();
            const matchingCount = blogPosts.filter(p => p.category.toLowerCase() === cat.name.toLowerCase()).length;
            
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.name)}
                className={`snap-start shrink-0 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer border flex items-center gap-1.5 ${
                  isCatActive 
                    ? 'bg-violet-600 text-white border-violet-500 shadow-md' 
                    : 'bg-slate-950/60 border-slate-900 text-slate-400 hover:border-slate-800'
                }`}
              >
                <LucideIcon name={cat.icon as any} size={13} className={isCatActive ? 'text-white' : 'text-violet-400'} />
                {cat.name} ({matchingCount})
              </button>
            );
          })}
        </div>
      </div>

      {/* Filter and Search Bar Row */}
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between pb-2">
        <div className="relative w-full sm:max-w-md">
          <LucideIcon name="Search" size={14} className="absolute left-3.5 top-3 text-slate-400" />
          <input
            type="text"
            placeholder="Search blogs, tags, or core technologies..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-950/60 border border-slate-900 rounded-xl pl-9.5 pr-4 py-2.5 text-xs text-slate-200 placeholder-slate-550 focus:outline-none focus:border-violet-500/50 transition-all font-light shadow-inner"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-3 text-[10px] font-mono hover:text-white text-slate-400 cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>
        <div className="text-[10px] text-slate-500 font-mono text-center sm:text-right shrink-0">
          Showing <span className="text-violet-400 font-bold">{filteredPosts.length}</span> of {blogPosts.length} available articles
        </div>
      </div>

      {/* Main Grid View */}
      {filteredPosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post, pIdx) => (
            <div
              key={post.id}
              onClick={() => onNavigate('blog', { postSlug: post.slug })}
              className="group flex flex-col justify-between h-full rounded-2xl border border-slate-900 bg-slate-955/20 overflow-hidden cursor-pointer hover:border-violet-500/30 transition-all duration-350 hover:scale-[1.01] shadow-xl"
              id={`blog-grid-card-${post.id}`}
            >
              {/* Photo top */}
              <div className="relative aspect-video w-full overflow-hidden bg-slate-900/40 border-b border-slate-900/60">
                <img
                  src={post.coverImage}
                  alt={post.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 bg-violet-600/90 backdrop-blur-sm text-white rounded-lg px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider font-mono">
                  {post.category}
                </span>
              </div>

              {/* Text central */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <div className="text-[10px] text-slate-450 font-mono flex items-center gap-2">
                    <span className="flex items-center gap-1"><LucideIcon name="Calendar" size={10} /> {post.date}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1"><LucideIcon name="Clock" size={10} /> {post.readTime}</span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-200 group-hover:text-violet-350 transition-colors line-clamp-2 leading-relaxed tracking-wide">
                    {post.title}
                  </h3>
                  <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed font-light">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-2 flex items-center justify-between border-t border-slate-900/50">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-violet-400 group-hover:text-violet-300 transition-colors uppercase tracking-widest font-mono">
                    Read Article <LucideIcon name="ArrowRight" size={11} className="transition-transform group-hover:translate-x-1" />
                  </span>
                  <div className="flex items-center gap-1.5">
                    <img 
                      src={post.author.avatar} 
                      alt={post.author.name} 
                      className="w-5 h-5 rounded-full object-cover border border-slate-850"
                    />
                    <span className="text-[10px] text-slate-500 font-mono">{post.author.name.split(' ')[0]}</span>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>
      ) : (
        <div className="text-center p-12 border border-dashed border-slate-900 rounded-2xl bg-slate-950/20 space-y-3">
          <LucideIcon name="XCircle" className="text-slate-500 mx-auto" size={32} />
          <h4 className="text-sm font-semibold text-slate-300">No matching guides found</h4>
          <p className="text-xs text-slate-500 font-light max-w-sm mx-auto">Try matching simple keyword elements like "SEO", "React", "gaming setup", or choose another category folder.</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory(null);
            }}
            className="px-4 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs rounded-xl font-bold cursor-pointer transition-all border border-slate-850"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Featured Resources cards section at the bottom */}
      <div className="pt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-slate-905">
        <div className="p-6 rounded-2xl border border-slate-900 bg-gradient-to-br from-violet-950/10 to-indigo-950/10 space-y-2 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-violet-500/5 rounded-full blur-2xl transform translate-x-10 -translate-y-10 group-hover:scale-110 transition-transform" />
          <span className="text-[9px] uppercase font-bold text-violet-400 font-mono tracking-widest block">CREATOR TIPS</span>
          <h4 className="text-sm font-bold text-slate-100">Bypassing Midjourney Version 6 Errors</h4>
          <p className="text-xs text-slate-450 font-light leading-relaxed">Combine aspect boundaries, styling seeds, and detailed camera parameters to generate flawless client compositions natively.</p>
        </div>
        <div className="p-6 rounded-2xl border border-slate-900 bg-gradient-to-br from-indigo-950/10 to-emerald-950/10 space-y-2 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl transform translate-x-10 -translate-y-10 group-hover:scale-110 transition-transform" />
          <span className="text-[9px] uppercase font-bold text-emerald-400 font-mono tracking-widest block">FREE RESOURCES</span>
          <h4 className="text-sm font-bold text-slate-100">Tailwind CSS Variable Swaps Table</h4>
          <p className="text-xs text-slate-450 font-light leading-relaxed">Download our zero-dependency layout guides to quickly optimize responsive typography sizing on low bandwidth mobile screens.</p>
        </div>
      </div>

    </div>
  );
};
