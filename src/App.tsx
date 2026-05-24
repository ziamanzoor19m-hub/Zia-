import { useState, useEffect } from 'react';
import { tools, categories } from './data';
import { Tool } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Categories } from './pages/Categories';
import { Blog } from './pages/Blog';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Privacy } from './pages/Privacy';
import { Terms } from './pages/Terms';
import { ToolContainer } from './pages/ToolContainer';

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [currentTool, setCurrentTool] = useState<Tool | null>(null);
  
  // Navigation states
  const [initialCategoryId, setInitialCategoryId] = useState<string | undefined>(undefined);
  const [initialPostSlug, setInitialPostSlug] = useState<string | undefined>(undefined);
  
  // Theme state
  const [isDark, setIsDark] = useState<boolean>(true);

  // Synchronize top margins inside browser frames
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage, currentTool]);

  const handleNavigate = (page: string, params?: any) => {
    setInitialCategoryId(undefined);
    setInitialPostSlug(undefined);
    
    if (page === 'categories') {
      if (params?.categoryId) {
        setInitialCategoryId(params.categoryId);
      }
    } else if (page === 'blog') {
      if (params?.postSlug) {
        setInitialPostSlug(params.postSlug);
      }
    }

    setCurrentPage(page);
    setCurrentTool(null);
  };

  const handleSelectTool = (tool: Tool) => {
    setCurrentTool(tool);
    setCurrentPage('tool');
  };

  const handleThemeToggle = () => {
    setIsDark(!isDark);
  };

  const renderActivePage = () => {
    if (currentPage === 'tool' && currentTool) {
      return (
        <ToolContainer
          tool={currentTool}
          onSelectTool={handleSelectTool}
          onNavigate={handleNavigate}
        />
      );
    }

    switch (currentPage) {
      case 'home':
        return <Home onSelectTool={handleSelectTool} onNavigate={handleNavigate} />;
      case 'categories':
        return <Categories initialCategoryId={initialCategoryId} onSelectTool={handleSelectTool} />;
      case 'blog':
        return (
          <Blog
            initialPostSlug={initialPostSlug}
            onSelectTool={handleSelectTool}
            onNavigate={handleNavigate}
          />
        );
      case 'about':
        return <About />;
      case 'contact':
        return <Contact />;
      case 'privacy':
        return <Privacy />;
      case 'terms':
        return <Terms />;
      default:
        return <Home onSelectTool={handleSelectTool} onNavigate={handleNavigate} />;
    }
  };

  // Color mappings based on dynamic light/dark selection
  const outerBgClass = isDark ? 'bg-[#0F172A] text-[#F8FAFC]' : 'bg-slate-50 text-slate-900';

  return (
    <div className={`min-h-screen flex flex-col font-sans transition-colors duration-200 ${outerBgClass}`} id="master-app-grid">
      
      {/* 1. Frosted Navigation Header */}
      <Navbar
        currentPage={currentPage}
        isDark={isDark}
        onThemeToggle={handleThemeToggle}
        onNavigate={handleNavigate}
        onSelectTool={handleSelectTool}
      />

      {/* 2. Primary Layout Grid */}
      <main className="flex-grow mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-12" id="master-pages-grid">
        {renderActivePage()}
      </main>

      {/* 3. Site Navigation Footnotes Footer */}
      <Footer
        onNavigate={handleNavigate}
        onSelectTool={handleSelectTool}
      />

    </div>
  );
}
