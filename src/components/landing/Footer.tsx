import React from 'react';
import { Linkedin, Twitter, Github, Mail, Phone, MapPin, ChevronRight, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Logo from './Logo';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#001A4D] text-white pt-24 pb-12 px-6 border-t border-white/5 relative overflow-hidden">
      {/* Decorative background visual */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-20">
        <div className="space-y-8">
          <Logo className="w-12 h-12" withText light />
          
          <p className="text-slate-400 leading-relaxed text-sm max-w-xs">
            NajmSecure is your guiding star in digital security. Based in Muscat, we are a next-gen technology startup providing precision-engineered security solutions.
          </p>

          <div className="flex items-center gap-4">
            {[Linkedin, Twitter, Github].map((Icon, i) => (
              <a 
                key={i} 
                href="#" 
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary/20 hover:border-primary/50 transition-all duration-300"
              >
                <Icon className="w-5 h-5 text-slate-300" />
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          <h4 className="text-lg font-bold font-display uppercase tracking-widest text-primary">Services</h4>
          <ul className="space-y-4">
            {['Cybersecurity Consulting', 'Compliance Audits', 'Cloud Security', 'AI Governance', 'Tech Strategy'].map((service) => (
              <li key={service}>
                <a href="#services" className="text-sm text-slate-400 hover:text-primary flex items-center gap-2 group transition-colors">
                  <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  {service}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-8">
          <h4 className="text-lg font-bold font-display uppercase tracking-widest text-primary">Company</h4>
          <ul className="space-y-4">
            {['About NajmSecure', 'Our Vision', 'Oman Tech Hub', 'Resource Library', 'Contact Us'].map((item) => (
              <li key={item}>
                <a href="#about" className="text-sm text-slate-400 hover:text-primary flex items-center gap-2 group transition-colors">
                  <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-8">
          <h4 className="text-lg font-bold font-display uppercase tracking-widest text-primary">Connect</h4>
          <p className="text-sm text-slate-400 leading-relaxed">
            Stay updated with NajmSecure's latest security insights.
          </p>
          <div className="relative group">
            <Mail className="absolute left-4 top-3.5 w-4 h-4 text-slate-500 group-focus-within:text-primary transition-colors" />
            <Input 
              placeholder="Your email address" 
              className="bg-white/5 border-white/10 pl-12 h-12 rounded-xl focus-visible:ring-primary focus-visible:border-primary/50"
            />
            <Button className="absolute right-1 top-1 h-10 w-10 p-0 rounded-lg bg-primary hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
              <Send className="w-4 h-4" />
            </Button>
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm text-slate-400">
              <Mail className="w-4 h-4 text-primary" />
              sales@najmsecure.com
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-400">
              <MapPin className="w-4 h-4 text-primary" />
              Muscat, Sultanate of Oman
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-xs text-slate-500 font-medium uppercase tracking-[0.2em]">
          &copy; {currentYear} NajmSecure Technology LLC. All rights reserved.
        </div>
        <div className="flex items-center gap-8">
          <a href="#" className="text-xs text-slate-500 hover:text-primary uppercase tracking-[0.1em] font-medium transition-colors">Privacy Policy</a>
          <a href="#" className="text-xs text-slate-500 hover:text-primary uppercase tracking-[0.1em] font-medium transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
