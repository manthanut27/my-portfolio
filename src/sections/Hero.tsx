import React, { useEffect, useState } from 'react';
import SculptureHero from '@/components/ui/liquid-sculpture-hero';
import { useLiveAge } from '../hooks/useLiveAge';
import { Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface HeroProps {
  hiringManagerMode?: boolean;
}

export const Hero: React.FC<HeroProps> = () => {
  const age = useLiveAge();
  const [showScrollIndicator, setShowScrollIndicator] = useState(true);
  const [isMobileDevice, setIsMobileDevice] = useState(false);

  // Detect mobile device for performance optimization
  useEffect(() => {
    const checkMobile = () => {
      setIsMobileDevice(window.innerWidth < 768 || window.matchMedia?.('(pointer: coarse)')?.matches);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Monitor scroll for indicator hiding
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setShowScrollIndicator(false);
      } else {
        setShowScrollIndicator(true);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="hero" className="relative w-full min-h-[540px] bg-slate-50 overflow-hidden">
      {/* Top Floating Status Badges (Building FitMirror, Age) */}
      <div className="absolute top-18 sm:top-24 left-4 sm:left-8 md:left-12 z-20 flex flex-wrap items-center gap-2 sm:gap-3 pointer-events-auto max-w-[calc(100vw-2rem)]">
        <span className="inline-flex items-center gap-2 bg-slate-900 text-white text-[11px] sm:text-xs font-mono font-medium px-3 py-1.5 rounded-full border border-slate-800 shadow-sm shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
          <span>Building FitMirror</span>
        </span>

        <span className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-sm text-slate-700 text-[11px] sm:text-xs font-mono px-3 py-1.5 rounded-full border border-slate-200/80 shadow-sm shrink-0">
          <Calendar className="w-3.5 h-3.5 text-slate-500" />
          <span>Age <strong className="text-slate-900 font-semibold tabular-nums">{age}</strong></span>
        </span>
      </div>

      {/* Interactive Liquid Sculpture Hero */}
      <SculptureHero
        showNav={false}
        brand="Manthan Utekar"
        eyebrow="manthanut · Full-Stack Engineer · Mumbai, India"
        headline={"Manthan Utekar.\nSystems that scale."}
        headlineAccent="Systems that scale."
        body="Portfolio of Manthan Utekar (manthanut) — Full-Stack Developer building high-performance web applications, resilient backend architectures, and reactive interfaces with React, Node.js, TypeScript, and Supabase."
        primaryCta={{ label: "View Selected Work", href: "#projects" }}
        secondaryCta={{ label: "Download Resume", href: "/resume.pdf" }}
        backdropText="MANTHAN"
        imageAlt="Interactive 3D liquid particle sculpture in Manthan Utekar (manthanut) portfolio"
        loadFonts={false}
        background="#f8fafc"
        darkBackground="#0f172a"
        textColor="#0f172a"
        accentColor="#fe6334"
        height="max(100vh, 540px)"
        className="pt-16 sm:pt-20"
        mobileSculptureScale={0.85}
        sculptureY={isMobileDevice ? -6 : 0}
        interactive={true}
        particleDensity={isMobileDevice ? 0.6 : 1}
        showCredit={false}
      />

      {/* Down Scroll Indicator */}
      <AnimatePresence>
        {showScrollIndicator && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 1.2, duration: 0.5 }}
            className="hidden xl:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-slate-500 font-mono text-[10px] tracking-widest uppercase font-bold pointer-events-none z-20"
          >
            <span>SCROLL</span>
            <div className="w-[1px] h-10 bg-slate-300 relative overflow-hidden">
              <div className="absolute w-full h-3 bg-brand-orange animate-scroll-indicator" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Hero;
