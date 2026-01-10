"use client";
import { motion } from 'framer-motion';
import { Instagram, Facebook, Twitter, MessageCircle, MapPin, Phone, ArrowRight } from 'lucide-react';

export default function Footer() {
  return (
    <>
      <footer className="relative bg-gym-darkest text-gray-400 py-24 px-6 border-t border-white/5 overflow-hidden">
        
        {/* Massive Background Watermark for "The Look" */}
        <div className="absolute -bottom-10 -right-10 text-[18rem] font-black text-white/[0.02] italic leading-none pointer-events-none select-none tracking-ultra-tight">
          HAVEN
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-16 mb-20">
            
            {/* Column 1: Brand Power */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h3 className="text-white text-4xl font-black italic tracking-ultra-tight mb-4">
                  IRON<span className="text-gym-brand">HAVEN</span>
                </h3>
                <p className="max-w-md text-gray-500 text-lg leading-relaxed font-medium">
                  The city's premier performance facility. Focused on science-led training, 
                  elite-level recovery, and the relentless pursuit of human potential.
                </p>
              </div>

              <div className="flex gap-4">
                {[
                  { icon: Instagram, link: "#" },
                  { icon: Facebook, link: "#" },
                  { icon: Twitter, link: "#" }
                ].map((social, i) => (
                  <a 
                    key={i}
                    href={social.link} 
                    className="w-12 h-12 flex items-center justify-center bg-white/5 border border-white/10 rounded-sm hover:bg-gym-brand hover:text-black transition-all duration-300 hover:-translate-y-1 group"
                  >
                    <social.icon size={20} className="group-hover:scale-110 transition-transform" />
                  </a>
                ))}
              </div>
            </div>

            {/* Column 2: Tactical Info (Location) */}
            <div className="space-y-6">
              <h4 className="text-white font-black uppercase text-xs tracking-[0.3em] italic border-l-2 border-gym-brand pl-4">
                Location
              </h4>
              <div className="space-y-4">
                <div className="group cursor-pointer">
                  <div className="flex items-start gap-4 text-sm group-hover:text-white transition-colors">
                    <MapPin size={20} className="text-gym-brand shrink-0" />
                    <p className="leading-relaxed">
                      123 Muscle Street,<br /> 
                      Fitness City, NY 10001
                    </p>
                  </div>
                  <a href="#" className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gym-brand mt-4 opacity-0 group-hover:opacity-100 transition-all">
                    Open in Maps <ArrowRight size={12} />
                  </a>
                </div>
                
                <div className="flex items-center gap-4 text-sm hover:text-white transition-colors cursor-pointer">
                  <Phone size={20} className="text-gym-brand shrink-0" />
                  <p className="font-bold">+1 (555) 000-IRON</p>
                </div>
              </div>
            </div>

            {/* Column 3: Operation Hours */}
            <div className="space-y-6">
              <h4 className="text-white font-black uppercase text-xs tracking-[0.3em] italic border-l-2 border-gym-brand pl-4">
                Operation Hours
              </h4>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="font-bold">Mon - Fri</span>
                  <span className="italic text-white">05:00 - 23:00</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="font-bold">Sat - Sun</span>
                  <span className="italic text-white">07:00 - 20:00</span>
                </div>
                <p className="text-[10px] text-gym-brand font-black uppercase tracking-widest pt-2">
                  Open 365 Days / Year
                </p>
              </div>
            </div>

          </div>

          {/* Bottom Bar */}
          <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-600">
              © 2026 IRON HAVEN PERFORMANCE CENTER. <span className="text-white/20">NO EXCUSES.</span>
            </p>
            <div className="flex gap-8 text-[10px] font-black uppercase tracking-widest">
              <a href="#" className="hover:text-gym-brand transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-gym-brand transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Sticky WhatsApp Button - Re-Engineered */}
      <motion.a 
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        href="https://wa.me/YOUR_NUMBER"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-10 right-10 bg-[#25D366] text-white p-5 rounded-full shadow-[0_20px_40px_rgba(37,211,102,0.3)] z-[100] group"
      >
        <div className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20"></div>
        <MessageCircle size={28} className="relative z-10 group-hover:rotate-12 transition-transform" />
        
        {/* Pro Hover Label */}
        <span className="absolute right-[120%] top-1/2 -translate-y-1/2 bg-white text-black text-[11px] font-black px-4 py-2 rounded-sm opacity-0 group-hover:opacity-100 transition-all whitespace-nowrap uppercase tracking-tighter shadow-xl">
          Speak to a Coach
        </span>
      </motion.a>
    </>
  );
}