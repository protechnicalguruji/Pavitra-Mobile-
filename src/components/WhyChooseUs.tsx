/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { 
  HeartHandshake, 
  Users, 
  Layers, 
  Wrench, 
  CheckCircle, 
  Smile,
  ShieldCheck
} from 'lucide-react';

export default function WhyChooseUs() {
  const trustFeatures = [
    {
      title: 'Genuine Guidance',
      desc: 'Expert purchasing advice to help you find the absolute right smartphone device, with zero pushy retail tactics.',
      icon: <HeartHandshake className="h-6 w-6 text-blue-600" />
    },
    {
      title: 'Professional Staff',
      desc: 'Certified engineers and tech consultants capable of explaining complex diagnostic logs & handling iOS / Android data moves.',
      icon: <Users className="h-6 w-6 text-emerald-600" />
    },
    {
      title: 'Wide Product Selection',
      desc: 'Instant physical showroom access to new flagships, compatible companion earbuds, and quality-checked certified hardware.',
      icon: <Layers className="h-6 w-6 text-purple-600" />
    },
    {
      title: 'Reliable Repairs',
      desc: 'Dust-free laminers, original brand battery transplants, and motherboard micro-soldering backed by real testing warranties.',
      icon: <Wrench className="h-6 w-6 text-amber-600" />
    },
    {
      title: 'Transparent Deals',
      desc: 'Clear itemized matrix assessments, device diagnostic logs visible to you, and official GST invoices on all transactions.',
      icon: <CheckCircle className="h-6 w-6 text-sky-600" />
    },
    {
      title: 'Customer Satisfaction',
      desc: 'Continuous post-purchase support assistance, quick eSIM configuration advice, and friendly troubleshooting procedures.',
      icon: <Smile className="h-6 w-6 text-pink-600" />
    }
  ];

  return (
    <section id="trust-us" className="relative z-10 bg-[#F1F5F9] py-16 sm:py-24 border-b border-slate-200/60 overflow-hidden">
      
      {/* Glow animations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[30%] left-[-10%] w-[450px] h-[450px] rounded-full bg-blue-100/10 blur-[120px]" />
        <div className="absolute bottom-[20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-emerald-100/10 blur-[130px]" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-bold tracking-wide uppercase mb-4 animate-pulse-slow">
            <ShieldCheck className="h-3.5 w-3.5" />
            STANDARDS OF RIGOR
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Why Customers Trust Us
          </h2>
          <p className="text-slate-500 text-sm sm:text-base mt-4 font-semibold">
            At Pavitra Mobile, transparency is not a marketing phrase; it is our physical business blueprint. Here is how we build long-term relationships in Gwalior.
          </p>
        </div>

        {/* 6 Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trustFeatures.map((feat, idx) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              viewport={{ once: true }}
              className="group relative flex flex-col justify-between rounded-3xl bg-white border border-slate-200/60 w-full p-6 sm:p-8 hover:shadow-lg hover:border-slate-350 transition-all duration-300"
            >
              <div>
                {/* Icon Circle */}
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-50 border border-slate-100 group-hover:bg-blue-50 group-hover:border-blue-100 transition-colors duration-300 mb-6">
                  {feat.icon}
                </div>

                <h3 className="font-display text-lg font-bold text-slate-900 tracking-tight mb-2.5 transition-colors group-hover:text-blue-600">
                  {feat.title}
                </h3>
                
                <p className="text-xs sm:text-sm text-slate-500 font-semibold leading-relaxed font-sans">
                  {feat.desc}
                </p>
              </div>

              {/* Verified Ribbon */}
              <div className="mt-6 pt-4 border-t border-slate-50 flex items-center justify-between text-[10px] text-slate-400 font-mono font-bold tracking-wider">
                <span>VERIFIED STANDARD</span>
                <span className="text-emerald-500 flex items-center gap-1 font-sans">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Active
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
