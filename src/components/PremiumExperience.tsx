/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Smartphone, ShieldCheck, HeartHandshake, Eye, MapPin, Sparkles } from 'lucide-react';

export default function PremiumExperience() {
  const handleScrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      const offset = 80;
      const elementPosition = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth',
      });
    }
  };

  const highpoints = [
    {
      title: 'Customer-First Approach',
      desc: 'We put your specific needs ahead of sales targets. Our consultants analyze your daily usage & constraints to recommend the perfect match.',
      icon: <HeartHandshake className="h-5 w-5 text-blue-600 mt-1 shrink-0" />
    },
    {
      title: 'Product Quality',
      desc: 'Every smartphone and accessory on our physical countertops is guaranteed 100% authentic, complete with official brand warranties.',
      icon: <ShieldCheck className="h-5 w-5 text-emerald-600 mt-1 shrink-0" />
    },
    {
      title: 'Service Excellence',
      desc: 'Our lab micro-soldering repairs and same-hour glass restorations are done using premium high-grade equipment under sterile cleanroom benches.',
      icon: <Eye className="h-5 w-5 text-purple-600 mt-1 shrink-0" />
    },
    {
      title: 'Long-Term Support',
      desc: 'Our relationship does not expire at the cashier desk. We offer professional eSIM migration assistance, safe data transfers, and continuous troubleshoot help.',
      icon: <Smartphone className="h-5 w-5 text-pink-600 mt-1 shrink-0" />
    }
  ];

  return (
    <section id="experience" className="relative z-10 bg-white py-16 sm:py-24 border-b border-slate-200/60 overflow-hidden">
      
      {/* Glow shapes */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[30%] left-[-10%] w-72 h-72 rounded-full bg-blue-100/10 blur-[90px]" />
        <div className="absolute bottom-[20%] right-[-10%] w-80 h-80 rounded-full bg-purple-100/10 blur-[100px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Large premium lifestyle image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-6 relative"
          >
            {/* Ambient behind-shadow effect */}
            <div className="absolute -inset-3 rounded-4xl bg-slate-100/60 blur-lg -z-10" />
            
            <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-square border border-slate-200 max-w-[500px] mx-auto lg:max-w-none">
              <img
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=700&h=700"
                alt="Pavitra Mobile Premium Customer Service Experience"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              {/* Corner soft accent gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-slate-950/20 via-transparent to-transparent pointer-events-none" />
              
              {/* Overlay Badge holding real info */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md rounded-2xl border border-slate-100 p-4 sm:p-5 shadow-lg flex items-center gap-4">
                <div className="h-10 w-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                  <MapPin className="h-5 w-5 animate-bounce" />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold text-slate-400 block uppercase tracking-wider">Lashkar & Phool Bagh</span>
                  <span className="text-xs sm:text-sm font-extrabold text-slate-900 block mt-0.5">Visitable 7 Days A Week</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Premium Experience Content */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-bold tracking-wide uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                Aesthetic Retail Standards
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Designed Around <br />
                <span className="text-blue-600">Your Peace of Mind</span>
              </h2>
              <p className="text-slate-500 text-sm sm:text-base font-semibold leading-relaxed">
                Pavitra Mobile is Gwalior's premium benchmark for customer satisfaction. We strive to bring the utmost respect and tech expertise to every single transaction.
              </p>
            </div>

            {/* Structured Highlights */}
            <div className="space-y-6">
              {highpoints.map((hp) => (
                <div key={hp.title} className="flex gap-4 items-start">
                  <div className="flex h-9 w-9 bg-slate-50 border border-slate-100 rounded-lg items-center justify-center shrink-0 mt-0.5">
                    {hp.icon}
                  </div>
                  <div>
                    <h4 className="font-display text-sm sm:text-md font-extrabold text-slate-900 tracking-wide mb-1">
                      {hp.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-500 font-semibold leading-relaxed leading-normal">
                      {hp.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Visit Store Button */}
            <div className="pt-2">
              <button
                onClick={handleScrollToContact}
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 hover:bg-slate-850 text-xs sm:text-sm font-bold text-white px-6 py-4 shadow-md shadow-slate-900/10 cursor-pointer transition-all duration-200"
              >
                <MapPin className="h-4.5 w-4.5 text-blue-500 shrink-0" />
                <span>Visit Our Store</span>
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
