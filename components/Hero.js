"use client";
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-gym-dark">
      
      {/* 1. Cinematic Background Layer */}
      <motion.div 
        initial={{ scale: 1.2 }}
        animate={{ scale: 1 }}
        transition={{ duration: 10, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <img 
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070" 
          className="w-full h-full object-cover opacity-40 grayscale"
          alt="Gym Background"
        />
        {/* Professional Color Grade Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-gym-dark/40 via-gym-dark/20 to-gym-dark" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(10,10,11,0.8)_100%)]" />
      </motion.div>

      {/* 2. Content Layer */}
      <div className="container relative z-10 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Tagline Reveal */}
          <motion.span 
            initial={{ opacity: 0, letterSpacing: "1em" }}
            animate={{ opacity: 1, letterSpacing: "0.5em" }}
            transition={{ duration: 1.5, delay: 0.2 }}
            className="text-gym-brand font-black uppercase text-[10px] md:text-xs mb-8 block drop-shadow-[0_0_10px_rgba(204,255,0,0.5)]"
          >
            The Elite Standard In Human Performance
          </motion.span>

          {/* Main Headline with Masking Effect */}
          <h1 className="text-[18vw] md:text-[12rem] font-black text-white italic uppercase leading-[0.75] tracking-ultra-tight mb-12 select-none">
            <motion.span 
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="block"
            >
              IRON
            </motion.span>
            <motion.span 
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-transparent block mt-2" 
              style={{ WebkitTextStroke: '2px rgba(204, 255, 0, 0.8)' }}
            >
              HAVEN
            </motion.span>
          </h1>
          
          {/* Action Group */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 1 }}
            className="flex flex-col md:flex-row items-center justify-center gap-8 mt-4"
          >
            {/* Primary CTA: Start Transformation */}
            <a 
              href="https://wa.me/your-number"
              className="group relative bg-gym-brand text-black px-16 py-7 font-black uppercase italic tracking-tighter text-2xl overflow-hidden transition-all hover:shadow-[0_0_50px_rgba(204,255,0,0.4)] active:scale-95"
            >
              <span className="relative z-10 flex items-center gap-4 group-hover:pr-4 transition-all">
                Start Transformation 
                <motion.span animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>→</motion.span>
              </span>
              <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            </a>
            
            {/* Secondary CTA */}
            <button className="group text-white font-black uppercase tracking-[0.2em] text-xs flex items-center gap-3 py-4">
              <span className="w-12 h-[1px] bg-white/30 group-hover:w-16 group-hover:bg-gym-brand transition-all"></span>
              Explore Facility
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* 3. Tech HUD Elements (The "Elite" Detail) */}
      
      {/* Left HUD: Coordinates */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ delay: 1.5 }}
        className="absolute left-10 bottom-10 hidden lg:flex flex-col gap-4 text-white font-mono text-[10px] tracking-widest uppercase"
      >
        <div className="flex flex-col border-l border-gym-brand pl-4">
          <span className="text-gym-brand">Location Data</span>
          <span>LAT: 40.7128° N / LON: 74.0060° W</span>
        </div>
        <div className="flex flex-col border-l border-white/20 pl-4">
          <span>Status: Facility Active</span>
          <span>Time: 2026_EST_CORE</span>
        </div>
      </motion.div>

      {/* Right HUD: Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute right-10 bottom-10 hidden lg:flex flex-col items-center gap-4"
      >
        <span className="text-white/20 text-[10px] uppercase font-black tracking-[0.3em] rotate-90 origin-right mb-12">Scroll Down</span>
        <div className="w-px h-24 bg-gradient-to-b from-gym-brand to-transparent"></div>
      </motion.div>

    </section>
  );
}