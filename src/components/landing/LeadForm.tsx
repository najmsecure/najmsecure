import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Send, CheckCircle2, AlertCircle, ChevronRight, User, Mail, Building, LayoutGrid, MessageSquare } from 'lucide-react';
import { useLeads } from '@/hooks/useLeads';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { toast } from 'react-hot-toast';

const LeadForm = () => {
  const { submitLead, isLoading: isSubmitting } = useLeads();
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const result = await submitLead(formData);
      if (result.success) {
        setIsSuccess(true);
        toast.success('Thank you! We will be in touch shortly.');
        setFormData({
          name: '',
          email: '',
          company: '',
          service: '',
          message: '',
        });
      } else {
        toast.error(result.error || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      toast.error('Something went wrong. Please try again.');
    }
  };

  const services = [
    'Cybersecurity Consulting (Pentest, Red Team)',
    'Compliance & Regulatory Consulting',
    'Cloud Security & Zero Trust',
    'AI Governance & Security',
    'Technology Optimization',
  ];

  return (
    <section id="contact" className="py-32 px-6 bg-background relative overflow-hidden">
      {/* Background visual depth */}
      <div className="absolute top-0 right-0 w-full h-full bg-primary/5 blur-[120px] rounded-full pointer-events-none -z-10" />
      
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
        <div className="lg:w-1/2 space-y-8">
          <div
            className="text-primary font-bold tracking-widest text-xs uppercase"
          >
            Connect With Experts
          </div>
          
          <h2
            className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground"
          >
            Ready to <span className="text-primary italic">Secure Your Future</span>?
          </h2>
          
          <p
            className="text-lg text-muted-foreground leading-relaxed max-w-xl"
          >
            Our expert consultants are ready to discuss your specific security challenges and technological requirements. Let's build a safer digital environment together.
          </p>

          <div className="space-y-6 pt-4">
            <div className="flex items-start gap-4 p-6 rounded-2xl bg-muted/30 border border-border/50 hover:bg-muted/50 transition-colors duration-300">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h4 className="font-bold text-foreground mb-1">Startup Agility</h4>
                <p className="text-sm text-muted-foreground">Rapid deployment and response times that outpace legacy security providers.</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4 p-6 rounded-2xl bg-muted/30 border border-border/50 hover:bg-muted/50 transition-colors duration-300">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h4 className="font-bold text-foreground mb-1">Expert Led</h4>
                <p className="text-sm text-muted-foreground">Direct access to senior architects based right here in Muscat, Oman.</p>
              </div>
            </div>
          </div>
        </div>

        <div
          className="lg:w-1/2 w-full"
        >
          <div className="bg-white dark:bg-slate-900/50 p-8 md:p-12 rounded-[2.5rem] border border-border shadow-2xl backdrop-blur-xl relative">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/10 blur-3xl rounded-full pointer-events-none" />
            
            {isSuccess ? (
              <div className="flex flex-col items-center justify-center py-20 text-center space-y-6">
                <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center">
                  <CheckCircle2 className="w-10 h-10 text-primary" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-3xl font-display font-bold text-foreground">Message Received!</h3>
                  <p className="text-muted-foreground">Our consultants will reach out to you within the next 24 hours.</p>
                </div>
                <Button 
                  variant="outline" 
                  className="rounded-full mt-4" 
                  onClick={() => setIsSuccess(false)}
                >
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Full Name</Label>
                    <div className="relative">
                      <User className="absolute left-4 top-3.5 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="name"
                        required
                        placeholder="John Doe"
                        className="pl-12 h-12 bg-muted/20 border-border/50 rounded-xl focus-visible:ring-primary"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Work Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-3.5 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="email"
                        type="email"
                        required
                        placeholder="john@company.com"
                        className="pl-12 h-12 bg-muted/20 border-border/50 rounded-xl focus-visible:ring-primary"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="company" className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Company</Label>
                    <div className="relative">
                      <Building className="absolute left-4 top-3.5 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="company"
                        required
                        placeholder="Enterprise Inc."
                        className="pl-12 h-12 bg-muted/20 border-border/50 rounded-xl focus-visible:ring-primary"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="service" className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Requested Service</Label>
                    <Select
                      required
                      onValueChange={(value) => setFormData({ ...formData, service: value })}
                      value={formData.service}
                    >
                      <SelectTrigger className="h-12 bg-muted/20 border-border/50 rounded-xl focus-visible:ring-primary pl-4">
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                      <SelectContent className="rounded-xl border-border bg-background">
                        {services.map((service) => (
                          <SelectItem key={service} value={service} className="hover:bg-primary/10 transition-colors">
                            {service}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Project Details</Label>
                  <div className="relative">
                    <MessageSquare className="absolute left-4 top-4 w-4 h-4 text-muted-foreground" />
                    <Textarea
                      id="message"
                      required
                      placeholder="Tell us about your requirements..."
                      className="min-h-[120px] pl-12 pt-3.5 bg-muted/20 border-border/50 rounded-xl focus-visible:ring-primary"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                  </div>
                </div>

                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground text-lg font-bold rounded-xl shadow-xl shadow-primary/20 transition-all duration-300 group"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Processing Request...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      Request Free Consultation <Send className="w-5 h-5 ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </span>
                  )}
                </Button>
                
                <p className="text-[10px] text-center text-muted-foreground mt-4 uppercase tracking-[0.1em] font-medium italic">
                  Guaranteed secure & confidential communication.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeadForm;
