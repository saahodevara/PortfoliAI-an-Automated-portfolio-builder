import React, { useState, useEffect } from 'react';
import { PortfolioData } from '../types';
import { Menu, X, Palette, Zap, Code } from 'lucide-react';
import { TEMPLATE_COMPONENTS, TEMPLATE_ID_MAP } from './templates';
import { getTemplateManifest } from '../src/templates';
import { usePortfolioDataMerged } from '../hooks/usePortfolioDataMerged';

interface PortfolioViewProps {
  data: PortfolioData;
  category?: string;
  isPreview?: boolean;
}

const PortfolioView: React.FC<PortfolioViewProps> = ({ data, category = 'Developer', isPreview = false }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Hook into the polymorphic data merger
  // This ensures preview always looks good with dummy data if fields are empty
  const mergedData = usePortfolioDataMerged(data);

  useEffect(() => {
    const handleScroll = () => {
      if (isPreview) {
        const container = document.getElementById('preview-container');
        if (container) setIsScrolled(container.scrollTop > 50);
      } else {
        setIsScrolled(window.scrollY > 50);
      }
    };

    if (isPreview) {
      const container = document.getElementById('preview-container');
      container?.addEventListener('scroll', handleScroll);
      return () => container?.removeEventListener('scroll', handleScroll);
    } else {
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, [isPreview]);

  const getThemeStyles = () => {
    switch (category) {
      case 'Designer':
        return {
          container: "bg-[#050505] font-sans selection:bg-pink-500/30",
          header: "text-center animate-in fade-in zoom-in duration-1000",
          card: "group bg-white/5 border border-white/10 rounded-[2rem] overflow-hidden hover:scale-[1.01] transition-all duration-500",
          accent: "text-pink-400",
          button: "bg-pink-500 text-white hover:bg-pink-400",
          icon: <Palette className="w-4 h-4" />,
          nav: "glass-panel"
        };
      case 'Marketing':
        return {
          container: "bg-slate-950 font-sans selection:bg-orange-500/30",
          header: "text-left animate-in slide-in-from-left-20 duration-700",
          card: "group bg-slate-900 border border-slate-800 rounded-2xl hover:-translate-y-1 transition-all duration-300",
          accent: "text-orange-400",
          button: "bg-orange-500 text-white hover:bg-orange-400",
          icon: <Zap className="w-4 h-4" />,
          nav: "bg-slate-950/80 backdrop-blur-md border-b border-slate-800"
        };
      case 'Luxury':
        return {
          container: "bg-[#080808] font-sans selection:bg-[#8E44AD]/30",
          header: "text-center",
          card: "group bg-[#111] border-none rounded-none overflow-hidden",
          accent: "text-white font-fancy",
          button: "bg-white text-black hover:bg-slate-200 rounded-none tracking-[0.2em]",
          icon: <Palette className="w-4 h-4 text-[#8E44AD]" />,
          nav: "bg-black/80 backdrop-blur-xl border-b border-white/5"
        };
      default:
        return {
          container: "bg-[#050505] font-sans text-slate-200 selection:bg-white/20",
          header: "text-left animate-in slide-in-from-bottom-10 duration-500",
          card: "group bg-[#0a0a0a] border border-white/10 hover:border-white/30 transition-all rounded-xl relative",
          accent: "text-white",
          button: "bg-white text-black hover:bg-slate-200",
          icon: <Code className="w-4 h-4" />,
          nav: "glass-panel border-b border-white/5"
        };
    }
  };

  const theme = getThemeStyles();
  const SelectedTemplate = TEMPLATE_COMPONENTS[category] || TEMPLATE_COMPONENTS['Developer'];

  // POLYMORPHIC ARCHITECTURE INTEGRATION
  // If the selected template exists in the new Registry, render its specific self-contained Component instead
  const polymorphicManifest = data.templateId ? getTemplateManifest(data.templateId) : null;
  if (polymorphicManifest) {
    const PolymorphicComponent = polymorphicManifest.Component;
    return (
      <div className={isPreview ? "w-full min-h-full" : "w-full min-h-screen"}>
        <PolymorphicComponent 
          data={mergedData} 
          config={mergedData.templateConfig || polymorphicManifest.defaultConfig} 
        />
      </div>
    );
  }

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Work', href: '#work' },
    { name: 'Experience', href: '#experience' },
  ];

  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isPreview) {
      document.getElementById('preview-container')?.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navPositionClass = isPreview ? 'sticky top-0 mb-[-80px]' : 'fixed top-0 left-0 right-0';

  return (
    <div className={`w-full min-h-screen pb-24 ${theme.container} transition-colors duration-1000 scroll-smooth relative`}>
      {category === 'Developer' && <div className="absolute inset-0 z-0 bg-grid opacity-50 fixed pointer-events-none" />}
      {category === 'Luxury' && <div className="absolute inset-0 z-0 bg-gradient-to-b from-purple-900/10 to-transparent fixed pointer-events-none" />}

      <nav className={`${navPositionClass} z-[120] transition-all duration-500 ${isScrolled ? 'py-4' : 'py-8'}`}>
        <div className={`max-w-6xl mx-auto px-6 flex items-center justify-between transition-all duration-300 ${isScrolled ? 'bg-black/60 backdrop-blur-xl border border-white/10 rounded-full py-3 px-6' : ''}`}>
          <a href="#" onClick={scrollToTop} className="text-lg font-bold tracking-tight flex items-center gap-2 text-white">
            <span className={category === 'Luxury' ? 'font-fancy text-2xl italic tracking-tight' : ''}>
              {data.name?.split(' ')[0] || 'Portfolio'}
            </span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <a key={link.name} href={link.href} className="text-[10px] font-mono uppercase tracking-widest text-slate-400 hover:text-white transition-all">
                {link.name}
              </a>
            ))}
            <a href="#contact" className={`px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all ${theme.button}`}>
              Contact
            </a>
          </div>

          <button className="md:hidden p-2 text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="absolute top-full left-4 right-4 mt-2 bg-[#111] border border-white/10 rounded-2xl p-4 flex flex-col gap-4 shadow-2xl">
            {navLinks.map(link => (
              <a key={link.name} href={link.href} onClick={() => setMobileMenuOpen(false)} className="text-center py-2 text-xs font-mono uppercase text-slate-400 hover:text-white hover:bg-white/5 rounded-lg">
                {link.name}
              </a>
            ))}
          </div>
        )}
      </nav>

      <SelectedTemplate
        data={mergedData} // Ensure legacy templates also get the benefit of merged data
        theme={theme}
        isScrolled={isScrolled}
        scrollToTop={scrollToTop}
        isDark={true}
      />
    </div>
  );
};

export default PortfolioView;
