import React from 'react';
import { motion } from 'framer-motion';
import type { AIWebsiteConfig, Section } from '../types/ai';
import { Sparkles, Palette, Zap, Monitor, Code, Rocket, Moon, Terminal, Leaf, ArrowRight, Quote, Star, Users, CheckCircle, Info } from 'lucide-react';

interface RendererProps {
  config: AIWebsiteConfig;
}

const icons = {
  sparkles: Sparkles,
  palette: Palette,
  zap: Zap,
  monitor: Monitor,
  code: Code,
  rocket: Rocket,
  moon: Moon,
  terminal: Terminal,
  leaf: Leaf
};

const SmartImage = ({ src, alt, className, style }: { src: string, alt: string, className?: string, style?: React.CSSProperties }) => {
  const [currentSrc, setCurrentSrc] = React.useState(src);
  const [hasError, setHasError] = React.useState(false);

  React.useEffect(() => {
    setCurrentSrc(src);
    setHasError(false);
  }, [src]);

  const handleError = () => {
    if (!hasError) {
      setHasError(true);
      const keywords = alt.split(' ').slice(0, 2).join(',') || 'abstract,technology';
      setCurrentSrc(`https://loremflickr.com/800/600/${keywords}?lock=${Math.random()}`);
    }
  };

  return (
    <img 
      src={currentSrc} 
      alt={alt} 
      className={className} 
      style={style}
      onError={handleError}
    />
  );
};

// --- Section Components ---

