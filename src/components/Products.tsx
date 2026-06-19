/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { SMARTPHONES, ACCESSORIES } from '../data';
import { 
  Phone, 
  MessageSquare, 
  Sparkles, 
  ChevronRight, 
  Layers, 
  Check, 
  Filter, 
  Zap,
  Tag,
  Star,
  Smartphone
} from 'lucide-react';

interface ProductsProps {
  onOpenTicket: (tab?: 'exchange' | 'repair' | 'inquiry') => void;
}

export default function Products({ onOpenTicket }: ProductsProps) {
  const [activeTab, setActiveTab] = useState<'smartphones' | 'accessories'>('smartphones');
  const [selectedBrand, setSelectedBrand] = useState<string>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const smartphoneBrands = ['All', 'Apple', 'Samsung', 'Nothing', 'OnePlus', 'Google', 'Motorola'];
  const accessoryCategories = ['All', 'audio', 'wearable', 'power'];

  const filteredSmartphones = selectedBrand === 'All'
    ? SMARTPHONES
    : SMARTPHONES.filter(p => p.brand === selectedBrand);

  const filteredAccessories = selectedBrand === 'All'
    ? ACCESSORIES
    : ACCESSORIES.filter(a => a.category === selectedBrand.toLowerCase());

  const handleCopySpec = (specText: string, itemId: string) => {
    navigator.clipboard.writeText(specText);
    setCopiedId(itemId);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const getWhatsAppLink = (brand: string, modelOrName: string) => {
    const text = `Halo Pavitra Mobile,%0A%0AI am checking live in-store stock and pre-booking discount rates for *${brand} ${modelOrName}*. Please let me know current offers and color variants available at Lashkar or Phool Bagh branches.`;
    return `https://wa.me/919425112345?text=${text}`;
  };

  return (
    <section id="smartphones" className="relative z-10 bg-[#F1F5F9] py-16 border-b border-slate-200/40 overflow-hidden">
      
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 right-1/4 w-[350px] h-[350px] rounded-full bg-blue-500/[0.03] blur-[90px]" />
        <div className="absolute bottom-1/3 left-1/4 w-[400px] h-[400px] rounded-full bg-indigo-500/[0.03] blur-[100px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-bold tracking-wide mb-4">
            <Zap className="h-3 w-3" />
            LIVE INVENTORY SHOWROOM
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
            Explore Premium Selections
          </h2>
          <p className="text-slate-650 text-base sm:text-md leading-relaxed">
            Meticulously vetted original flagships, certified pre-owned devices, and companion audio devices calibrated to absolute performance standards.
          </p>
        </div>

        {/* Categories Tab Selector & Core Filter Row */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 pb-6 border-b border-slate-200 mb-8">
          
          {/* Main Collection Type */}
          <div className="flex bg-slate-200/60 p-1 rounded-full border border-slate-300/40 w-full sm:w-auto shadow-xs">
            <button
              onClick={() => {
                setActiveTab('smartphones');
                setSelectedBrand('All');
              }}
              className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'smartphones'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              <Smartphone className="h-4 w-4" />
              <span>Smartphones Showcase</span>
            </button>
            <button
              onClick={() => {
                setActiveTab('accessories');
                setSelectedBrand('All');
              }}
              className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'accessories'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              <Layers className="h-4 w-4" />
              <span>Premium Accessories</span>
            </button>
          </div>

          {/* Quick Filter Pill Buttons depending on catalog selection */}
          <div className="flex items-center gap-2 max-w-full overflow-x-auto no-scrollbar scroll-smooth">
            <div className="flex items-center gap-1.5 text-slate-400 text-xs font-bold mr-2 whitespace-nowrap shrink-0">
              <Filter className="h-3.5 w-3.5" />
              <span>Filter:</span>
            </div>
            
            {activeTab === 'smartphones' ? (
              // Smartphone Brand filters
              smartphoneBrands.map((brand) => (
                <button
                  key={brand}
                  onClick={() => setSelectedBrand(brand)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                    selectedBrand === brand
                      ? 'bg-white border border-slate-300 text-slate-900 shadow-xs'
                      : 'bg-slate-200/40 text-slate-600 border border-slate-200/40 hover:text-slate-950 hover:bg-slate-200/80'
                  }`}
                >
                  {brand}
                </button>
              ))
            ) : (
              // Accessories Category filters
              accessoryCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedBrand(cat === 'All' ? 'All' : cat)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer ${
                    selectedBrand === (cat === 'All' ? 'All' : cat)
                      ? 'bg-white border border-slate-300 text-slate-900 shadow-xs'
                      : 'bg-slate-200/40 text-slate-600 border border-slate-200/40 hover:text-slate-950 hover:bg-slate-200/80'
                  }`}
                >
                  {cat}
                </button>
              ))
            )}
          </div>

        </div>

        {/* GRID DISPLAY */}
        {activeTab === 'smartphones' ? (
          
          /* SMARTPHONE SHOWCASE LISTING */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSmartphones.map((phone) => (
              <div
                key={phone.id}
                className="group relative flex flex-col justify-between rounded-3xl bg-white border border-slate-200/60 p-6 hover:shadow-lg hover:border-slate-350 transition-all duration-350"
              >
                
                {/* Floating Tags Top Bar */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-mono tracking-widest text-[#2563EB] font-bold uppercase">{phone.brand}</span>
                  </div>
                  {phone.badge && (
                    <span className="rounded-full bg-blue-50 border border-blue-100 px-2.5 py-0.5 text-[9px] font-bold text-blue-600">
                      {phone.badge}
                    </span>
                  )}
                </div>

                {/* LUXURY DEVICE GRAPHIC FRAME (Replaces traditional raw images) */}
                <div className="relative w-full h-52 rounded-2xl overflow-hidden bg-slate-50 border border-slate-100 flex items-center justify-center p-4 mb-4">
                  
                  {/* Subtle lighting backdrop */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${phone.imagePlaceholderColor} opacity-10`} />
                  
                  {/* Smartphone graphic wireframe representation */}
                  <div className="relative w-28 h-40 rounded-[28px] bg-slate-900 border-[3px] border-slate-800 shadow-xl flex flex-col p-2 select-none group-hover:scale-102 transition-transform duration-350 text-white">
                    {/* Punch hole camera notch */}
                    <div className="h-1.5 w-6 rounded-full bg-black mx-auto shrink-0" />
                    
                    {/* Decorative abstract lines inside graphic */}
                    <div className="flex-1 flex flex-col justify-between mt-3 px-1.5">
                      <div className="space-y-1">
                        <div className="h-1 w-1/2 bg-slate-800 rounded" />
                        <div className="h-1 w-full bg-slate-850 rounded" />
                      </div>

                      {/* Brand glyph placeholder */}
                      <div className="flex items-center justify-between text-[6px] font-mono text-slate-500">
                        <span>Pavitra</span>
                        <span>Showroom</span>
                      </div>
                    </div>
                  </div>

                  {/* Absolute visual float badges overlay */}
                  <div className="absolute bottom-3 left-3 flex flex-wrap gap-1">
                    {phone.tags.slice(0, 2).map((tg) => (
                      <span key={tg} className="px-2 py-0.5 rounded bg-slate-900/10 border border-slate-200/40 text-[8px] text-slate-600 font-bold uppercase">
                        {tg}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Info and Specifications block */}
                <div>
                  <h3 className="font-display text-lg font-extrabold tracking-tight text-slate-900 mb-1.5">{phone.model}</h3>
                  <p className="text-xs text-slate-500 font-sans leading-relaxed mb-4 line-clamp-2">{phone.highlight}</p>
                  
                  {/* Core hardware metrics list */}
                  <div className="rounded-2xl bg-slate-50 p-4 border border-slate-100/80 space-y-2 mb-4">
                    <div className="flex items-start justify-between gap-4 text-[11px]">
                      <span className="text-slate-400 font-semibold font-sans shrink-0">Processor:</span>
                      <span className="text-slate-700 font-mono font-medium text-right">{phone.specs.processor}</span>
                    </div>
                    <div className="flex items-start justify-between gap-4 text-[11px]">
                      <span className="text-slate-400 font-semibold shrink-0">Screen rate:</span>
                      <span className="text-slate-700 font-mono font-medium text-right">{phone.specs.screen}</span>
                    </div>
                    <div className="flex items-start justify-between gap-4 text-[11px]">
                      <span className="text-slate-400 font-semibold shrink-0">Optics:</span>
                      <span className="text-slate-700 font-mono font-medium text-right">{phone.specs.camera}</span>
                    </div>
                    <div className="flex items-start justify-between gap-4 text-[11px]">
                      <span className="text-slate-400 font-semibold shrink-0">Battery:</span>
                      <span className="text-slate-700 font-mono font-medium text-right">{phone.specs.battery}</span>
                    </div>
                  </div>

                  {/* Colors and Store availability stats */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] text-slate-450 font-bold">Colors:</span>
                      <div className="flex items-center gap-1">
                        {phone.specs.colors.map((col) => (
                          <span 
                            key={col.name} 
                            style={{ backgroundColor: col.hex }} 
                            title={col.name}
                            className="h-3 w-3 rounded-full border border-slate-200" 
                          />
                        ))}
                      </div>
                    </div>
                    
                    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-50 border border-emerald-100 text-[9px] text-emerald-600 font-mono font-bold">
                      <span className="h-1 w-1 rounded-full bg-emerald-500" />
                      <span>Available</span>
                    </span>
                  </div>
                </div>

                {/* Core transaction actions */}
                <div className="grid grid-cols-2 gap-2 mt-auto">
                  <a
                    href="tel:+919425112345"
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 py-3 hover:bg-slate-50 transition-all bg-white"
                  >
                    <Phone className="h-3.5 w-3.5 text-slate-455" />
                    <span>Call Store</span>
                  </a>
                  
                  <a
                    href={getWhatsAppLink(phone.brand, phone.model)}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 text-xs font-bold text-white py-3 hover:bg-slate-850 transition-all shadow-md shadow-slate-900/10"
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span>Check Stock</span>
                  </a>
                </div>

              </div>
            ))}
          </div>

        ) : (
          
          /* ACCESSORIES DISPLAY CATALOG */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredAccessories.map((acc) => (
              <div
                key={acc.id}
                className="group relative flex flex-col justify-between rounded-3xl bg-white border border-slate-200/60 p-5 hover:shadow-md hover:border-slate-350 transition-all duration-300"
              >
                
                {/* Meta Header */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 font-bold">{acc.brand}</span>
                  <div className="flex items-center gap-0.5 text-amber-500 font-mono text-xs">
                    <Star className="h-3 w-3 fill-amber-500" />
                    <span>{acc.rating}</span>
                  </div>
                </div>

                {/* Accessory Illustration Backdrop placeholder */}
                <div className="relative w-full h-40 rounded-2xl overflow-hidden bg-slate-50 border border-slate-100 mb-4 flex items-center justify-center p-3">
                  <div className={`absolute inset-0 bg-gradient-to-tr ${acc.imagePlaceholderColor} opacity-10`} />
                  
                  {/* Graphic layout of dynamic device companion */}
                  <div className="relative h-20 w-20 rounded-2xl bg-white border border-slate-200/60 shadow-xs flex items-center justify-center group-hover:scale-105 transition-all">
                    <Layers className="h-8 w-8 text-slate-400 group-hover:text-blue-600 transition-colors" />
                  </div>

                  <span className="absolute bottom-2 right-2 text-[8px] font-mono font-bold uppercase bg-slate-900/10 px-1.5 py-0.5 rounded text-slate-600">
                    {acc.category}
                  </span>
                </div>

                {/* Data Fields */}
                <div className="mb-4">
                  <h4 className="font-display text-sm font-bold text-slate-900 mb-1.5 tracking-tight group-hover:text-blue-600 transition-colors">
                    {acc.name}
                  </h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed min-h-[32px] mb-3">{acc.highlight}</p>
                  
                  <div className="text-[10px] text-slate-400 border-t border-slate-100 pt-2 font-sans">
                    <span className="text-slate-400 block font-semibold">Compatibility check:</span>
                    <span className="text-slate-600 block font-mono mt-0.5">{acc.compatibility}</span>
                  </div>
                </div>

                {/* Instant Action links */}
                <div className="grid grid-cols-2 gap-2 mt-auto">
                  <a
                    href="tel:+917514054321"
                    className="flex items-center justify-center gap-1 rounded-xl border border-slate-200 text-[10px] font-bold text-slate-700 py-2.5 hover:bg-slate-50 bg-white"
                  >
                    <Phone className="h-3 w-3 text-slate-450" />
                    <span>Call Unit</span>
                  </a>
                  <a
                    href={getWhatsAppLink(acc.brand, acc.name)}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-1 rounded-xl bg-slate-900 text-[10px] font-bold text-white py-2.5 hover:bg-slate-800 shadow-xs"
                  >
                    <MessageSquare className="h-3 w-3" />
                    <span>WhatsApp</span>
                  </a>
                </div>

              </div>
            ))}
          </div>

        )}

        {/* Dynamic inventory notice */}
        <div className="mt-12 text-center max-w-xl mx-auto p-6 rounded-3xl bg-white border border-slate-200/60 shadow-sm">
          <p className="text-xs text-slate-500 leading-relaxed">
            * Our live Gwalior inventory updates in real-time. Call or WhatsApp our desks directly to request models/variants not listed above. We also assist in securing specialized international variants upon booking.
          </p>
          <button
            onClick={() => onOpenTicket('inquiry')}
            className="text-xs text-blue-600 hover:text-blue-700 mt-2.5 font-display font-extrabold focus:outline-none"
          >
            Check customized spares availability →
          </button>
        </div>

      </div>
    </section>
  );
}
