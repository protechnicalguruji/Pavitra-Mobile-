/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calculator, 
  Search, 
  HelpCircle, 
  Sparkles, 
  Maximize2, 
  Layers, 
  TrendingUp, 
  Globe, 
  BookOpen, 
  Users, 
  CheckCircle,
  Smartphone,
  ChevronRight,
  Shield,
  Heart,
  MessageSquare
} from 'lucide-react';

interface CompareDevice {
  name: string;
  brand: string;
  price: number;
  cpu: string;
  screen: string;
  camera: string;
  battery: string;
}

export default function FutureScalabilityHub() {
  const [activeTab, setActiveTab2] = useState<'emi' | 'compare' | 'assist'>('emi');

  // EMI Calculator States
  const [phonePrice, setPhonePrice] = useState<number>(79999);
  const [interestTerm, setInterestTerm] = useState<number>(9); // 9 months by default
  const interestRate = 12; // 12% annual flat rate for financing

  const calculateMonthlyEMI = () => {
    const r = interestRate / 12 / 100;
    const n = interestTerm;
    const emi = (phonePrice * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    return Math.round(emi);
  };

  const totalPayment = calculateMonthlyEMI() * interestTerm;
  const totalInterest = totalPayment - phonePrice;

  // Comparison States
  const compareDevices: CompareDevice[] = [
    { name: 'iPhone 15 Pro Max', brand: 'Apple', price: 154900, cpu: 'A17 Pro (3nm)', screen: '6.7" Super Retina XDR LTPO 120Hz', camera: '48MP Main + 12MP 5x Optical', battery: '4441 mAh (25W Wire)' },
    { name: 'Galaxy S24 Ultra', brand: 'Samsung', price: 129900, cpu: 'Snapdragon 8 Gen 3', screen: '6.8" Dynamic AMOLED 2X 120Hz', camera: '200MP Main + 50MP 5x Optical', battery: '5000 mAh (45W Wire)' },
    { name: 'Pixel 8 Pro', brand: 'Google', price: 106900, cpu: 'Google Tensor G3', screen: '6.7" Super Actua Display 120Hz', camera: '50MP Main + 48MP 5x Optical', battery: '5050 mAh (30W Wire)' },
    { name: 'OnePlus 12', brand: 'OnePlus', price: 64999, cpu: 'Snapdragon 8 Gen 3', screen: '6.82" 2K Oriental AMOLED 120Hz', camera: '50MP Main + 64MP 3x Periscope', battery: '5400 mAh (100W SuperVOOC)' }
  ];

  const [compareA, setCompareA] = useState<string>(compareDevices[0].name);
  const [compareB, setCompareB] = useState<string>(compareDevices[1].name);

  const deviceA = compareDevices.find(d => d.name === compareA) || compareDevices[0];
  const deviceB = compareDevices.find(d => d.name === compareB) || compareDevices[1];

  // AI Assistant States
  const [aiInput, setAiInput] = useState('');
  const [aiHistory, setAiHistory] = useState<Array<{ sender: 'user' | 'ai'; text: string }>>([
    { sender: 'ai', text: 'Namaste! I am Pavitra Mobile’s AI Shopping Assistant. Ask me anything about stock variants, repair estimates, or calculate EMIs.' }
  ]);
  const [isAiTyping, setIsAiTyping] = useState(false);

  const handleAiSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiInput.trim()) return;

    const userMsg = aiInput;
    setAiHistory(prev => [...prev, { sender: 'user', text: userMsg }]);
    setAiInput('');
    setIsAiTyping(true);

    setTimeout(() => {
      let aiResponse = "Our sales desks at Topi Bazar & Lohiya Bazaar can assist with that model immediately! Let me know if you would like me to compile a WhatsApp inquiry for you.";
      
      const query = userMsg.toLowerCase();
      if (query.includes('emi') || query.includes('finance') || query.includes('loan')) {
        aiResponse = "Yes! We support standard financing models including HDFC Consumer Loans, Bajaj Finserv, and IDFC First Bank at both branches in Gwalior. You can calculate estimates directly on the EMI calculator tab here!";
      } else if (query.includes('iphone') || query.includes('apple')) {
        aiResponse = "We carry 100% genuine brand-new iPhones and premium pre-owned iPhones tested with a 45-point diagnostic matrix. Let me know your desired storage variant!";
      } else if (query.includes('repair') || query.includes('screen') || query.includes('battery')) {
        aiResponse = "Our smart diagnostics lab provides microscope-guided motherboard soldering and pressure-sealed screen lamination. Most repairs are resolved within 45 to 60 minutes!";
      } else if (query.includes('exchange') || query.includes('old phone')) {
        aiResponse = "Get the highest exchange value in Lashkar! Bring your previous device for a quick physical test, and we will deduct its certified value from your new phone purchase instantly.";
      }

      setAiHistory(prev => [...prev, { sender: 'ai', text: aiResponse }]);
      setIsAiTyping(false);
    }, 1000);
  };

  const scaleCoreItems = [
    { icon: <Globe className="h-5 w-5 text-blue-500" />, title: 'Multi-Language UI', desc: 'Saves dynamic Hindi and English language translations seamlessly.' },
    { icon: <BookOpen className="h-5 w-5 text-indigo-500" />, title: 'Premium Blog & Offers', desc: 'Dedicated timeline channel showing global tech releases and exclusive deals.' },
    { icon: <Users className="h-5 w-5 text-emerald-500" />, title: 'Client Account Console', desc: 'Secure panel to trace device repair statuses and purchase histories.' },
    { icon: <Layers className="h-5 w-5 text-amber-500" />, title: 'Product Catalog Matrix', desc: 'Future-ready hooks to plug live inventory schemas and database syncing.' }
  ];

  return (
    <section id="scalability-hub" className="relative z-10 bg-slate-50 py-16 sm:py-24 border-b border-slate-200/50 overflow-hidden font-sans">
      
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[20%] left-[5%] w-[450px] h-[450px] rounded-full bg-blue-100/10 blur-[130px]" />
        <div className="absolute bottom-[10%] right-[5%] w-[450px] h-[450px] rounded-full bg-indigo-100/10 blur-[130px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-bold tracking-wide uppercase mb-4">
            <Sparkles className="h-4 w-4" />
            Interactive Solutions Core
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Premium Client &amp; Innovation Desk
          </h2>
          <p className="text-slate-500 text-sm sm:text-base mt-4 font-semibold max-w-xl mx-auto">
            Interact with our consumer calculators, compare state-of-the-art flagships side-by-side, or preview future smart services designed for Pavitra Mobile outlets.
          </p>
        </div>

        {/* Outer Split Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* LEFT COLUMN: INTERACTIVE PLAYGROUND (7 COLS) */}
          <div className="lg:col-span-7 bg-white rounded-4xl border border-slate-200/60 shadow-sm overflow-hidden flex flex-col justify-between">
            
            {/* Playground Toolbar Tabs */}
            <div className="grid grid-cols-3 border-b border-slate-100 bg-slate-50/50">
              <button
                onClick={() => setActiveTab2('emi')}
                className={`py-4 text-xs sm:text-sm font-bold border-b-2 text-center transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  activeTab === 'emi' 
                    ? 'border-blue-600 text-blue-600 bg-white' 
                    : 'border-transparent text-slate-500 hover:text-slate-900 hover:bg-slate-100/40'
                }`}
              >
                <Calculator className="h-4 w-4 shrink-0" />
                <span>EMI Calculator</span>
              </button>

              <button
                onClick={() => setActiveTab2('compare')}
                className={`py-4 text-xs sm:text-sm font-bold border-b-2 text-center transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  activeTab === 'compare' 
                    ? 'border-blue-600 text-blue-600 bg-white' 
                    : 'border-transparent text-slate-500 hover:text-slate-900 hover:bg-slate-100/40'
                }`}
              >
                <Search className="h-4 w-4 shrink-0" />
                <span>Compare Specs</span>
              </button>

              <button
                onClick={() => setActiveTab2('assist')}
                className={`py-4 text-xs sm:text-sm font-bold border-b-2 text-center transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  activeTab === 'assist' 
                    ? 'border-blue-600 text-blue-600 bg-white' 
                    : 'border-transparent text-slate-500 hover:text-slate-900 hover:bg-slate-100/40'
                }`}
              >
                <TrendingUp className="h-4 w-4 shrink-0" />
                <span>AI Assistant Demo</span>
              </button>
            </div>

            {/* Panel Contents */}
            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between min-h-[380px]">
              <AnimatePresence mode="wait">
                
                {/* 1. EMI CALCULATOR PANEL */}
                {activeTab === 'emi' && (
                  <motion.div
                    key="emi-calc"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-6 flex-1 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-4">
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 border border-blue-100 text-blue-600">
                          <Calculator className="h-4 w-4" />
                        </span>
                        <h4 className="font-display font-black text-slate-800 text-base">Consumer Finance Calculator</h4>
                      </div>
                      <p className="text-slate-500 text-xs font-semibold leading-relaxed mb-6">
                        Instantly calculate estimate easy monthly installments (EMI) for your next premium smartphone. We partner with Bajaj Finserv, HDFC Finance, and IDFC First.
                      </p>

                      <div className="space-y-5">
                        {/* Device Price Input Slider */}
                        <div>
                          <div className="flex justify-between text-xs font-bold font-mono text-slate-650 mb-1.5">
                            <span>Desired Phone Cost</span>
                            <span className="text-blue-600 text-sm">₹{phonePrice.toLocaleString('en-IN')}</span>
                          </div>
                          <input 
                            type="range" 
                            min="20000" 
                            max="180000" 
                            step="5000"
                            value={phonePrice}
                            onChange={(e) => setPhonePrice(Number(e.target.value))}
                            className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
                          />
                          <div className="flex justify-between text-[9px] font-mono text-slate-400 mt-1">
                            <span>₹20,000</span>
                            <span>₹1,00000</span>
                            <span>₹1,80,000</span>
                          </div>
                        </div>

                        {/* Tenure Selector */}
                        <div>
                          <label className="block text-[10px] font-mono font-bold uppercase text-slate-400 mb-2">Repayment Tenure</label>
                          <div className="grid grid-cols-4 gap-2">
                            {[3, 6, 9, 12].map((m) => (
                              <button
                                key={m}
                                type="button"
                                onClick={() => setInterestTerm(m)}
                                className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                                  interestTerm === m
                                    ? 'bg-blue-600 border-blue-600 text-white shadow-xs'
                                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                                }`}
                              >
                                {m} Months
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Output Results */}
                    <div className="mt-8 grid grid-cols-2 gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-100 text-center sm:text-left">
                      <div>
                        <span className="text-[10px] font-mono font-bold uppercase text-slate-400 block">Monthly Instalment</span>
                        <span className="font-display text-2xl font-black text-blue-600 tracking-tight block mt-1">
                          ₹{calculateMonthlyEMI().toLocaleString('en-IN')} <span className="text-xs font-sans text-slate-400 font-bold">/ mo</span>
                        </span>
                        <span className="text-[9px] font-sans text-slate-450 block mt-1">Calculated @ {interestRate}% flat APR</span>
                      </div>

                      <div className="border-l border-slate-200/80 pl-4 sm:pl-6">
                        <span className="text-[10px] font-mono font-bold uppercase text-slate-400 block">Total Repayment Desk</span>
                        <span className="font-sans text-sm font-bold text-slate-700 block mt-1">
                          ₹{totalPayment.toLocaleString('en-IN')}
                        </span>
                        <span className="text-[10px] font-mono font-semibold text-emerald-600 block mt-0.5">
                          Total Interest: ₹{totalInterest.toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>

                  </motion.div>
                )}

                {/* 2. SPECIFICATION COMPARE PANEL */}
                {activeTab === 'compare' && (
                  <motion.div
                    key="compare-spec"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-6 flex-1 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-4">
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 border border-blue-100 text-blue-600">
                          <Search className="h-4 w-4" />
                        </span>
                        <h4 className="font-display font-black text-slate-800 text-base">Flagship Head-to-Head Compare</h4>
                      </div>
                      <p className="text-slate-500 text-xs font-semibold leading-relaxed mb-6">
                        Review architectural differences between current elite devices before processing trade valuations or booking orders.
                      </p>

                      {/* Dropdown switchers */}
                      <div className="grid grid-cols-2 gap-4 mb-6">
                        <div>
                          <label className="block text-[10px] uppercase font-mono tracking-wider font-bold text-slate-400 mb-1.5">Device Model A</label>
                          <select
                            value={compareA}
                            onChange={(e) => setCompareA(e.target.value)}
                            className="w-full text-xs font-bold text-slate-800 bg-slate-50 border border-slate-200 px-3.5 py-2.5 rounded-xl focus:outline-none focus:border-blue-500 transition-colors"
                          >
                            {compareDevices.map(d => (
                              <option key={d.name} value={d.name} disabled={d.name === compareB}>{d.name}</option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-[10px] uppercase font-mono tracking-wider font-bold text-slate-400 mb-1.5">Device Model B</label>
                          <select
                            value={compareB}
                            onChange={(e) => setCompareB(e.target.value)}
                            className="w-full text-xs font-bold text-slate-800 bg-slate-50 border border-slate-200 px-3.5 py-2.5 rounded-xl focus:outline-none focus:border-blue-500 transition-colors"
                          >
                            {compareDevices.map(d => (
                              <option key={d.name} value={d.name} disabled={d.name === compareA}>{d.name}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Spec Grid Matrix */}
                      <div className="rounded-2xl border border-slate-200/65 overflow-clip divide-y divide-slate-100 text-xs font-sans">
                        
                        {/* Title Row */}
                        <div className="grid grid-cols-3 bg-slate-50/55 p-3 font-semibold text-slate-400 font-mono text-[9px] uppercase tracking-wider">
                          <span>SPECIFICATION</span>
                          <span>{deviceA.name}</span>
                          <span>{deviceB.name}</span>
                        </div>

                        {/* Price Row */}
                        <div className="grid grid-cols-3 p-3 items-center">
                          <span className="font-bold text-slate-500">MSRP Rate (Approx.)</span>
                          <span className="font-extrabold text-slate-850">₹{deviceA.price.toLocaleString('en-IN')}</span>
                          <span className="font-extrabold text-slate-850">₹{deviceB.price.toLocaleString('en-IN')}</span>
                        </div>

                        {/* CPU Row */}
                        <div className="grid grid-cols-3 p-3 items-center">
                          <span className="font-mono text-[10px] font-bold text-slate-400">Processor</span>
                          <span className="font-semibold text-slate-700">{deviceA.cpu}</span>
                          <span className="font-semibold text-slate-700">{deviceB.cpu}</span>
                        </div>

                        {/* Display Row */}
                        <div className="grid grid-cols-3 p-3 items-center">
                          <span className="font-mono text-[10px] font-bold text-slate-400">Display panel</span>
                          <span className="font-semibold text-slate-750">{deviceA.screen}</span>
                          <span className="font-semibold text-slate-750">{deviceB.screen}</span>
                        </div>

                        {/* Camera Row */}
                        <div className="grid grid-cols-3 p-3 items-center">
                          <span className="font-mono text-[10px] font-bold text-slate-400">Optics sensor</span>
                          <span className="font-semibold text-slate-750">{deviceA.camera}</span>
                          <span className="font-semibold text-slate-750">{deviceB.camera}</span>
                        </div>

                      </div>
                    </div>

                  </motion.div>
                )}

                {/* 3. AI SHOPPING ASSISTANT PANEL */}
                {activeTab === 'assist' && (
                  <motion.div
                    key="ai-assist"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.25 }}
                    className="flex-1 flex flex-col justify-between overflow-hidden"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 border border-blue-105 text-blue-600">
                          <Sparkles className="h-4 w-4 animate-spin-slow" />
                        </span>
                        <h4 className="font-display font-black text-slate-800 text-base">AI Shopping & Support assistant</h4>
                      </div>
                      <p className="text-slate-500 text-xs font-semibold leading-relaxed mb-4">
                        Get instant details regarding certified repairs, specific storage model availability, customized spares, or showroom locations.
                      </p>
                    </div>

                    {/* Chat interface box */}
                    <div className="flex-1 border border-slate-200/70 rounded-2xl bg-slate-50/50 p-4 flex flex-col gap-3 min-h-[180px] max-h-[220px] overflow-y-auto no-scrollbar justify-items-end mb-4 shadow-inner" >
                      {aiHistory.map((msg, idx) => (
                        <div
                          key={idx}
                          className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                          <div className={`max-w-[85%] rounded-2xl p-3 text-xs leading-relaxed font-semibold font-sans ${
                            msg.sender === 'user'
                              ? 'bg-blue-600 text-white rounded-br-none'
                              : 'bg-white border border-slate-205 text-slate-700 rounded-bl-none shadow-xs'
                          }`} >
                            {msg.text}
                          </div>
                        </div>
                      ))}
                      {isAiTyping && (
                        <div className="flex justify-start">
                          <div className="bg-white border border-slate-150 rounded-2xl rounded-bl-none p-3 shadow-xs flex items-center gap-1.5" >
                            <span className="h-1.5 w-1.5 bg-blue-600 rounded-full animate-bounce" />
                            <span className="h-1.5 w-1.5 bg-blue-600 rounded-full animate-bounce [animation-delay:0.2s]" />
                            <span className="h-1.5 w-1.5 bg-blue-600 rounded-full animate-bounce [animation-delay:0.4s]" />
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Chat inputs row */}
                    <form onSubmit={handleAiSend} className="flex gap-2">
                      <input 
                        type="text" 
                        required
                        value={aiInput}
                        onChange={(e) => setAiInput(e.target.value)}
                        placeholder="Say: 'Do you carry iPhones?' or 'How is repair estimated?'"
                        className="flex-1 bg-slate-50 border border-slate-205 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-blue-500 transition-all font-sans"
                        disabled={isAiTyping}
                      />
                      <button
                        type="submit"
                        disabled={isAiTyping || !aiInput.trim()}
                        className="px-4.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-xs cursor-pointer select-none border border-blue-550 transition-all shadow-xs shrink-0 flex items-center justify-center"
                      >
                        Ask Assistant
                      </button>
                    </form>

                  </motion.div>
                )}

              </AnimatePresence>
            </div>

          </div>

          {/* RIGHT COLUMN: SCALABILITY CAPABILITIES DETAILS FOR ROADMAP (5 COLS) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            
            {/* Core Capability Roadmap Showcase Card */}
            <div className="bg-slate-900 text-white rounded-4xl border border-slate-800 p-6 sm:p-8 space-y-6 flex flex-col justify-between h-full shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-72 h-72 bg-blue-600/10 rounded-full blur-[80px] pointer-events-none" />
              
              <div className="relative z-10" >
                
                <div className="flex items-center gap-2 mb-6">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/15 border border-blue-500/25 text-blue-400">
                    <Layers className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <span className="text-[9px] uppercase font-mono tracking-widest text-slate-400 block font-bold">OUTLET SCALABILITY MATRIX</span>
                    <h3 className="font-display text-lg font-bold text-white tracking-tight leading-none mt-1">
                      Our Digital Roadmap
                    </h3>
                  </div>
                </div>

                <p className="text-slate-400 text-xs sm:text-xs leading-relaxed font-semibold font-sans">
                  The modular micro-architecture of Pavitra Mobile’s portal is optimized to accommodate full enterprise databases without structural modifications.
                </p>

                {/* RoadMap Bullet Steps */}
                <div className="space-y-4.5 mt-8 font-sans">
                  {scaleCoreItems.map((item, idx) => (
                    <div key={idx} className="flex gap-3.5 group">
                      <div className="h-9 w-9 rounded-xl bg-slate-950 border border-slate-800 shadow-xs flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 duration-200">
                        {item.icon}
                      </div>
                      <div>
                        <span className="text-white text-xs font-bold block leading-snug group-hover:text-blue-400 transition-colors">{item.title}</span>
                        <span className="text-slate-400 text-[11px] leading-normal block mt-0.5">{item.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>

              </div>

              {/* Verified Badge */}
              <div className="pt-6 border-t border-slate-850 mt-8 flex items-center gap-3 relative z-10 text-[10px] text-slate-450 font-mono font-bold uppercase tracking-wider">
                <Shield className="h-4.5 w-4.5 text-blue-500" />
                <span>Enterprise Grade Architecture Verified</span>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
