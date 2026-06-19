/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, CheckCircle2, Sparkles, Send } from 'lucide-react';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    // Simulate API registration call
    setTimeout(() => {
      setLoading(false);
      setSubscribed(true);
      setEmail('');
    }, 1200);
  };

  return (
    <section className="relative z-10 bg-slate-950 py-16 sm:py-24 overflow-hidden border-b border-slate-800">
      
      {/* Dynamic modern glow backdrops */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[20%] w-[500px] h-[500px] rounded-full bg-blue-500/10 blur-[130px]" />
        <div className="absolute bottom-[-20%] right-[10%] w-[500px] h-[500px] rounded-full bg-indigo-500/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        
        <div className="max-w-4xl mx-auto rounded-3xl bg-slate-900 border border-slate-800 p-8 sm:p-12 lg:p-16 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/10 rounded-full blur-[80px] pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            
            {/* Wording labels */}
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold tracking-wider uppercase font-mono">
                <Sparkles className="h-3.5 w-3.5 text-blue-400" />
                STAY UPDATED DESK
              </span>
              
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight">
                Stay Updated with Pavitra Mobile
              </h2>
              
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed font-semibold max-w-lg">
                Get instant notifications about fresh Android & iPhone imports, special exchange valuations, companion accessory sales, and micro-diagnostics lab insights.
              </p>
            </div>

            {/* Email form container */}
            <div className="lg:col-span-5">
              <AnimatePresence mode="wait">
                {!subscribed ? (
                  <motion.form
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    onSubmit={handleSubmit}
                    className="space-y-3"
                  >
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500 pointer-events-none" />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email address"
                        className="w-full pl-12 pr-4 py-4 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs sm:text-sm font-semibold placeholder:text-slate-600 focus:outline-none focus:border-blue-500 hover:border-slate-700 transition-all font-sans"
                        disabled={loading}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading || !email}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:bg-blue-600/50 disabled:cursor-not-allowed text-xs sm:text-sm font-bold text-white py-4 shadow-md shadow-blue-500/10 cursor-pointer transition-all duration-200"
                    >
                      {loading ? (
                        <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <>
                          <span>Subscribe Now</span>
                          <Send className="h-3.5 w-3.5" />
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="rounded-2xl bg-zinc-900 border border-emerald-500/10 p-6 text-center space-y-3"
                  >
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <h3 className="font-display text-white text-md font-bold tracking-tight">Subscription Successful!</h3>
                    <p className="text-slate-400 text-[11px] font-semibold leading-relaxed font-sans">
                      Thank you for trusting Pavitra Mobile. You are officially in our loop for premium smartphone releases.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
