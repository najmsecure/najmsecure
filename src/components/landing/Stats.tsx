import React from 'react';
import { motion } from 'framer-motion';
import { Users, Rocket, Globe2, ShieldCheck } from 'lucide-react';

const stats = [
  { label: 'Trusted Clients', value: '50+', icon: Users, sub: 'Emerging Enterprises' },
  { label: 'Strategic Approach', value: 'Agile', icon: Rocket, sub: 'Faster Incident Response' },
  { label: 'Global Network', value: 'Muscat', icon: Globe2, sub: 'HQ in Oman' },
];

const Stats = () => {
  return (
    <section className="py-24 px-6 bg-[#0052FF] text-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 blur-[120px] rounded-full pointer-events-none -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 blur-[120px] rounded-full pointer-events-none translate-y-1/2 -translate-x-1/2" />
      
      {/* Space particle effect */}
      <div className="absolute inset-0 opacity-10">
        {[...Array(15)].map((_, i) => (
          <div 
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: '1px',
              height: '1px',
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12 relative z-10">
        <div className="max-w-md space-y-6">
          <div
            className="flex items-center gap-2 text-primary-foreground/80 font-bold tracking-widest text-xs uppercase"
          >
            <ShieldCheck className="w-4 h-4" />
            Innovative & Reliable
          </div>
          <h2
            className="text-4xl md:text-5xl font-display font-bold"
          >
            A New Era of <span className="italic text-white/90">Digital Assurance</span>
          </h2>
          <p
            className="text-lg text-primary-foreground/70 leading-relaxed"
          >
            As a dynamic startup, NajmSecure leverages next-gen tools and a flexible approach to outpace traditional security threats.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 w-full md:w-auto">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="flex flex-col items-center md:items-start space-y-2 p-8 rounded-3xl bg-white/10 border border-white/20 backdrop-blur-md shadow-xl hover:scale-105 transition-transform duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center mb-4 group-hover:rotate-12 transition-transform duration-300">
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <div className="text-4xl md:text-5xl font-display font-bold text-white mb-2">
                {stat.value}
              </div>
              <div className="text-sm font-bold text-primary-foreground uppercase tracking-widest text-center md:text-left">
                {stat.label}
              </div>
              <div className="text-xs text-primary-foreground/60 font-medium italic text-center md:text-left">
                {stat.sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
