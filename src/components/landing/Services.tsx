import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Lock, Cloud, BrainCircuit, Cog, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const services = [
  {
    title: 'Cybersecurity Consulting Services',
    description: 'Advanced penetration testing, red team exercises, and vulnerability assessments to proactively secure your enterprise infrastructure.',
    icon: Shield,
    iconColor: 'text-primary',
  },
  {
    title: 'Compliance & Regulatory Consulting',
    description: 'Specialized audits and frameworks for ISO 27001, SOC2, HIPAA, and industry-specific regulations.',
    icon: Lock,
    iconColor: 'text-foreground/70',
  },
  {
    title: 'Cloud Security & Zero Trust',
    description: 'Implementing robust security architecture for multi-cloud environments and modern remote workforces.',
    icon: Cloud,
    iconColor: 'text-primary',
  },
  {
    title: 'AI Governance & Security',
    description: 'Ensuring your AI implementations are secure, ethical, and compliant with emerging global standards.',
    icon: BrainCircuit,
    iconColor: 'text-primary',
  },
  {
    title: 'Technology Optimization',
    description: 'Strategic tech consulting to streamline infrastructure and drive digital transformation goals.',
    icon: Cog,
    iconColor: 'text-foreground/70',
  },
];

const Services = () => {
  return (
    <section id="services" className="py-32 px-6 bg-background space-gradient relative overflow-hidden">
      {/* Decorative stars removed */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center space-y-4 mb-20 max-w-3xl mx-auto">
          <div
            className="text-primary font-bold tracking-widest text-xs uppercase"
          >
            Startup Agile, Enterprise-Grade
          </div>
          <h2
            className="text-4xl md:text-5xl font-display font-bold text-foreground"
          >
            Comprehensive Coverage Across <span className="text-primary italic">All Digital Fronts</span>
          </h2>
          <p
            className="text-lg text-muted-foreground leading-relaxed"
          >
            As a full-service technology startup, NajmSecure provides specialized expertise across all critical security and technology domains simultaneously.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={cn(
                'group cosmic-card p-8 rounded-3xl min-h-[320px] flex flex-col justify-between',
                index === 0 ? 'border-primary/20 bg-primary/5' : ''
              )}
            >
              {/* Abstract decorative elements */}
              <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-500" />
              <div className="absolute top-4 right-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-x-4 group-hover:translate-x-0 transition-transform duration-300">
                <ChevronRight className="w-6 h-6" />
              </div>

              <div>
                <div className={cn('w-12 h-12 rounded-2xl flex items-center justify-center mb-6 shadow-sm border border-white/20', service.iconColor, 'bg-white/10 backdrop-blur-md')}>
                  <service.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold font-display mb-4 text-foreground group-hover:text-primary transition-colors duration-300 leading-tight">
                  {service.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="mt-8 flex items-center gap-2 text-[10px] font-bold text-primary group-hover:translate-x-2 transition-transform duration-300 uppercase tracking-widest">
                Explore Area <ChevronRight className="w-3 h-3" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
