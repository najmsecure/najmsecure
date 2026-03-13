import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Landmark, Zap, HeartPulse, ChevronRight, LayoutGrid } from 'lucide-react';
import { cn } from '@/lib/utils';

const industries = [
  {
    name: 'Financial Services (BFSI)',
    description: 'Securing global transactions and digital banking assets with regulatory-compliant frameworks.',
    icon: Landmark,
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=2070&auto=format&fit=crop',
  },
  {
    name: 'Government & Public Trust',
    description: 'Protecting critical public infrastructure and sensitive citizen data from nation-state threats.',
    icon: Building2,
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop',
  },
  {
    name: 'Energy (Oil & Gas)',
    description: 'Specialized OT and SCADA security for global energy leaders and infrastructure providers.',
    icon: Zap,
    image: 'https://images.unsplash.com/photo-1504384308090-c89eecbbabb7?q=80&w=2071&auto=format&fit=crop',
  },
  {
    name: 'Healthcare & Pharma',
    description: 'Securing medical research and patient records with industry-specific HIPAA compliant solutions.',
    icon: HeartPulse,
    image: 'https://images.unsplash.com/photo-1504868584819-f8e90ece2cd1?q=80&w=2070&auto=format&fit=crop',
  },
];

const Industries = () => {
  return (
    <section id="industries" className="py-32 px-6 bg-[#050B1F] text-white overflow-hidden relative">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-full h-full pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/10 blur-[120px] rounded-full" />
        {/* Subtle grid pattern for space tech feel */}
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl space-y-4">
            <div
              className="text-primary font-bold tracking-widest text-xs uppercase"
            >
              Industry Focused Solutions
            </div>
            <h2
              className="text-4xl md:text-5xl font-display font-bold"
            >
              Specialized Expertise for <span className="text-primary italic">Global Industries</span>
            </h2>
            <p
              className="text-lg text-slate-400 leading-relaxed"
            >
              NajmSecure provides tailored security roadmaps designed specifically for the unique threat landscapes of major sectors.
            </p>
          </div>
          
          <button
            className="flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 hover:bg-white/10 transition-colors duration-300 text-sm font-semibold"
          >
            <LayoutGrid className="w-4 h-4" />
            VIEW ALL INDUSTRIES
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {industries.map((industry, index) => (
            <div
              key={industry.name}
              className="group relative h-[500px] rounded-3xl overflow-hidden cursor-pointer"
            >
              {/* Background Image */}
              <div className="absolute inset-0 z-0">
                <img
                  src={industry.image}
                  alt={industry.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent" />
              </div>

              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end z-10">
                <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center mb-6 shadow-xl group-hover:scale-110 transition-transform duration-300">
                  <industry.icon className="w-6 h-6 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold font-display mb-4 group-hover:text-primary transition-colors duration-300">
                  {industry.name}
                </h3>
                
                <p className="text-sm text-slate-400 leading-relaxed mb-6 line-clamp-2 group-hover:line-clamp-none transition-all duration-300">
                  {industry.description}
                </p>

                <div className="flex items-center gap-2 text-xs font-bold text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  LEARN MORE <ChevronRight className="w-3 h-3" />
                </div>
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 border-2 border-primary/0 group-hover:border-primary/40 rounded-3xl transition-all duration-300 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Industries;
