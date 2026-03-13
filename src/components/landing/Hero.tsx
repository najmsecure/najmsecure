import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Shield, Lock, ShieldCheck, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden bg-[#001A4D]">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0 opacity-40">
        <img
          src="https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=2022&auto=format&fit=crop"
          alt="Galaxy Digital Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#001A4D]/80 via-transparent to-[#001A4D]" />
      </div>

      {/* Floating Star Particles Effect */}
      <div className="absolute inset-0 z-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
        <div
          className="max-w-xl space-y-8"
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary px-4 py-1.5 rounded-full text-sm font-semibold tracking-wide backdrop-blur-sm">
            <Sparkles className="w-4 h-4" />
            Next-Gen Cybersecurity Startup
          </div>
          
          <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight tracking-tight text-white">
            Your <span className="text-primary italic">Guiding Star</span> in Digital Security
          </h1>
          
          <p className="text-lg md:text-xl text-white/90 leading-relaxed max-w-xl">
            NajmSecure is a Muscat-based technology startup bridging the gap between cutting-edge innovation and absolute security for modern enterprises.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 rounded-full shadow-lg shadow-primary/25 h-14 group"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Get Free Consultation
              <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="rounded-full h-14 text-lg border-2 text-white border-white/20 hover:bg-white/10 backdrop-blur-sm"
              onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Our Services
            </Button>
          </div>

          <div className="flex items-center gap-6 pt-4 text-sm text-slate-400 font-medium">
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-primary" />
              Muscat, Oman Based
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-primary" />
              Startup Agile
            </div>
          </div>
        </div>

        <div
          className="hidden md:block relative"
        >
          {/* Visual depth element - glowing star logo silhouette */}
          <div className="relative w-full aspect-square rounded-[3rem] overflow-hidden border border-white/10 bg-white/5 backdrop-blur-md shadow-2xl flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-transparent to-primary/20 animate-pulse" />
            
            <div className="relative w-64 h-64">
               {/* Recreating the logo look in large format */}
               <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-primary filter drop-shadow-[0_0_20px_rgba(13,148,136,0.5)]">
                  <path d="M50 5L95 50L50 95L5 50L50 5Z" stroke="currentColor" strokeWidth="2" />
                  <path d="M50 15L85 50L50 85L15 50L50 15Z" stroke="currentColor" strokeWidth="1" opacity="0.5" />
                  <path d="M50 30C50 30 52 48 65 50C52 52 50 70 50 70C50 70 48 52 35 50C48 48 50 30 50 30Z" fill="currentColor" />
               </svg>
            </div>
            
            {/* Floating floating elements */}
            {[...Array(2)].map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  y: [0, -20, 0],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 4,
                  delay: i * 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className={`absolute bg-white/10 backdrop-blur-xl border border-white/20 p-4 rounded-xl shadow-xl ${i === 0 ? "top-1/4 -left-12" : "bottom-1/4 -right-12"}`}
              >
                <div className="flex items-center gap-3 text-white">
                  <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                    {i === 0 ? <Lock className="text-primary w-5 h-5" /> : <ShieldCheck className="text-primary w-5 h-5" />}
                  </div>
                  <div>
                    <div className="text-xs font-bold">{i === 0 ? "Muscat HQ" : "Verified"}</div>
                    <div className="text-[10px] text-slate-400">{i === 0 ? "Oman Technology Park" : "Security Guaranteed"}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-slate-500 flex flex-col items-center gap-2 cursor-pointer opacity-50 hover:opacity-100 transition-opacity"
        onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
      >
        <span className="text-[10px] uppercase tracking-[0.2em] font-bold">Scroll Down</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent" />
      </motion.div>
    </section>
  );
};

export default Hero;