const FeaturesSection = ({ items, theme }: { items: any[], theme: any }) => (
  <section className="p-12 md:p-20">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {items.map((feature, idx) => {
        const Icon = icons[feature.icon as keyof typeof icons] || Sparkles;
        return (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="group rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm overflow-hidden hover:border-white/20 transition-colors"
          >
            <div className="h-48 overflow-hidden relative">
              <SmartImage 
                src={feature.image} 
                alt={feature.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white">
                <Icon size={24} style={{ color: theme.secondary }} />
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="opacity-70 text-sm leading-relaxed">{feature.description}</p>
            </div>
          </motion.div>
        );
      })}
    </div>
  </section>
);

const TestimonialsSection = ({ items, theme }: { items: any[], theme: any }) => (
  <section className="p-12 md:p-20 bg-black/5">
    <h2 className="text-3xl font-bold mb-12 text-center">What People Say</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
      {items.map((item, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: idx * 0.1 }}
          className="p-8 rounded-2xl border border-white/10 bg-white/5 relative"
        >
          <Quote size={40} className="absolute top-6 right-6 opacity-10" />
          <p className="text-lg italic mb-6 opacity-90 leading-relaxed">"{item.quote}"</p>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-white/20 to-white/5 flex items-center justify-center font-bold">
              {item.author[0]}
            </div>
            <div>
              <div className="font-bold">{item.author}</div>
              <div className="text-xs opacity-60 uppercase tracking-wider">{item.role}</div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  </section>
);

const StatsSection = ({ items, theme }: { items: any[], theme: any }) => (
  <section className="p-12 border-y border-white/5 bg-white/5">
    <div className="max-w-6xl mx-auto flex flex-wrap justify-around gap-12">
      {items.map((item, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="text-5xl md:text-6xl font-black mb-2" style={{ color: theme.primary }}>
            {item.value}
          </div>
          <div className="text-sm uppercase tracking-widest opacity-60 font-medium">
            {item.label}
          </div>
        </motion.div>
      ))}
    </div>
  </section>
);

const AboutSection = ({ title, description, image, theme }: { title: string, description: string, image?: string, theme: any }) => (
  <section className="p-12 md:p-20 max-w-7xl mx-auto">
    <div className="flex flex-col md:flex-row items-center gap-12 md:gap-20">
      <motion.div 
        className="flex-1"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl font-bold mb-6">{title}</h2>
        <p className="text-lg opacity-80 leading-relaxed whitespace-pre-line">{description}</p>
        <button className="mt-8 text-sm font-bold border-b border-current pb-1 hover:opacity-70 transition-opacity">
          Read Our Story
        </button>
      </motion.div>
      {image && (
        <motion.div 
          className="flex-1 w-full"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="relative aspect-square rounded-full overflow-hidden border-4 border-white/10">
             <SmartImage 
              src={image} 
              alt={title}
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>
      )}
    </div>
  </section>
);

// --- Main Renderer ---

export const Renderer: React.FC<RendererProps> = ({ config }) => {
  const { theme, content, layout } = config;

  const containerStyle = {
    backgroundColor: theme.background,
    color: theme.text,
    fontFamily: theme.font.replace(/'/g, ''),
  };

  const isDark = theme.background === '#000000' || theme.background === '#0b0e14' || theme.background.startsWith('#1');

  const renderSection = (section: Section, index: number) => {
    switch (section.type) {
      case 'features':
        return <FeaturesSection key={index} items={section.items} theme={theme} />;
      case 'testimonials':
        return <TestimonialsSection key={index} items={section.items} theme={theme} />;
      case 'stats':
        return <StatsSection key={index} items={section.items} theme={theme} />;
      case 'about':
        return <AboutSection key={index} title={section.title} description={section.description} image={section.image} theme={theme} />;
      default:
        return null;
    }
  };

  return (
    <div style={containerStyle} className="h-full w-full overflow-y-auto custom-scrollbar relative scroll-smooth">
      {/* Navigation Mock */}
      <nav className="p-6 flex justify-between items-center border-b border-white/10 relative z-10">
        <div className="font-bold text-xl" style={{ color: theme.primary }}>
          {content.hero.title.split(' ')[1] || 'Brand'}
        </div>
        <div className="flex gap-4 text-sm opacity-70">
          <span>Work</span>
          <span>About</span>
          <span>Contact</span>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative overflow-hidden min-h-[60vh] flex items-center">
        {/* Background Image for Centered Layout */}
        {layout === 'centered' && (
          <div className="absolute inset-0 z-0">
            <SmartImage 
              src={content.hero.image} 
              alt="Hero Background" 
              className="w-full h-full object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-current opacity-80" style={{ color: theme.background }} />
          </div>
        )}

        <motion.header 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className={`relative z-10 p-12 md:p-20 flex flex-col md:flex-row gap-12 items-center w-full ${layout === 'centered' ? 'text-center justify-center' : ''}`}
        >
          <div className={`flex-1 ${layout === 'centered' ? 'max-w-3xl' : ''}`}>
            <h1 
              className="text-5xl md:text-7xl font-bold mb-6 leading-tight tracking-tight"
              style={{ color: theme.primary }}
            >
              {content.hero.title}
            </h1>
            <p className="text-xl opacity-80 mb-8 max-w-xl leading-relaxed">
              {content.hero.subtitle}
            </p>
            <button 
              className={`px-8 py-4 rounded-full font-medium flex items-center gap-2 transition-transform hover:scale-105 active:scale-95 text-lg ${layout === 'centered' ? 'mx-auto' : ''}`}
              style={{ backgroundColor: theme.primary, color: isDark ? 'white' : 'white' }}
            >
              {content.hero.cta} <ArrowRight size={20} />
            </button>
          </div>

          {/* Hero Image for Split/Bento Layouts */}
          {layout !== 'centered' && (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="flex-1 w-full"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-video md:aspect-square">
                <SmartImage 
                  src={content.hero.image} 
                  alt="Hero Visual" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-2xl" />
              </div>
            </motion.div>
          )}
        </motion.header>
      </div>

      {/* Dynamic Sections */}
      <div className="flex flex-col gap-0">
        {content.sections.map((section, idx) => renderSection(section, idx))}
      </div>

      {/* Footer */}
      <footer className="p-12 text-center opacity-40 text-sm mt-auto border-t border-white/10">
        Generated by Vibe-to-App • {new Date().getFullYear()}
      </footer>
    </div>
  );
};
