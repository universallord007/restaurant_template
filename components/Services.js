"use client";
import { motion } from 'framer-motion';
import { ArrowUpRight, Activity, Target, Zap } from 'lucide-react';

export default function Services() {
  const services = [
    { 
      title: 'Elite Coaching', 
      desc: '1-on-1 performance architecture.', 
      tag: 'Methodology',
      icon: <Target className="text-gym-brand" size={24} />,
      img: 'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=2069' 
    },
    { 
      title: 'Pro Recovery', 
      desc: 'Cryo & Mobility protocols.', 
      tag: 'Bio-hacking',
      icon: <Activity className="text-gym-brand" size={24} />,
      img: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070' 
    },
    { 
      title: 'Nutrition', 
      desc: 'Precision meal programming.', 
      tag: 'Fueling',
      icon: <Zap className="text-gym-brand" size={24} />,
      img: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2000' 
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section id="services" className="relative py-32 bg-gym-darkest overflow-hidden">
      {/* Background Section Title Watermark */}
      <div className="absolute top-10 left-10 text-[10vw] font-black text-white/[0.02] italic leading-none pointer-events-none uppercase">
        Capabilities
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="mb-20">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="flex items-center gap-4 mb-4"
          >
            <div className="h-px w-12 bg-gym-brand"></div>
            <span className="text-gym-brand font-black uppercase tracking-[0.4em] text-xs">Our Arsenal</span>
          </motion.div>
          <h2 className="text-5xl md:text-7xl font-black italic text-white uppercase tracking-ultra-tight">
            THE <span className="text-transparent" style={{ WebkitTextStroke: '1.5px #fff' }}>HAVEN</span> PROTOCOL
          </h2>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6 lg:gap-10"
        >
          {services.map((s, i) => (
            <motion.div 
              key={i} 
              variants={itemVariants}
              className="group relative h-[600px] rounded-2xl overflow-hidden bg-gym-surface border border-white/5 cursor-pointer"
            >
              {/* Main Image with Scanline Effect */}
              <div className="absolute inset-0">
                <img 
                  src={s.img} 
                  className="h-full w-full object-cover opacity-40 grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000 ease-in-out" 
                  alt={s.title} 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gym-darkest via-gym-darkest/40 to-transparent transition-opacity group-hover:opacity-60" />
                
                {/* Visual HUD Scan Line */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_4px,3px_100%] pointer-events-none opacity-20"></div>
              </div>

              {/* Top Details */}
              <div className="absolute top-8 left-8 right-8 flex justify-between items-start opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-[-10px] group-hover:translate-y-0">
                <span className="bg-gym-brand text-black font-black text-[10px] px-3 py-1 uppercase italic rounded-sm shadow-xl">
                  {s.tag}
                </span>
                <div className="p-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
                  <ArrowUpRight className="text-white" size={20} />
                </div>
              </div>

              {/* Bottom Content Plate */}
              <div className="absolute bottom-0 left-0 right-0 p-10 transform transition-transform duration-500 group-hover:translate-y-[-10px]">
                <div className="mb-4 transform -translate-x-4 group-hover:translate-x-0 transition-transform duration-500">
                  {s.icon}
                </div>
                <h3 className="text-4xl font-black text-white uppercase italic mb-3 tracking-ultra-tight">
                  {s.title}
                </h3>
                <div className="h-1 w-0 bg-gym-brand group-hover:w-full transition-all duration-700 mb-4" />
                <p className="text-gray-400 font-medium text-lg leading-snug group-hover:text-white transition-colors">
                  {s.desc}
                </p>
                
                {/* Tech Code Footer */}
                <div className="mt-6 flex items-center gap-4 text-[8px] font-mono text-white/20 uppercase tracking-[0.4em] opacity-0 group-hover:opacity-100 transition-all">
                  <span>Protocol_0{i+1}</span>
                  <div className="h-px flex-1 bg-white/10"></div>
                  <span>ACTIVE</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}