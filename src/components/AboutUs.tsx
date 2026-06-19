/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ShieldCheck, Award, ThumbsUp, Sparkles } from 'lucide-react';

export default function AboutUs() {
  const missionCards = [
    {
      title: 'Trust',
      desc: 'Building long-term customer relationships through honesty and transparency in every transaction.',
      icon: <ShieldCheck className="h-6 w-6 text-blue-600" />,
      tagline: 'Honesty First',
    },
    {
      title: 'Quality',
      desc: 'Delivering completely reliable devices, authentic accessories, and certified professional repair services.',
      icon: <Award className="h-6 w-6 text-emerald-600" />,
      tagline: 'Guaranteed Standards',
    },
    {
      title: 'Satisfaction',
      desc: 'Helping every single customer find the absolute right mobile solution tailored to their budget & needs.',
      icon: <ThumbsUp className="h-6 w-6 text-purple-600" />,
      tagline: 'Client-First Culture',
    },
  ];

  return (
    <section id="about" className="relative z-10 bg-white py-16 sm:py-24 border-b border-slate-200/60 overflow-hidden">
      {/* Visual background accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[10%] left-[-5%] w-80 h-80 rounded-full bg-blue-100/30 blur-[100px]" />
        <div className="absolute bottom-[15%] right-[-5%] w-96 h-96 rounded-full bg-emerald-50/40 blur-[130px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* About Section Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16 sm:mb-20">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-bold tracking-wide uppercase animate-pulse-slow">
              <Sparkles className="h-3.5 w-3.5" />
              Established Excellence
            </div>
            
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Trusted Mobile Solutions <br />
              <span className="text-blue-600">for Every Customer</span>
            </h2>

            <p className="text-slate-650 text-base sm:text-lg leading-relaxed font-sans">
              Pavitra Mobile is a trusted mobile store in Gwalior offering a wide range of smartphones, mobile accessories, expert repair services, and exchange solutions. Our goal is to provide customers with reliable products, honest guidance, and excellent after-sales support. Whether you're upgrading to a flagship device, repairing your current phone, or looking for quality accessories, we're here to help.
            </p>

            <div className="pt-2">
              <div className="inline-flex items-center gap-3 p-4 rounded-2xl bg-emerald-50/60 border border-emerald-100/80 shadow-xs max-w-xl">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 font-extrabold text-sm">
                  ✓
                </div>
                <p className="text-xs sm:text-sm text-slate-700 font-semibold leading-relaxed">
                  We also offer carefully quality-checked certified devices.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="absolute -inset-4 rounded-3xl bg-slate-100/50 [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] pointer-events-none" />
            <div className="relative rounded-3xl border border-slate-200 bg-slate-50/50 p-8 shadow-sm">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 block mb-2">INTEGRITY MATRIX</span>
              <h4 className="font-display text-xl font-bold text-slate-900 mb-4">Gwalior's Direct Retail Trust</h4>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="h-2 w-2 rounded-full bg-blue-600 shrink-0 mt-2" />
                  <p className="text-xs text-slate-605 leading-relaxed">
                    <strong>100% Brand Warranties: </strong>All new smartphone boxes opened in front of you with real-time digital activation invoices.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="h-2 w-2 rounded-full bg-emerald-600 shrink-0 mt-2" />
                  <p className="text-xs text-slate-605 leading-relaxed">
                    <strong>Vetted Diagnostic Assurances: </strong>Every service and hardware replacement runs under strict quality audits.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="h-2 w-2 rounded-full bg-purple-600 shrink-0 mt-2" />
                  <p className="text-xs text-slate-605 leading-relaxed">
                    <strong>Post-Purchase Support Room: </strong>Complete data migrations, SIM configurations, and hardware backup audits.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mission Section: Three Animated Cards */}
        <div className="border-t border-slate-100 pt-16">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#2563eb] font-bold block mb-3">Our Core Philosophy</span>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Our Mission Built on Integrity</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {missionCards.map((mc, idx) => (
              <motion.div
                key={mc.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="group relative flex flex-col rounded-3xl bg-slate-50 hover:bg-white border border-slate-205/60 w-full p-6 sm:p-8 hover:shadow-lg hover:border-slate-350 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white border border-slate-200 group-hover:bg-blue-50 group-hover:border-blue-100 transition-colors duration-300">
                    {mc.icon}
                  </div>
                  <span className="text-[9px] font-mono tracking-wider font-bold text-slate-400 bg-slate-100 px-2.5 py-0.5 rounded-full block uppercase">{mc.tagline}</span>
                </div>

                <h4 className="font-display text-xl font-bold text-slate-900 tracking-tight mb-3">
                  Our {mc.title}
                </h4>
                
                <p className="text-xs sm:text-sm text-slate-500 group-hover:text-slate-605 leading-relaxed font-sans">
                  {mc.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
