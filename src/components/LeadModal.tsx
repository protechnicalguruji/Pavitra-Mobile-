/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  X, 
  Smartphone, 
  Wrench, 
  HelpCircle, 
  CheckCircle2, 
  MessageSquare, 
  PhoneCall, 
  Calculator, 
  CalendarDays, 
  Sparkles,
  MapPin,
  Clock
} from 'lucide-react';
import { STORES } from '../data';

interface LeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: 'exchange' | 'repair' | 'inquiry';
}

export default function LeadModal({ isOpen, onClose, initialTab = 'exchange' }: LeadModalProps) {
  const [activeTab, setActiveTab] = useState<'exchange' | 'repair' | 'inquiry'>(initialTab);
  
  // State for Exchange Form
  const [excBrand, setExcBrand] = useState('Apple');
  const [excModel, setExcModel] = useState('');
  const [excCondition, setExcCondition] = useState('excellent');
  const [excTarget, setExcTarget] = useState('New iPhone 15 Pro Max');
  const [estimatedValue, setEstimatedValue] = useState<number | null>(null);

  // State for Repair Form
  const [repModel, setRepModel] = useState('');
  const [repType, setRepType] = useState('Screen & Glass Restoration');
  const [repStore, setRepStore] = useState(STORES[0].name);
  const [repDate, setRepDate] = useState('');
  const [repTime, setRepTime] = useState('');
  
  // State for Inquiry Form
  const [inqCategory, setInqCategory] = useState('Smartphones');
  const [inqMessage, setInqMessage] = useState('');
  const [inqName, setInqName] = useState('');

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [submissionData, setSubmissionData] = useState<{ message: string; targetPhone: string } | null>(null);

  if (!isOpen) return null;

  const calculateExchange = (e: React.FormEvent) => {
    e.preventDefault();
    if (!excModel) return;

    // Simulate standard base algorithm for Gwalior area pricing
    let baseVal = 8000;
    if (excBrand === 'Apple') baseVal = 25000;
    else if (excBrand === 'Samsung') baseVal = 18000;
    else if (excBrand === 'OnePlus') baseVal = 14000;
    else if (excBrand === 'Google Pixel') baseVal = 15000;

    let multiplier = 1;
    if (excCondition === 'excellent') multiplier = 1.2;
    else if (excCondition === 'good') multiplier = 1.0;
    else multiplier = 0.7;

    const estimated = Math.round(baseVal * multiplier);
    setEstimatedValue(estimated);
  };

  const handleExchangeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalVal = estimatedValue ? `₹${estimatedValue.toLocaleString('en-IN')}` : 'To Be Evaluated Store-side';
    const message = `Halo Pavitra Mobile,%0A%0AI want to *Exchange* my old smartphone:%0A- *Device:* ${excBrand} ${excModel}%0A- *Condition Grade:* ${excCondition.toUpperCase()}%0A- *Estimated Value Range:* ${finalVal}%0A- *Target Phone Desired:* ${excTarget}%0A%0APlease verify real-time inventory and arrange an in-store valuation slot at your Phool Bagh or Lashkar branch. Thank you!`;
    
    setSubmissionData({
      message,
      targetPhone: STORES[0].phone
    });
    setFormSubmitted(true);
  };

  const handleRepairSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Halo Pavitra Mobile Support Node,%0A%0AI wish to *Book an expert repair slot*:%0A- *My Mobile Model:* ${repModel}%0A- *Issue Type:* ${repType}%0A- *Preferred Store:* ${repStore}%0A- *Ideal Date:* ${repDate}%0A- *Ideal Time:* ${repTime}%0A%0APlease confirm slot availability and assign a certified micro-soldering technician for my slot.`;
    
    setSubmissionData({
      message,
      targetPhone: STORES[0].phone
    });
    setFormSubmitted(true);
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Halo Pavitra Mobile team,%0A%0AI have an inquiry regarding *${inqCategory}*:%0A- *My Name:* ${inqName}%0A- *Details:* ${inqMessage}%0A%0APlease check availability of this item and share best offline offer available.`;
    
    setSubmissionData({
      message,
      targetPhone: STORES[0].phone
    });
    setFormSubmitted(true);
  };

  const triggerWhatsApp = () => {
    if (!submissionData) return;
    const whatsappUrl = `https://wa.me/919425112345?text=${submissionData.message}`;
    window.open(whatsappUrl, '_blank');
  };

  const triggerCall = () => {
    window.open('tel:+919425112345', '_self');
  };  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-white border border-slate-200/80 shadow-2xl text-slate-900 z-10 duration-200">
        
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-slate-100 bg-white p-6">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 border border-blue-105">
              <Sparkles className="h-5 w-5 animate-pulse" />
            </div>
            <div>
              <h3 className="font-display text-xl font-extrabold tracking-tight text-slate-900">Pavitra Showroom Solutions</h3>
              <p className="text-xs text-slate-500 font-semibold">Gwalior’s Highest Rated Smart Hub</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="rounded-full p-2 text-slate-400 hover:bg-slate-50 hover:text-slate-900 transition-colors duration-150"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {formSubmitted ? (
          /* SUCCESS SCREEN with real-time actionable handles */
          <div className="p-8 text-center flex flex-col items-center justify-center">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100 animate-bounce">
              <CheckCircle2 className="h-10 w-10" />
            </div>
            <h4 className="font-display text-2xl font-extrabold tracking-tight text-slate-900 mb-2">Request Formatted Successfully!</h4>
            <p className="text-slate-500 max-w-md mx-auto text-sm mb-6 leading-relaxed">
              We have compiled a premium showroom query format for your request. Send it via WhatsApp to dispatch live updates instantly or call our desk directly.
            </p>

            <div className="w-full max-w-md bg-slate-50 border border-slate-200/80 rounded-2xl p-5 mb-6 text-left">
              <div className="flex items-center gap-2 mb-3 border-b border-slate-100 pb-2">
                <MessageSquare className="h-4 w-4 text-emerald-500" />
                <span className="text-[10px] font-mono font-bold text-slate-400 tracking-wider uppercase">Compiled Query</span>
              </div>
              <p className="text-xs text-slate-700 font-sans whitespace-pre-wrap rounded-xl bg-white border border-slate-100 p-3 select-all overflow-y-auto max-h-32 leading-relaxed">
                {decodeURIComponent(submissionData?.message || '')}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
              <button
                onClick={triggerWhatsApp}
                className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white py-3.5 font-bold transition-all shadow-md shadow-emerald-600/10"
              >
                <MessageSquare className="h-5 w-5" />
                Proceed with WhatsApp
              </button>
              <button
                onClick={triggerCall}
                className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 py-3.5 font-bold transition-all"
              >
                <PhoneCall className="h-4 w-4 text-slate-500" />
                Call Showroom Desk
              </button>
            </div>
            <button
              onClick={() => {
                setFormSubmitted(false);
                setSubmissionData(null);
                setEstimatedValue(null);
              }}
              className="mt-6 text-xs text-blue-600 hover:underline font-bold"
            >
              Configure another query
            </button>
          </div>
        ) : (
          /* TAB LAYOUT */
          <div>
            {/* Tabs selector */}
            <div className="grid grid-cols-3 border-b border-slate-100 bg-slate-50/50 px-4">
              <button
                onClick={() => setActiveTab('exchange')}
                className={`py-4 text-xs sm:text-sm font-bold border-b-2 text-center transition-all duration-150 flex items-center justify-center gap-2 ${
                  activeTab === 'exchange' 
                    ? 'border-blue-600 text-blue-600 bg-blue-50/20' 
                    : 'border-transparent text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <Calculator className="h-4 w-4 animate-pulse" />
                <span>Exchange Value</span>
              </button>
              <button
                onClick={() => setActiveTab('repair')}
                className={`py-4 text-xs sm:text-sm font-bold border-b-2 text-center transition-all duration-150 flex items-center justify-center gap-2 ${
                  activeTab === 'repair' 
                    ? 'border-blue-600 text-blue-600 bg-blue-50/20' 
                    : 'border-transparent text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <Wrench className="h-4 w-4" />
                <span>Book Repair</span>
              </button>
              <button
                onClick={() => setActiveTab('inquiry')}
                className={`py-4 text-xs sm:text-sm font-bold border-b-2 text-center transition-all duration-150 flex items-center justify-center gap-2 ${
                  activeTab === 'inquiry' 
                    ? 'border-blue-600 text-blue-600 bg-blue-50/20' 
                    : 'border-transparent text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <HelpCircle className="h-4 w-4" />
                <span>Check Live Rates</span>
              </button>
            </div>

            {/* Tab Panel Content */}
            <div className="p-6 sm:p-8 max-h-[60vh] overflow-y-auto no-scrollbar">
              
              {/* EXCHANGE RATE ESTIMATOR */}
              {activeTab === 'exchange' && (
                <div className="space-y-6">
                  <div className="rounded-2xl bg-slate-50 p-5 border border-slate-200/60">
                    <h5 className="text-sm font-bold mb-2 flex items-center gap-1.5 text-slate-800">
                      <Smartphone className="h-4 w-4 text-blue-600" />
                      Step 1: Estimate Your Phone Value
                    </h5>
                    <form onSubmit={calculateExchange} className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 mb-1.5 uppercase tracking-widest">Device Brand</label>
                        <select 
                          value={excBrand} 
                          onChange={(e) => setExcBrand(e.target.value)}
                          className="w-full rounded-xl bg-white border border-slate-200 px-4 py-2.5 text-sm text-slate-850 focus:outline-none focus:border-blue-500 transition-colors"
                        >
                          <option value="Apple">Apple</option>
                          <option value="Samsung">Samsung</option>
                          <option value="OnePlus">OnePlus</option>
                          <option value="Google Pixel">Google Pixel</option>
                          <option value="Nothing">Nothing</option>
                          <option value="Motorola">Motorola</option>
                          <option value="Xiaomi">Xiaomi / Redmi</option>
                          <option value="Oppo">Oppo</option>
                          <option value="Vivo">Vivo</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 mb-1.5 uppercase tracking-widest">Exact Model Name</label>
                        <input 
                          type="text" 
                          placeholder="e.g. iPhone 13 Pro, S22 Ultra" 
                          required
                          value={excModel}
                          onChange={(e) => setExcModel(e.target.value)}
                          className="w-full rounded-xl bg-white border border-slate-200 px-4 py-2.5 text-sm text-slate-850 placeholder-slate-400 focus:outline-none focus:border-blue-500 transition-colors"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 mb-1.5 uppercase tracking-widest">Condition Assessment</label>
                        <select 
                          value={excCondition} 
                          onChange={(e) => setExcCondition(e.target.value)}
                          className="w-full rounded-xl bg-white border border-slate-200 px-4 py-2.5 text-sm text-slate-850 focus:outline-none focus:border-blue-500 transition-colors"
                        >
                          <option value="excellent">Excellent Grade (Zero Scratches & original parts)</option>
                          <option value="good">Good Grade (Minor micro-scratches, fully operational)</option>
                          <option value="fair">Fair Grade (Noticeable marks, screen intact)</option>
                        </select>
                      </div>

                      <div className="flex items-end">
                        <button
                          type="submit"
                          className="w-full rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold py-2.5 text-sm transition-all focus:ring-2 focus:ring-blue-500/20 flex items-center justify-center gap-1.5 shadow-sm"
                        >
                          <Calculator className="h-4 w-4" />
                          Calculate Value
                        </button>
                      </div>
                    </form>

                    {estimatedValue !== null && (
                      <div className="mt-5 p-4 rounded-xl bg-blue-50 border border-blue-100 text-center animate-fadeIn">
                        <span className="text-[10px] text-slate-450 font-bold block mb-1">Estimated Trade-in Value Range</span>
                        <span className="font-display text-2xl font-extrabold text-blue-600 tracking-tight">
                          ₹{(estimatedValue * 0.9).toLocaleString('en-IN')} - ₹{(estimatedValue * 1.1).toLocaleString('en-IN')}*
                        </span>
                        <p className="text-[10px] text-slate-400 mt-1">*Final evaluation will be validated by in-store technician after physical quality metrics check.</p>
                      </div>
                    )}
                  </div>

                  <form onSubmit={handleExchangeSubmit} className="space-y-4">
                    <div>
                      <h5 className="text-sm font-bold mb-3 flex items-center gap-1.5 text-slate-700">
                        <Smartphone className="h-4 w-4 text-blue-600" />
                        Step 2: Desired Upgrade Device
                      </h5>
                      <input 
                        type="text" 
                        placeholder="e.g. New iPhone 15 Pro Max, Galaxy S24 Ultra" 
                        required
                        value={excTarget}
                        onChange={(e) => setExcTarget(e.target.value)}
                        className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-sm text-slate-850 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-colors"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={!excModel}
                      className="w-full rounded-xl bg-slate-950 text-white font-bold py-3.5 text-sm transition-all hover:bg-slate-850 shadow-md flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <Sparkles className="h-4 w-4 animate-spin-slow" />
                      Create Showroom Upgrade Ticket
                    </button>
                  </form>
                </div>
              )}

              {/* EXPERT REPAIR APPOINTMENT */}
              {activeTab === 'repair' && (
                <form onSubmit={handleRepairSubmit} className="space-y-5">
                  <div className="bg-blue-50 border border-blue-100 p-4 rounded-2xl flex gap-3 text-slate-650 text-xs leading-relaxed">
                    <MapPin className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                    <p>
                      <strong className="text-slate-800 block font-bold">Genuine Parts & Express Calibration</strong>
                      Our Gwalior diagnostic labs operate complete dust-free chambers and micro-soldering solutions to service your premium smartphones without delay.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 mb-1.5 uppercase tracking-widest">Your Smartphone Model</label>
                      <input 
                        type="text" 
                        placeholder="e.g. iPhone 12 Pro Max, OnePlus 11" 
                        required
                        value={repModel}
                        onChange={(e) => setRepModel(e.target.value)}
                        className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-sm text-slate-850 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 mb-1.5 uppercase tracking-widest">Type of Issue</label>
                      <select 
                        value={repType}
                        onChange={(e) => setRepType(e.target.value)}
                        className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-sm text-slate-850 focus:outline-none focus:border-blue-500 focus:bg-white transition-colors"
                      >
                        <option value="Screen & Glass Restoration">Broken Screen / Glass Restoration</option>
                        <option value="OEM Graded Battery Swap">Battery Swapping / Draining Quick</option>
                        <option value="Component Motherboard Calibration">Motherboard Issues / Heating up</option>
                        <option value="Precision Port Replacement">Charging Port Unstable</option>
                        <option value="Water Spill Care">Liquid Infiltration Cleaning</option>
                        <option value="Unidentified Diagnostics">Diagnosis Needed (Unstable OS/Lag)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 mb-1.5 uppercase tracking-widest">Nearest Outlet Location</label>
                      <select 
                        value={repStore}
                        onChange={(e) => setRepStore(e.target.value)}
                        className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-sm text-slate-850 focus:outline-none focus:border-blue-500 focus:bg-white transition-colors"
                      >
                        {STORES.map((st) => (
                          <option key={st.id} value={st.name}>{st.name}</option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] font-bold text-[#2563EB] mb-1.5 uppercase tracking-widest">Preferred Date</label>
                        <input 
                          type="date" 
                          required
                          value={repDate}
                          onChange={(e) => setRepDate(e.target.value)}
                          className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3 py-3 text-sm text-slate-850 focus:outline-none focus:border-blue-500 focus:bg-white transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-[#2563EB] mb-1.5 uppercase tracking-widest">Ideal Slot</label>
                        <select 
                          required
                          value={repTime}
                          onChange={(e) => setRepTime(e.target.value)}
                          className="w-full rounded-xl bg-slate-50 border border-slate-200 px-2 py-3 text-sm text-slate-850 focus:outline-none focus:border-blue-500 focus:bg-white transition-colors"
                        >
                          <option value="">Select Time</option>
                          <option value="11:30 AM">11:30 AM - Morning</option>
                          <option value="1:30 PM">1:30 PM - Afternoon</option>
                          <option value="4:00 PM">4:00 PM - Evening</option>
                          <option value="7:00 PM">7:00 PM - Night</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 text-sm transition-all shadow-md flex items-center justify-center gap-2"
                  >
                    <CalendarDays className="h-4 w-4" />
                    Book Repair Specialist Now
                  </button>
                </form>
              )}

              {/* QUICK STOCK INQUIRY / CHECK RATES */}
              {activeTab === 'inquiry' && (
                <form onSubmit={handleInquirySubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 mb-1.5 uppercase tracking-widest">Your Name</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Ramesh Kumar" 
                        required
                        value={inqName}
                        onChange={(e) => setInqName(e.target.value)}
                        className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-sm text-slate-850 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 mb-1.5 uppercase tracking-widest">What are you looking for?</label>
                      <select 
                        value={inqCategory}
                        onChange={(e) => setInqCategory(e.target.value)}
                        className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-sm text-slate-850 focus:outline-none focus:border-blue-500 focus:bg-white transition-colors"
                      >
                        <option value="Smartphones">Brand New Flagship Smartphone</option>
                        <option value="Certified Pre-Owned Devices">Certified Pre-Owned (Like New State)</option>
                        <option value="Premium Audio / Wearables">AirPods / Watch Ultra / Accs</option>
                        <option value="Other customized requirements">Other Spares or Bulk Booking</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 mb-1.5 uppercase tracking-widest">Inquiry details</label>
                    <textarea 
                      rows={3}
                      placeholder="e.g. Is Google Pixel 8 Pro Bay Blue in stock? Also can I know what is the current price range after trade-in?" 
                      required
                      value={inqMessage}
                      onChange={(e) => setInqMessage(e.target.value)}
                      className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-sm text-slate-850 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 text-sm transition-all shadow-md flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="h-4 w-4" />
                    Query Availability Status
                  </button>
                </form>
              )}
            </div>

            {/* In-store assurance banner */}
            <div className="bg-slate-50 px-6 py-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-450 font-semibold">
              <div className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-slate-400 font-bold" />
                <span>Response time: Usually &lt; 15 mins during open hours</span>
              </div>
              <div className="flex gap-4">
                <span>✓ Lashkar Hub</span>
                <span>✓ Phool Bagh Plaza</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
