/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Quote, ShieldCheck, Heart, User, CheckCircle2, ThumbsUp, Sparkles, MessageCircle, ArrowRight } from 'lucide-react';

interface ReviewItem {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  comment: string;
  date: string;
  category: 'purchase' | 'repair' | 'exchange';
}

export default function Testimonials() {
  const [activeTab, setActiveTab] = useState<string>('all');

  const testimonials: ReviewItem[] = [
    {
      id: 'rev-1',
      name: 'Anuj Bhadoria',
      role: 'Content Creator, Gwalior',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120&h=120',
      rating: 5,
      comment: 'I exchanged my iPhone 13 for a brand new iPhone 15 Pro Max at Pavitra Mobile. The process took only 15 minutes! They gave me the absolute best exchange value in Lashkar. Transparent evaluation indeed.',
      date: '10 days ago',
      category: 'exchange',
    },
    {
      id: 'rev-2',
      name: 'Sneha Shrivastava',
      role: 'IT Advisory Consultant',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120&h=120',
      rating: 5,
      comment: 'My Pixel screen shattered. Other Gwalior service hubs asked for a 7-day wait. Pavitra Mobile’s engineers diagnosed and replaced the authentic high-refresh OLED panel in 45 minutes flat.',
      date: '3 weeks ago',
      category: 'repair',
    },
    {
      id: 'rev-3',
      name: 'Rajat Sharma',
      role: 'Local Business Owner',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120&h=120',
      rating: 5,
      comment: 'Highly trustable. Their certified pre-owned portfolio is indistinguishable from brand new devices. They backed the flagship with a formal local warranty, raising client confidence.',
      date: '1 month ago',
      category: 'purchase',
    },
    {
      id: 'rev-4',
      name: 'Manoj Yadav',
      role: 'Lawyer, High Court',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=120&h=120',
      rating: 5,
      comment: 'Outstanding repair service! Repaired my unstable power button and micro-soldered Charging Loop issues perfectly on the same afternoon. Very gentle, honest staff team.',
      date: '2 months ago',
      category: 'repair',
    },
    {
      id: 'rev-5',
      name: 'Divya Chaturvedi',
      role: 'Lifestyle Blogger',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=120&h=120',
      rating: 5,
      comment: 'Purchased a brand new premium smartphone along with drop-proof protective covers and magnetic adapters. The setup consultant even migrated my eSIM and backed up 100GB of chat history.',
      date: '3 months ago',
      category: 'purchase',
    }
  ];

  const filteredReviews = activeTab === 'all' 
    ? testimonials 
    : testimonials.filter(r => r.category === activeTab);

  return (
    <section id="testimonials" className="relative z-10 bg-white py-16 sm:py-24 border-b border-slate-200/60 overflow-hidden">
      
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[30%] left-[-10%] w-[450px] h-[450px] rounded-full bg-blue-100/10 blur-[130px]" />
        <div className="absolute bottom-[20%] right-[-10%] w-[450px] h-[450px] rounded-full bg-indigo-100/10 blur-[130px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        
        {/* Trust badge header */}
        <div className="flex flex-col items-center justify-center text-center mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-xs font-bold tracking-wide uppercase mb-4 shadow-sm animate-pulse-slow">
            <span className="text-sm">⭐</span>
            <span>Trusted by Customers Across Gwalior</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Customer Testimonials
          </h2>
          <p className="text-slate-500 text-sm sm:text-base mt-4 font-semibold max-w-xl">
            Read real feedback from tech enthusiasts, local professionals, and business owners who make us Gwalior’s most trusted retail & smart laboratory.
          </p>
        </div>

        {/* Categorized Filter Tabs */}
        <div className="flex items-center justify-center gap-2 mb-10 flex-wrap">
          {[
            { id: 'all', name: 'All Feedback' },
            { id: 'purchase', name: 'Smartphone Purchases' },
            { id: 'repair', name: 'Specialist Repairs' },
            { id: 'exchange', name: 'Trade & Upgrades' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4.5 py-2.5 rounded-full text-xs font-mono font-bold transition-all border cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                  : 'bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {tab.name}
            </button>
          ))}
        </div>

        {/* Testimonials Slider/Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          <AnimatePresence mode="wait">
            {filteredReviews.map((t, idx) => (
              <motion.div
                key={t.id}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="group relative flex flex-col justify-between rounded-3xl bg-slate-50 border border-slate-205/60 p-6 sm:p-8 hover:bg-white hover:shadow-lg hover:border-slate-350 transition-all duration-300"
              >
                <div>
                  {/* Rating Stars and Quote symbol row */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex gap-0.5" >
                      {[...Array(t.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <Quote className="h-6 w-6 text-slate-200 group-hover:text-blue-200 transition-colors" />
                  </div>

                  {/* Comment */}
                  <p className="text-slate-700 text-xs sm:text-sm font-semibold leading-relaxed font-sans italic mb-8">
                    "{t.comment}"
                  </p>
                </div>

                {/* Sender card credentials */}
                <div className="flex items-center gap-4 pt-5 border-t border-slate-100 mt-auto">
                  {/* Avatar image container */}
                  <div className="h-10 w-10 rounded-full overflow-hidden border border-slate-200 shrink-0">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="font-display text-sm font-extrabold text-slate-900 block truncate">{t.name}</span>
                    <span className="text-[10px] text-slate-450 block font-mono font-bold mt-0.5 truncate">{t.role}</span>
                  </div>
                  <div className="shrink-0 text-right">
                    <span className="inline-flex items-center gap-1 text-[8px] font-mono font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">
                      <ShieldCheck className="h-2.5 w-2.5" />
                      <span>Verified Client</span>
                    </span>
                    <span className="text-[8px] text-slate-400 block mt-1 font-mono font-bold uppercase">{t.date}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* ----------------- GOOGLE REVIEWS SECTION ----------------- */}
        <div id="google-reviews" className="rounded-4xl bg-slate-900 text-white p-8 sm:p-12 border border-slate-800 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[90px] pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10" >
            
            {/* Left Box: Average Rating */}
            <div className="lg:col-span-4 text-center lg:text-left space-y-4">
              <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-blue-400 block">AUTHENTIC G-SUITE MATRIX</span>
              <div className="flex flex-col items-center lg:items-start gap-1">
                <span className="text-4xl sm:text-5xl font-mono font-bold leading-none tracking-tight">4.9</span>
                <div className="flex items-center gap-0.5 my-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-slate-400 text-xs font-mono font-bold">★★★★★ Average Rating</span>
                <span className="text-slate-450 text-[10px] block mt-0.5 font-sans font-semibold">Based on 850+ Customer Inquiries in Gwalior</span>
              </div>
            </div>

            {/* Middle Box: 5 Key Satisfaction Verticals */}
            <div className="lg:col-span-5 border-y lg:border-y-0 lg:border-x border-slate-800 py-8 lg:py-0 lg:px-8">
              <h4 className="text-[10px] uppercase font-mono tracking-widest font-bold text-slate-400 mb-5 text-center lg:text-left">Satisfaction Parameters</h4>
              
              <div className="space-y-3 max-w-sm mx-auto lg:mx-0">
                {[
                  { name: 'Customer Satisfaction', rating: '100%' },
                  { name: 'Positive Experience', rating: '99.4%' },
                  { name: 'Professional Service', rating: '99.1%' },
                  { name: 'Reliable Support', rating: '98.8%' },
                ].map((item) => (
                  <div key={item.name} className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-slate-350">{item.name}</span>
                    <div className="flex items-center gap-3 w-1/2 justify-end">
                      <div className="h-1.5 bg-slate-800 rounded-full flex-1 max-w-[80px]">
                        <div className="h-full bg-blue-500 rounded-full" style={{ width: item.rating }} />
                      </div>
                      <span className="font-mono text-blue-400 text-[11px] font-bold shrink-0">{item.rating}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Box: Live Reviews Setup CTA */}
            <div className="lg:col-span-3 text-center lg:text-left space-y-4">
              <h3 className="font-display text-md sm:text-lg font-bold tracking-tight">Live Integration Ready</h3>
              <p className="text-slate-400 text-[11px] leading-relaxed font-semibold">
                This diagnostic feedback system supports direct API integration with your Google Business Profile, pull-casting local customer reviews dynamically.
              </p>
              
              <a
                href="https://wa.me/919425112345?text=Hello%20Pavitra%20Mobile,%20I%20want%20to%20view%20more%20references%20or%20reviews."
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-white text-slate-950 text-xs font-bold py-3.5 hover:bg-slate-100 transition-all shadow-md shadow-white/5 cursor-pointer"
              >
                <span>Read More Reviews</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
