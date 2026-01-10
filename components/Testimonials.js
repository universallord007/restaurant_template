"use client";
import { motion } from 'framer-motion';
import { Quote, CheckCircle2, Star } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    { 
      name: "Alex Rivera", 
      text: "The community here is unmatched. I've hit PRs I never thought possible. The atmosphere alone adds 10kg to your lift.", 
      role: "Competitive Powerlifter",
      stat: "PR: 240KG SQUAT"
    },
    { 
      name: "Sarah Jenkins", 
      text: "Best personal trainers in the city. They actually care about your form and health. Precision engineering for the body.", 
      role: "Marathon Runner",
      stat: "SUB 3-HOUR MARATHON" 
    }
  ];

  return (
    <section id="testimonials" className="relative py-32 bg-gym-darkest overflow-hidden border-t border-white/5">
      
      {/* Background Architectural Element */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <Quote 
          size={400} 
          className="absolute -top-20 -left-20 text-white/[0.02] -rotate-12" 
        />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-24">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-4 mb-4"
          >
            <span className="text-gym-brand font-black uppercase tracking-[0.4em] text-xs">Testimonials</span>
          </motion.div>
          <h2 className="text-5xl md:text-7xl font-black italic text-white uppercase tracking-ultra-tight">
            VOICES OF THE <span className="text-gym-brand">ELITE</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {reviews.map((r, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              viewport={{ once: true }}
              className="relative bg-gym-surface p-10 lg:p-14 rounded-3xl border border-white/5 group hover:border-gym-brand/30 transition-all duration-500"
            >
              {/* Star Rating & Verified Badge */}
              <div className="flex justify-between items-center mb-8">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="fill-gym-brand text-gym-brand" />
                  ))}
                </div>
                <div className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/10">
                  <CheckCircle2 size={12} className="text-gym-brand" />
                  <span className="text-[10px] font-black uppercase text-white/60 tracking-widest">Verified Athlete</span>
                </div>
              </div>

              {/* Quote Text */}
              <div className="relative mb-10">
                <Quote className="absolute -top-4 -left-6 text-gym-brand/20" size={40} />
                <p className="text-xl md:text-2xl text-gray-300 italic font-medium leading-relaxed relative z-10">
                  "{r.text}"
                </p>
              </div>

              {/* Divider Line */}
              <div className="h-px w-full bg-gradient-to-r from-gym-brand/40 to-transparent mb-8" />

              {/* Author Info */}
              <div className="flex justify-between items-end">
                <div>
                  <h4 className="text-2xl font-black text-white uppercase italic tracking-tighter">{r.name}</h4>
                  <p className="text-gym-brand text-xs font-black uppercase tracking-[0.2em] mt-1">{r.role}</p>
                </div>
                
                {/* Tactical Performance Stat */}
                <div className="text-right hidden sm:block">
                  <span className="block text-[10px] font-black text-white/20 uppercase tracking-widest mb-1">DATA RECORD</span>
                  <span className="text-sm font-mono text-white/40 font-bold">{r.stat}</span>
                </div>
              </div>

              {/* Corner Accent */}
              <div className="absolute top-0 right-0 w-16 h-16 pointer-events-none">
                <div className="absolute top-4 right-4 w-2 h-2 bg-gym-brand rounded-full animate-pulse" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Action Note */}
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center mt-20 text-white/20 font-mono text-[10px] uppercase tracking-[0.5em]"
        >
          Results are earned. Consistency is required.
        </motion.p>
      </div>
    </section>
  );
}