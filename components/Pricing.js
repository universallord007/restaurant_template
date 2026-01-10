"use client";
import { motion } from 'framer-motion';
import { Check, ShieldCheck, Zap, Activity } from 'lucide-react';

export default function Pricing() {
  const plans = [
    {
      name: "Standard",
      tier: "Base Access",
      price: "199",
      features: ["Full Facility Access", "Performance Assessment", "Digital Tracking App", "Locker & Sauna Access"],
      cta: "Join Now",
      featured: false
    },
    {
      name: "Black Label",
      tier: "Elite Tier",
      price: "499",
      features: ["24/7 Personal Access", "Private Recovery Suite", "Weekly Bloodwork & Labs", "1-on-1 Nutrition Architecture"],
      cta: "Apply For Membership",
      featured: true
    }
  ];

  return (
    <section id="pricing" className="relative py-32 bg-gym-darkest overflow-hidden">
      
      {/* Background Architectural Detail */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gym-brand font-black uppercase tracking-[0.5em] text-xs mb-4 block"
          >
            Investment
          </motion.span>
          <h2 className="text-5xl md:text-7xl font-black italic text-white uppercase tracking-ultra-tight">
            SELECT YOUR <span className="text-transparent" style={{ WebkitTextStroke: '1.5px #fff' }}>TIER</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className={`relative p-10 lg:p-16 rounded-3xl border-2 transition-all duration-500 group ${
                plan.featured 
                ? 'bg-gym-surface border-gym-brand shadow-[0_0_60px_rgba(204,255,0,0.1)]' 
                : 'bg-transparent border-white/10 hover:border-white/30'
              }`}
            >
              {plan.featured && (
                <>
                  <div className="absolute top-0 right-10 bg-gym-brand text-black text-[10px] font-black px-6 py-2 uppercase italic tracking-tighter transform -translate-y-1/2 rounded-sm shadow-xl">
                    Most Requested
                  </div>
                  {/* Internal Shimmer Effect */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-gym-brand/5 via-transparent to-transparent pointer-events-none" />
                </>
              )}

              <div className="mb-12">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-2 h-2 rounded-full ${plan.featured ? 'bg-gym-brand animate-pulse' : 'bg-white/30'}`} />
                  <span className={`uppercase font-black tracking-widest text-[10px] ${plan.featured ? 'text-gym-brand' : 'text-gray-500'}`}>
                    {plan.tier}
                  </span>
                </div>
                <h3 className="text-4xl font-black text-white uppercase italic tracking-tighter mb-4">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-6xl font-black text-white italic tracking-ultra-tight">${plan.price}</span>
                  <span className="text-gray-500 font-bold uppercase text-xs tracking-widest">/ Month</span>
                </div>
              </div>

              <ul className="space-y-6 mb-12">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-4 group/item">
                    <div className={`shrink-0 w-6 h-6 rounded-sm flex items-center justify-center transition-colors ${
                      plan.featured ? 'bg-gym-brand/10 text-gym-brand' : 'bg-white/5 text-white/30'
                    }`}>
                      <Check size={14} strokeWidth={4} />
                    </div>
                    <span className="text-gray-300 font-medium tracking-tight group-hover/item:text-white transition-colors">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <a 
                href="https://wa.me/YOUR_NUMBER"
                className={`w-full py-6 flex items-center justify-center gap-3 font-black uppercase italic tracking-widest text-sm transition-all relative overflow-hidden transform -skew-x-12 ${
                  plan.featured 
                  ? 'bg-gym-brand text-black hover:bg-white' 
                  : 'bg-transparent border-2 border-white text-white hover:bg-white hover:text-black'
                }`}
              >
                <span className="skew-x-12">{plan.cta}</span>
                <Zap size={16} className={`skew-x-12 ${plan.featured ? 'fill-current' : ''}`} />
              </a>

              {/* Tactical ID Watermark */}
              <div className="absolute bottom-4 right-8 text-[8px] font-mono text-white/5 uppercase tracking-[0.5em] pointer-events-none">
                Ref: IH-{plan.name.toUpperCase()}-2026
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Guarantee Note */}
        <div className="mt-16 text-center">
          <p className="text-gray-600 text-[10px] font-black uppercase tracking-[0.3em] flex items-center justify-center gap-3">
            <ShieldCheck size={14} className="text-gym-brand" />
            No Long-Term Contracts. Cancel Anytime With 30-Day Notice.
          </p>
        </div>
      </div>
    </section>
  );
}