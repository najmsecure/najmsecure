import React from 'react';
import Navbar from './Navbar';
import LeadForm from './LeadForm';
import Footer from './Footer';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, MessageSquare } from 'lucide-react';

const ContactPage = () => {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-primary-foreground">
      <Navbar />
      
      <main className="pt-24">
        {/* Header Section */}
        <section className="py-20 px-6 bg-gradient-to-b from-primary/10 to-transparent">
          <div className="max-w-7xl mx-auto text-center space-y-4">
            <div
              className="text-primary font-bold tracking-widest text-xs uppercase"
            >
              Get In Touch
            </div>
            <h1
              className="text-5xl md:text-7xl font-display font-bold text-foreground"
            >
              Contact <span className="text-primary">NajmSecure</span>
            </h1>
            <p
              className="text-xl text-muted-foreground max-w-2xl mx-auto"
            >
              Have a question about our services or need to secure your infrastructure? 
              Our experts are ready to assist you.
            </p>
          </div>
        </section>

        {/* Contact Info Grid */}
        <section className="py-12 px-6">
          <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
            <div
              className="p-8 rounded-3xl bg-muted/30 border border-border/50 flex flex-col items-center text-center space-y-4"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                <Mail className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold">Email Us</h3>
              <p className="text-muted-foreground">General: info@najmsecure.com<br />Sales: sales@najmsecure.com</p>
            </div>

            <div
              className="p-8 rounded-3xl bg-muted/30 border border-border/50 flex flex-col items-center text-center space-y-4"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                <MapPin className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold">Visit Us</h3>
              <p className="text-muted-foreground">NajmSecure Tech<br />Muscat, Oman</p>
            </div>

            <div
              className="p-8 rounded-3xl bg-muted/30 border border-border/50 flex flex-col items-center text-center space-y-4"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                <MessageSquare className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold">Support</h3>
              <p className="text-muted-foreground">For urgent inquiries<br />sales@najmsecure.com</p>
            </div>
          </div>
        </section>

        {/* Lead Form Component */}
        <LeadForm />
      </main>

      <Footer />
    </div>
  );
};

export default ContactPage;
