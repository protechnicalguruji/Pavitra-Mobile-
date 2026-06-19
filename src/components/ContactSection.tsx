/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MapPin, 
  Phone, 
  MessageSquare, 
  Clock, 
  Send, 
  CheckCircle2, 
  Mail, 
  Sparkles, 
  Instagram, 
  Facebook, 
  Globe,
  Map,
  MessageCircle
} from 'lucide-react';
import { STORES } from '../data';

interface ContactSectionProps {
  onOpenTicket: (tab?: 'exchange' | 'repair' | 'inquiry') => void;
}

export default function ContactSection({ onOpenTicket }: ContactSectionProps) {
  const [selectedBranchId, setSelectedBranchId] = useState(STORES[0].id);
  const selectedBranch = STORES.find(st => st.id === selectedBranchId) || STORES[0];

  // Form states
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
    service: 'Smartphone Inquiry',
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setFormSubmitted(true);
      setFormData({
        name: '',
        phone: '',
        email: '',
        message: '',
        service: 'Smartphone Inquiry',
      });
    }, 1500);
  };

  const handleWhatsAppDirect = (number: string) => {
    const baseText = "Hello Pavitra Mobile, I registered an inquiry from your web portal. Please sync with me.";
    window.open(`https://wa.me/${number.replace(/\s+/g, '')}?text=${encodeURIComponent(baseText)}`, '_blank');
  };

  return (
    <section id="contact" className="relative z-10 bg-[#F1F5F9] py-16 sm:py-24 border-b border-slate-200/40 overflow-hidden">
      
      {/* Visual background ambient glow highlights */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[20%] right-[-10%] w-[450px] h-[450px] bg-blue-100/10 blur-[130px] rounded-full" />
        <div className="absolute bottom-[20%] left-[-10%] w-[500px] h-[500px] bg-purple-100/10 blur-[140px] rounded-full" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-105 text-blue-600 text-xs font-bold tracking-wide uppercase mb-4">
            <Mail className="h-3.5 w-3.5 animate-pulse" />
            CONNECT WITH PAVITRA MOBILE
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Contact Our Gwalior Desk
          </h2>
          <p className="text-slate-500 text-sm sm:text-base mt-4 font-semibold max-w-xl mx-auto">
            Have questions about smartphone inventory, exchange valuations, or clinical repair turnaround times? Write to us or call our outlets instantly.
          </p>
        </div>

        {/* Branch Quick Switcher Header */}
        <div className="flex justify-center bg-white p-1.5 rounded-2xl border border-slate-205 max-w-md mx-auto mb-12 shadow-xs">
          {STORES.map((st) => (
            <button
              key={st.id}
              onClick={() => setSelectedBranchId(st.id)}
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedBranchId === st.id
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-405 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{st.id === 'lashkar-branch' ? 'Lashkar Branch' : 'Lohiya Bazaar'}</span>
            </button>
          ))}
        </div>

        {/* MODERN SPLIT LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          
          {/* LEFT SIDE: LARGE CONTACT FORM */}
          <div className="lg:col-span-7 bg-white rounded-4xl border border-slate-200/60 p-6 sm:p-10 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 border border-blue-100 text-blue-600">
                  <Send className="h-4 w-4" />
                </span>
                <h3 className="font-display text-xl font-extrabold text-slate-800 tracking-tight">
                  Inquiry Registry
                </h3>
              </div>

              <AnimatePresence mode="wait">
                {!formSubmitted ? (
                  <motion.form
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleFormSubmit}
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name input */}
                      <div>
                        <label className="block text-[11px] font-mono font-bold uppercase text-slate-400 mb-1.5">Full Name</label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="e.g. Rahul Sharma"
                          className="w-full px-4 py-3.5 rounded-xl border border-slate-205 text-xs sm:text-sm font-semibold text-slate-900 bg-slate-50 focus:outline-none focus:bg-white focus:border-blue-500 hover:border-slate-350 transition-all font-sans"
                        />
                      </div>

                      {/* Phone input */}
                      <div>
                        <label className="block text-[11px] font-mono font-bold uppercase text-slate-400 mb-1.5">Phone Number</label>
                        <input
                          type="tel"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="e.g. +91 94251 12345"
                          className="w-full px-4 py-3.5 rounded-xl border border-slate-205 text-xs sm:text-sm font-semibold text-slate-900 bg-slate-50 focus:outline-none focus:bg-white focus:border-blue-500 hover:border-slate-350 transition-all font-sans"
                        />
                      </div>
                    </div>

                    {/* Email input */}
                    <div>
                      <label className="block text-[11px] font-mono font-bold uppercase text-slate-400 mb-1.5">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="e.g. rahul@gmail.com"
                        className="w-full px-4 py-3.5 rounded-xl border border-slate-205 text-xs sm:text-sm font-semibold text-slate-900 bg-slate-50 focus:outline-none focus:bg-white focus:border-blue-500 hover:border-slate-350 transition-all font-sans"
                      />
                    </div>

                    {/* Preferred Service Dropdown */}
                    <div>
                      <label className="block text-[11px] font-mono font-bold uppercase text-slate-400 mb-1.5">Preferred Service</label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3.5 rounded-xl border border-slate-205 text-xs sm:text-sm font-semibold text-slate-900 bg-slate-50 focus:outline-none focus:bg-white focus:border-blue-500 hover:border-slate-350 transition-all font-sans"
                      >
                        <option value="Smartphone Inquiry">Smartphone Inquiry</option>
                        <option value="Repair">Repair</option>
                        <option value="Accessories">Accessories</option>
                        <option value="Exchange">Exchange</option>
                        <option value="General Inquiry">General Inquiry</option>
                      </select>
                    </div>

                    {/* Message description box */}
                    <div>
                      <label className="block text-[11px] font-mono font-bold uppercase text-slate-400 mb-1.5">Your Message & Model Details</label>
                      <textarea
                        name="message"
                        required
                        rows={4}
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Detail your request, device model, budget, or repair symptoms..."
                        className="w-full px-4 py-3.5 rounded-xl border border-slate-205 text-xs sm:text-sm font-semibold text-slate-900 bg-slate-50 focus:outline-none focus:bg-white focus:border-blue-500 hover:border-slate-350 transition-all font-sans resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs sm:text-sm font-bold text-white py-4 shadow-md shadow-blue-500/10 cursor-pointer disabled:opacity-50 transition-all duration-200"
                    >
                      {loading ? (
                        <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <>
                          <span>Submit Request</span>
                          <Send className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-6 text-center space-y-4 bg-slate-50 rounded-2xl border border-slate-200"
                  >
                    <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500">
                      <CheckCircle2 className="h-7 w-7" />
                    </div>
                    <h3 className="font-display text-slate-900 text-lg font-bold tracking-tight">Inquiry Successfully Lodged</h3>
                    <p className="text-slate-500 text-xs sm:text-sm font-semibold leading-relaxed font-sans max-w-sm mx-auto">
                      Thank you for contacting Pavitra Mobile. Our representative will verify stock grids & trace back to sync your request in an hour.
                    </p>
                    <button
                      type="button"
                      onClick={() => setFormSubmitted(false)}
                      className="text-xs font-bold text-blue-600 hover:text-blue-500 underline"
                    >
                      File Another Registry Inquiry
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* RIGHT SIDE: BUSINESS INFORMATION */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            
            {/* Store Information Details Card */}
            <div className="bg-white rounded-4xl border border-slate-200/60 p-6 sm:p-8 space-y-6">
              
              <div className="flex items-center gap-2 mb-4">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 border border-emerald-100 text-emerald-600">
                  <Clock className="h-4 w-4" />
                </span>
                <h3 className="font-display text-lg font-bold text-slate-900 tracking-tight">
                  Branch Information
                </h3>
              </div>

              {/* Display Specific Branch Coordinates dynamically */}
              <div className="space-y-4 font-sans">
                
                {/* Store Name Title */}
                <div className="font-display font-black text-slate-850 text-md tracking-tight block">
                  {selectedBranch.name}
                </div>

                {/* 📍 Address */}
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-blue-600 shrink-0 mt-1" />
                  <div>
                    <span className="text-[10px] text-slate-400 block uppercase font-mono tracking-wider font-bold">📍 Store Address</span>
                    <span className="text-slate-700 text-xs font-semibold block leading-relaxed mt-0.5">{selectedBranch.address}</span>
                  </div>
                </div>

                {/* Landmark info */}
                <div className="flex items-start gap-4">
                  <Map className="h-4 w-4 text-cyan-600 shrink-0 mt-1" />
                  <div>
                    <span className="text-[10px] text-slate-450 block uppercase font-mono tracking-wider font-bold">Landmark Info</span>
                    <span className="text-slate-650 text-xs font-semibold block mt-0.5">{selectedBranch.landmark}</span>
                  </div>
                </div>

                {/* Working Hours */}
                <div className="flex items-start gap-3">
                  <Clock className="h-4 w-4 text-emerald-600 shrink-0 mt-1" />
                  <div>
                    <span className="text-[10px] text-slate-400 block uppercase font-mono tracking-wider font-bold">Working Hours</span>
                    <span className="text-emerald-600 text-xs font-bold block mt-0.5">{selectedBranch.timings}</span>
                  </div>
                </div>

                {/* Hotline Phone */}
                <div className="flex items-start gap-3">
                  <Phone className="h-4 w-4 text-purple-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] text-slate-400 block uppercase font-mono tracking-wider font-bold">Showroom Desk Hotline</span>
                    <a href={`tel:${selectedBranch.phone.replace(/\s+/g, '')}`} className="text-slate-900 hover:text-blue-500 text-xs font-mono font-bold block mt-0.5">{selectedBranch.phone}</a>
                  </div>
                </div>

              </div>

              {/* Direct Buttons triggers */}
              <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-2.5">
                {/* 📞 Call Button */}
                <a
                  href={`tel:${selectedBranch.phone.replace(/\s+/g, '')}`}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl border border-slate-250 text-[11px] font-bold text-slate-700 hover:bg-slate-50 hover:text-slate-950 transition-all"
                >
                  <Phone className="h-3.5 w-3.5 text-slate-400" />
                  Call Hotline
                </a>

                {/* 💬 WhatsApp Button */}
                <button
                  type="button"
                  onClick={() => handleWhatsAppDirect(selectedBranch.phone)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-[11px] font-bold text-white transition-all shadow-xs cursor-pointer"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  WhatsApp Us
                </button>
              </div>

              {/* Social Channels row */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-center lg:justify-start gap-4 text-slate-400">
                <span className="text-[10px] font-mono font-bold tracking-widest uppercase">Direct Reels:</span>
                <a href="https://instagram.com/pavitramobiles" target="_blank" rel="noreferrer" className="hover:text-pink-600 transition-colors">
                  <Instagram className="h-4.5 w-4.5" />
                </a>
                <a href="https://facebook.com/pavitra_mobiles" target="_blank" rel="noreferrer" className="hover:text-blue-600 transition-colors">
                  <Facebook className="h-4.5 w-4.5" />
                </a>
                <a href="https://threads.net/@pavitra_mobiles" target="_blank" rel="noreferrer" className="hover:text-slate-950 transition-colors">
                  <Globe className="h-4.5 w-4.5" />
                </a>
              </div>

            </div>

            {/* 🗺 Interactive Maps Preview Frame */}
            <div className="bg-slate-50 rounded-4xl border border-slate-200/60 overflow-hidden flex-1 min-h-[220px] relative hover:shadow-xs transition-shadow">
              <iframe
                src={selectedBranch.mapEmbedUrl}
                className="absolute inset-0 w-full h-full border-0 grayscale hover:grayscale-0 opacity-90 hover:opacity-100 transition-all duration-300"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`${selectedBranch.name} Maps Frame`}
              />
              <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md rounded-lg border border-slate-100 px-2.5 py-1 text-[9px] font-mono text-slate-500 pointer-events-none shadow-xs">
                <span>Google Maps View</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
