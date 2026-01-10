"use client";
import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-32 bg-white px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-24 items-center">
        
        {/* Image Side - Visual Anchor */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative order-2 lg:order-1"
        >
          {/* Kinetic Background Elements */}
          <div className="absolute -top-12 -left-12 w-64 h-64 bg-gym-brand/10 rounded-full blur-3xl -z-10 animate-pulse"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-slate-100 rounded-full -z-20"></div>
          
          <div className="relative group rounded-3xl overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.12)]">
            <img 
              src="https://images.unsplash.com/photo-1571731956672-f2b94d7dd0cb?q=80&w=2000" 
              alt="Elite Training Facility" 
              className="w-full h-[600px] object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000 ease-out"
            />
            
            {/* HUD Overlay Style */}
            <div className="absolute top-6 left-6 flex flex-col gap-1">
              <div className="h-1 w-8 bg-gym-brand"></div>
              <div className="h-1 w-4 bg-gym-brand/50"></div>
            </div>

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
            
            {/* Floating Badge - Re-engineered for Max Clarity */}
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="absolute bottom-10 right-10 bg-white p-8 rounded-2xl shadow-[0_20px_40px_rgba(0,0,0,0.2)] border-b-8 border-gym-brand"
            >
              <p className="text-gym-darkest font-black italic uppercase leading-none text-4xl tracking-ultra-tight">Est. 2015</p>
              <p className="text-slate-400 text-[10px] uppercase tracking-[0.3em] mt-2 font-black">The Original Gold Standard</p>
            </motion.div>
          </div>
        </motion.div>
        
        {/* Text Side - High Information Clarity */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="order-1 lg:order-2"
        >
          <div className="flex items-center gap-4 mb-8">
            <span className="h-px w-16 bg-gym-brand"></span>
            <span className="text-gym-brand font-black uppercase tracking-[0.4em] text-xs">Our Legacy & Philosophy</span>
          </div>

          <h2 className="text-6xl md:text-8xl font-black italic uppercase mb-10 leading-[0.8] text-gym-darkest tracking-ultra-tight">
            WHERE <span className="text-gym-brand">LIMITS</span> <br/>
            MEET THE <br/>
            <span className="text-transparent" style={{ WebkitTextStroke: '2px #121212' }}>STRENGTH</span>
          </h2>
          
          <div className="relative mb-12">
            <p className="text-slate-600 text-xl md:text-2xl leading-relaxed font-medium pl-10">
              We don't sell memberships. We sell <span className="text-gym-darkest font-bold underline decoration-gym-brand decoration-4 underline-offset-4">results</span>. 
              Founded for the relentless, Iron Haven provides the precision engineering for your physique. 
              No fluff. No shortcuts. Just pure progress.
            </p>
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-gym-brand to-transparent rounded-full"></div>
          </div>
          
          {/* Stats - Refined for Visual Impact */}
          <div className="grid grid-cols-2 gap-6">
            <div className="group bg-slate-50 p-10 rounded-3xl border border-slate-100 hover:border-gym-brand hover:bg-white transition-all duration-500">
              <span className="block text-6xl font-black text-gym-darkest italic tracking-ultra-tight mb-2 group-hover:text-gym-brand transition-colors">500+</span>
              <div className="h-1 w-10 bg-gym-brand mb-4"></div>
              <span className="text-xs text-slate-500 font-black uppercase tracking-[0.2em]">
                Elite Performance Athletes
              </span>
            </div>

            <div className="group bg-gym-darkest p-10 rounded-3xl shadow-2xl relative overflow-hidden">
              {/* Background Glow */}
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-gym-brand/10 rounded-full blur-2xl group-hover:bg-gym-brand/20 transition-all"></div>
              
              <span className="block text-6xl font-black text-gym-brand italic tracking-ultra-tight mb-2">15+</span>
              <div className="h-1 w-10 bg-white/20 mb-4"></div>
              <span className="text-xs text-white/40 font-black uppercase tracking-[0.2em]">
                Master Level Coaches
              </span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}