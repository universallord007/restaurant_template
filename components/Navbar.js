"use client";
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Instagram, Menu, X, ArrowRight } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  // 1. Scroll Progress Logic (The Top Lime Line)
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'About', href: '#about' },
    { name: 'Pricing', href: '#pricing' },
  ];

  return (
    <>
      {/* Top Progress Bar - The "Next Level" Detail */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-gym-brand z-[110] origin-left"
        style={{ scaleX }}
      />

      <nav className={`fixed w-full z-[100] transition-all duration-500 ${
        scrolled 
          ? 'bg-gym-dark/95 backdrop-blur-xl py-3 border-b border-white/5' 
          : 'bg-transparent py-8'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          
          {/* Logo - Magnetic Effect Hover */}
          <Link href="/" className="group flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 bg-gym-brand flex items-center justify-center transform -skew-x-12 group-hover:rotate-180 transition-transform duration-700">
                <div className="w-5 h-5 bg-black rounded-full" />
              </div>
              <div className="absolute inset-0 bg-gym-brand/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <span className="text-white font-black text-2xl tracking-ultra-tight italic">
              IRON<span className="text-gym-brand">HAVEN</span>
            </span>
          </Link>
          
          {/* Desktop Links - Technical Styling */}
          <div className="hidden md:flex gap-12 items-center">
            {navLinks.map((link) => (
              <Link 
                key={link.name}
                href={link.href} 
                className="text-white/60 hover:text-gym-brand font-black uppercase italic text-xs tracking-[0.3em] transition-all relative group"
              >
                <span className="relative z-10">{link.name}</span>
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gym-brand transition-all group-hover:w-full" />
              </Link>
            ))}
            
            <div className="h-4 w-px bg-white/10 mx-2" />
            
            <a href="#" className="text-white/40 hover:text-gym-brand transition-all hover:scale-110">
              <Instagram size={18} />
            </a>
          </div>

          {/* CTA Group */}
          <div className="flex items-center gap-6">
            <a 
              href="https://wa.me/YOUR_NUMBER" 
              className="hidden sm:flex items-center gap-3 bg-gym-brand text-black px-8 py-3 font-black text-[10px] uppercase italic tracking-widest hover:bg-white transition-all shadow-glow transform -skew-x-12 group"
            >
              <span className="skew-x-12">Join The Elite</span>
              <ArrowRight size={14} className="skew-x-12 group-hover:translate-x-1 transition-transform" />
            </a>

            {/* Custom Animated Mobile Toggle */}
            <button 
              className="md:hidden flex flex-col gap-1.5 p-2"
              onClick={() => setIsOpen(!isOpen)}
            >
              <div className={`h-0.5 bg-white transition-all duration-300 ${isOpen ? 'w-8 rotate-45 translate-y-2' : 'w-8'}`} />
              <div className={`h-0.5 bg-gym-brand transition-all duration-300 ${isOpen ? 'opacity-0' : 'w-5'}`} />
              <div className={`h-0.5 bg-white transition-all duration-300 ${isOpen ? 'w-8 -rotate-45 -translate-y-2' : 'w-8'}`} />
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay - Re-engineered with Framer Motion */}
        <AnimatePresence>
          {isOpen && (
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-0 bg-gym-dark z-[-1] md:hidden flex flex-col p-12 justify-center"
            >
              {/* Background Large Text */}
              <div className="absolute top-20 left-0 text-[20vw] font-black text-white/[0.02] italic leading-none select-none">
                MENU
              </div>

              <div className="flex flex-col gap-8 relative z-10">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <Link 
                      href={link.href} 
                      onClick={() => setIsOpen(false)}
                      className="text-white text-5xl font-black italic uppercase flex items-center gap-4 hover:text-gym-brand transition-colors group"
                    >
                      <span className="text-gym-brand text-lg opacity-40">0{i+1}</span>
                      {link.name}
                    </Link>
                  </motion.div>
                ))}
                
                <motion.div 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  transition={{ delay: 0.5 }}
                  className="mt-12 pt-12 border-t border-white/5"
                >
                  <a 
                    href="https://wa.me/YOUR_NUMBER"
                    className="w-full bg-gym-brand text-black py-6 font-black uppercase italic text-2xl flex justify-center items-center gap-4"
                  >
                    Start Now <ArrowRight size={24} />
                  </a>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}