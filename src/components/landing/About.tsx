import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, ShieldCheck, Globe, Users, PenTool as Tool, Rocket, Landmark } from 'lucide-react';
import { cn } from '@/lib/utils';

const About = () => {
  const whyChooseUs = [
    {
      title: 'Omani Roots, Global Standards',
      description: 'Deep understanding of the local regulatory landscape and cultural values, blended with world-class security practices.',
      icon: Landmark
    },
    {
      title: 'Proactive Defense',
      description: 'We don’t just react to threats; we anticipate them by embedding security into every layer of your infrastructure.',
      icon: ShieldCheck
    },
    {
      title: 'Expert Talent',
      description: 'Certified professionals committed to continuous learning and the development of local Omani capabilities.',
      icon: Users
    },
    {
      title: 'Tailored Approach',
      description: 'No "one-size-fits-all". Solutions customized to finance, oil & gas, government, and healthcare sectors.',
      icon: Tool
    }
  ];

  return (
    <section id="about" className="py-32 px-6 bg-background relative overflow-hidden">
      {/* Subtle space-themed background elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none opacity-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary blur-[150px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div className="space-y-8">
            <div className="text-primary font-bold tracking-widest text-xs uppercase">
              Premier Security Partner
            </div>
            <h2 className="text-4xl md:text-6xl font-display font-bold text-foreground leading-tight">
              About <span className="text-primary italic">NajmSecure</span>
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              NajmSecure is a premier cybersecurity and technology services provider based in the Sultanate of Oman. 
              We are dedicated to fortifying the digital foundations of Omani enterprises, government entities, and SMEs.
            </p>
            <p className="text-lg text-muted-foreground/80 leading-relaxed">
              In an era where data is the most valuable asset, NajmSecure acts as a trusted guardian, 
              blending local expertise with global security standards to ensure your business remains 
              resilient against evolving cyber threats.
            </p>
          </div>

          <div className="relative group">
            <div className="absolute -inset-4 bg-primary/10 blur-2xl rounded-[3rem] group-hover:bg-primary/20 transition-all duration-500" />
            <div className="relative rounded-[2.5rem] overflow-hidden border border-border bg-white dark:bg-slate-900 shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1573163281530-5be9c28aa7bb?q=80&w=2070&auto=format&fit=crop" 
                alt="Muscat Innovation" 
                className="w-full h-[400px] object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
            </div>
          </div>
        </div>

        {/* Vision, Mission, and HQ Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
          <div className="p-8 rounded-3xl bg-secondary/5 border border-primary/10 space-y-4 hover:bg-secondary/10 transition-colors duration-300">
            <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/20">
              <Eye className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-display font-bold text-white">Our Vision</h3>
            <p className="text-sm text-white/70 leading-relaxed">
              To be the leading catalyst for a secure digital future in Oman, empowering the nation’s journey toward Vision 2040 through innovation, trust, and unyielding protection.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-secondary/5 border border-primary/10 space-y-4 hover:bg-secondary/10 transition-colors duration-300">
            <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/20">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-display font-bold text-white">Our Mission</h3>
            <p className="text-sm text-white/70 leading-relaxed">
              To provide high-end, disruptive cybersecurity solutions and managed technology services that allow our clients to innovate and grow with total peace of mind.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-secondary/5 border border-primary/10 space-y-4 hover:bg-secondary/10 transition-colors duration-300 group/card">
            <div className="w-full h-32 rounded-2xl overflow-hidden mb-4 border border-primary/10 bg-background/50">
              <img 
                src="https://v3b.fal.media/files/b/0a91f94e/an16r8jC2PvPwq_qdk1Fw_Vcuv1vB8.png" 
                alt="Oman Map" 
                className="w-full h-full object-contain p-2 group-hover/card:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary">
                <Globe className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-display font-bold text-white leading-tight">Headquarters</h3>
            </div>
            <div className="space-y-1">
              <p className="text-sm font-bold text-primary uppercase tracking-wider">Muscat, Oman</p>
              <p className="text-xs text-white/60">Strategic hub aligned with Oman Vision 2040 digital initiatives.</p>
            </div>
          </div>
        </div>

        <div className="space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground">
              Why Choose <span className="text-primary italic">NajmSecure?</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              We reject "one-size-fits-all" security. Every solution is customized to your specific industry needs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, i) => (
              <div 
                key={i}
                className="p-8 rounded-[2rem] border border-border/50 bg-secondary/5 hover:bg-primary/5 hover:border-primary/20 transition-all duration-300 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-background/50 shadow-xl border border-border flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <item.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-white leading-tight group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-white/60 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-32 p-12 rounded-[3rem] bg-[#0052FF] text-white relative overflow-hidden text-center space-y-8">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/20 blur-[100px] rounded-full translate-y-1/2 -translate-x-1/2" />
          
          <h3 className="text-4xl md:text-5xl font-display font-bold relative z-10">
            Secure Your Future Today
          </h3>
          <p className="text-xl text-white/80 max-w-2xl mx-auto relative z-10">
            Don't let cyber risks hold back your growth. Partner with NajmSecure and build a business that is secure by design.
          </p>
          <div className="flex justify-center relative z-10">
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-10 h-16 bg-white text-[#0052FF] font-bold rounded-full hover:scale-105 transition-transform shadow-2xl flex items-center gap-3"
            >
              Get Started <Rocket className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
