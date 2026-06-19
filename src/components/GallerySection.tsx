/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Image as ImageIcon, X, ZoomIn, Eye, Sparkles } from 'lucide-react';

interface GalleryItem {
  id: string;
  category: string;
  title: string;
  desc: string;
  imageUrl: string;
}

export default function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [lightboxImage, setLightboxImage] = useState<GalleryItem | null>(null);

  const categories = [
    { id: 'all', name: 'All Photos' },
    { id: 'interior', name: 'Store Interior' },
    { id: 'exterior', name: 'Store Exterior' },
    { id: 'smartphones', name: 'Smartphones' },
    { id: 'accessories', name: 'Accessories' },
    { id: 'repair', name: 'Repair Workspace' },
    { id: 'customers', name: 'Happy Customers' },
  ];

  const galleryItems: GalleryItem[] = [
    {
      id: 'gal-1',
      category: 'interior',
      title: 'Luxury Retail Lounge',
      desc: 'Elegant, climate-controlled consulting benches with personal screens.',
      imageUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800&h=600',
    },
    {
      id: 'gal-2',
      category: 'exterior',
      title: 'Our Premium Facade',
      desc: 'Located in the prime tech district, welcoming you with elite showcase panels.',
      imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800&h=1000',
    },
    {
      id: 'gal-3',
      category: 'smartphones',
      title: 'Flagship Showpieces',
      desc: 'Live experience desk holding premium iPhone, Samsung, and Pixel flagships.',
      imageUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=800&h=600',
    },
    {
      id: 'gal-4',
      category: 'accessories',
      title: 'Curated Audio & Spares',
      desc: 'Genuine premium companion gears, GaN chargers, and magnetic covers.',
      imageUrl: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&q=80&w=800&h=600',
    },
    {
      id: 'gal-5',
      category: 'repair',
      title: 'Cleanroom Diagnostics Rail',
      desc: 'Microscope-guided micro-soldering labs keeping systems static-free.',
      imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=800&h=600',
    },
    {
      id: 'gal-6',
      category: 'customers',
      title: 'Smiles of Handover Joy',
      desc: 'Local Gwalior customers celebrating prompt, zero-compromise flagships.',
      imageUrl: 'https://images.unsplash.com/photo-1556740734-7f95cb9350df?auto=format&fit=crop&q=80&w=800&h=600',
    },
    {
      id: 'gal-7',
      category: 'interior',
      title: 'Interactive Test Bars',
      desc: 'Touch and feel latest devices before finalizing your dream choice.',
      imageUrl: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&q=80&w=800&h=600',
    },
    {
      id: 'gal-8',
      category: 'smartphones',
      title: 'Certified Devices Stack',
      desc: 'Rigid 45-point health matrices tested smartphone inventory boards.',
      imageUrl: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&q=80&w=800&h=1000',
    },
    {
      id: 'gal-9',
      category: 'repair',
      title: 'Shatter-proof Lamination desk',
      desc: 'Preserving native Oleophobic display layers using pressurized lamination frames.',
      imageUrl: 'https://images.unsplash.com/photo-1597740985671-2a8a3b80ef02?auto=format&fit=crop&q=80&w=800&h=600',
    },
  ];

  const filteredItems = selectedCategory === 'all'
    ? galleryItems
    : galleryItems.filter(item => item.category === selectedCategory);

  return (
    <section id="gallery" className="relative z-10 bg-white py-16 sm:py-24 border-b border-slate-205/60 overflow-hidden">
      
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[10%] right-[5%] w-[400px] h-[400px] rounded-full bg-blue-100/10 blur-[130px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-bold tracking-wide uppercase mb-4">
            <ImageIcon className="h-3.5 w-3.5" />
            SHOWROOM PORTFOLIO
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Pavitra Mobile Core Gallery
          </h2>
          <p className="text-slate-500 text-sm sm:text-base mt-4 font-semibold max-w-xl mx-auto">
            Take a digital tour around our high-end Gwalior storefronts, precision diagnostic cells, premium companion supplies, and smiling custom handovers.
          </p>
        </div>

        {/* Categorized Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all border cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-slate-900 text-white border-slate-900 shadow-sm shadow-slate-950/10'
                  : 'bg-slate-50 text-slate-600 border-slate-200/80 hover:bg-slate-100 hover:text-slate-950'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Masonry-Style Grid Container */}
        <motion.div 
          layout 
          className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
        >
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35 }}
                className="break-inside-avoid relative rounded-3xl overflow-hidden border border-slate-200/60 bg-slate-50 shadow-xs group cursor-pointer"
                onClick={() => setLightboxImage(item)}
              >
                {/* Image container */}
                <div className="relative overflow-hidden aspect-auto">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto object-cover group-hover:scale-103 transition-transform duration-500 ease-out"
                  />
                  {/* Hover visual overlay */}
                  <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6" >
                    <div className="flex items-center gap-2 text-white/80 text-xs font-bold mb-1.5 uppercase font-mono tracking-wider">
                      <Sparkles className="h-3 w-3 text-blue-400" />
                      <span>{categories.find(c => c.id === item.category)?.name}</span>
                    </div>
                    <h4 className="font-display text-white text-md font-extrabold tracking-tight">
                      {item.title}
                    </h4>
                    <p className="text-white/70 text-[11px] leading-relaxed mt-1 font-semibold">
                      {item.desc}
                    </p>
                    {/* Floating trigger visual */}
                    <div className="absolute top-4 right-4 h-9 w-9 rounded-full bg-white/25 backdrop-blur-md border border-white/25 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity scale-90 group-hover:scale-100 duration-300">
                      <ZoomIn className="h-4.5 w-4.5" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Modal Overlay Panel */}
        <AnimatePresence>
          {lightboxImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-4"
              onClick={() => setLightboxImage(null)}
            >
              {/* Close Button top corner */}
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                className="absolute top-6 right-6 h-12 w-12 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 text-white flex items-center justify-center transition-all cursor-pointer focus:outline-none"
              >
                <X className="h-5 w-5" />
              </button>

              <motion.div
                initial={{ scale: 0.95, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 15 }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="relative max-w-4xl w-full bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative max-h-[75vh] flex justify-center bg-black/50">
                  <img
                    src={lightboxImage.imageUrl}
                    alt={lightboxImage.title}
                    referrerPolicy="no-referrer"
                    className="max-h-[75vh] w-auto object-contain"
                  />
                </div>

                <div className="p-6 sm:p-8 bg-slate-900 border-t border-slate-800 text-white">
                  <div className="flex items-center gap-2 text-blue-400 text-xs font-mono font-bold uppercase tracking-widest mb-1">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{categories.find(c => c.id === lightboxImage.category)?.name}</span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-extrabold tracking-tight">
                    {lightboxImage.title}
                  </h3>
                  <p className="text-slate-400 text-xs sm:text-sm mt-2 leading-relaxed">
                    {lightboxImage.desc}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
