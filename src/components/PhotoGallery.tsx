/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, X, ChevronLeft, ChevronRight, Sparkles, Camera } from 'lucide-react';

interface Photo {
  id: string;
  url: string;
  title: string;
  category: 'prewedding' | 'momen' | 'detail';
  aspect: 'portrait' | 'landscape' | 'square';
}

/* Batik-style SVG frame overlay for photos */
function BatikFrameOverlay() {
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none z-10" viewBox="0 0 300 250" preserveAspectRatio="none" fill="none">
      {/* Corner ornaments */}
      <path d="M0 0 L40 0 L0 40 Z" fill="rgba(204,167,92,0.12)" stroke="rgba(204,167,92,0.55)" strokeWidth="1"/>
      <path d="M260 0 L300 0 L300 40 Z" fill="rgba(204,167,92,0.12)" stroke="rgba(204,167,92,0.55)" strokeWidth="1"/>
      <path d="M0 210 L0 250 L40 250 Z" fill="rgba(204,167,92,0.12)" stroke="rgba(204,167,92,0.55)" strokeWidth="1"/>
      <path d="M300 210 L260 250 L300 250 Z" fill="rgba(204,167,92,0.12)" stroke="rgba(204,167,92,0.55)" strokeWidth="1"/>
      {/* Inner corner detail */}
      <rect x="8" y="8" width="20" height="20" fill="none" stroke="rgba(204,167,92,0.30)" strokeWidth="0.6"/>
      <rect x="272" y="8" width="20" height="20" fill="none" stroke="rgba(204,167,92,0.30)" strokeWidth="0.6"/>
      <rect x="8" y="222" width="20" height="20" fill="none" stroke="rgba(204,167,92,0.30)" strokeWidth="0.6"/>
      <rect x="272" y="222" width="20" height="20" fill="none" stroke="rgba(204,167,92,0.30)" strokeWidth="0.6"/>
      {/* Kawung center dots at corners */}
      <circle cx="18" cy="18" r="2.5" fill="rgba(98,10,32,0.20)"/>
      <circle cx="282" cy="18" r="2.5" fill="rgba(98,10,32,0.20)"/>
      <circle cx="18" cy="232" r="2.5" fill="rgba(98,10,32,0.20)"/>
      <circle cx="282" cy="232" r="2.5" fill="rgba(98,10,32,0.20)"/>
      {/* Top/bottom center ornament */}
      <path d="M140 2 L150 8 L160 2 L150 -2 Z" fill="rgba(204,167,92,0.35)" stroke="rgba(204,167,92,0.5)" strokeWidth="0.6"/>
      <path d="M140 248 L150 242 L160 248 L150 252 Z" fill="rgba(204,167,92,0.35)" stroke="rgba(204,167,92,0.5)" strokeWidth="0.6"/>
    </svg>
  );
}

export default function PhotoGallery() {
  const [activeCategory, setActiveCategory] = useState<'semua' | 'prewedding' | 'momen' | 'detail'>('semua');
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);

  const photos: Photo[] = [
    { id: 'g1', url: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=800', title: 'Tawa Bersama', category: 'prewedding', aspect: 'landscape' },
    { id: 'g2', url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800', title: 'Dekorasi Altar', category: 'detail', aspect: 'portrait' },
    { id: 'g3', url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=800', title: 'Genggaman Hangat', category: 'momen', aspect: 'square' },
    { id: 'g4', url: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=800', title: 'Cincin & Bunga', category: 'detail', aspect: 'landscape' },
    { id: 'g5', url: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&q=80&w=800', title: 'Suasana Resepsi', category: 'detail', aspect: 'portrait' },
    { id: 'g6', url: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&q=80&w=800', title: 'Pelukan Hangat', category: 'prewedding', aspect: 'square' },
    { id: 'g7', url: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&q=80&w=800', title: 'Momen Akad', category: 'momen', aspect: 'landscape' },
    { id: 'g8', url: 'https://images.unsplash.com/photo-1519225495810-7512c696505a?auto=format&fit=crop&q=80&w=800', title: 'Keindahan Dekorasi', category: 'detail', aspect: 'portrait' },
    { id: 'g9', url: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&q=80&w=800', title: 'Bunga Segar', category: 'detail', aspect: 'square' },
  ];

  const filteredPhotos = activeCategory === 'semua' ? photos : photos.filter(p => p.category === activeCategory);

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedPhotoIndex === null) return;
    setSelectedPhotoIndex((selectedPhotoIndex + 1) % filteredPhotos.length);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedPhotoIndex === null) return;
    setSelectedPhotoIndex((selectedPhotoIndex - 1 + filteredPhotos.length) % filteredPhotos.length);
  };

  return (
    <section id="galeri" className="relative py-24 px-4 bg-batik overflow-hidden">
      {/* Background glow blobs */}
      <div className="absolute top-1/4 -left-16 w-56 h-56 rounded-full bg-burgundy-100/20 blur-3xl pointer-events-none animate-glow-pulse" />
      <div className="absolute bottom-1/4 -right-16 w-56 h-56 rounded-full bg-gold-100/20 blur-3xl pointer-events-none animate-glow-pulse" />

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Title */}
        <div className="text-center mb-12">
          <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.8 }}
          >
            <div className="flex justify-center mb-3">
              <div className="w-10 h-10 rounded-full bg-burgundy-50 border border-gold-300 flex items-center justify-center">
                <Camera className="w-5 h-5 text-burgundy-700" />
              </div>
            </div>
            <span className="font-display text-[10px] tracking-[0.3em] text-burgundy-700 uppercase font-bold block mb-2">
              Momen Terindah
            </span>
            <h2 className="font-serif text-3xl md:text-5xl text-burgundy-900 font-bold mb-3">
              Galeri Kebahagiaan
            </h2>
            <p className="font-serif italic text-sm text-gold-800 max-w-sm mx-auto mb-2">
              "Setiap foto adalah sepotong kenangan yang akan kita simpan selamanya."
            </p>
          </motion.div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {[
            { key: 'semua', label: '✦ Semua Foto' },
            { key: 'prewedding', label: '♡ Pre-Wedding' },
            { key: 'momen', label: '◈ Momen Indah' },
            { key: 'detail', label: '❋ Detail Estetik' },
          ].map((cat) => (
            <motion.button
              key={cat.key}
              whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
              onClick={() => { setActiveCategory(cat.key as any); setSelectedPhotoIndex(null); }}
              className={`font-display text-[9px] sm:text-[10px] uppercase tracking-widest px-5 py-2.5 rounded-full border transition-all duration-300 cursor-pointer shadow-sm ${
                activeCategory === cat.key
                  ? 'bg-burgundy-800 border-burgundy-700 text-white shadow-md font-bold'
                  : 'bg-white/65 backdrop-blur-md border-gold-300/60 text-burgundy-800 hover:bg-gold-50 font-bold'
              }`}
            >
              {cat.label}
            </motion.button>
          ))}
        </div>

        {/* — PHOTO GRID — */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredPhotos.map((photo, index) => (
              <motion.div
                layout
                key={photo.id}
                initial={{ opacity: 0, scale: 0.88, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.88, y: -10 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                onClick={() => setSelectedPhotoIndex(index)}
                className="relative group cursor-pointer photo-frame-batik"
                style={{ borderRadius: '4px' }}
              >
                {/* Batik SVG frame overlay */}
                <BatikFrameOverlay />

                {/* Photo */}
                <div className={`relative overflow-hidden bg-burgundy-50 ${
                  photo.aspect === 'portrait' ? 'aspect-[3/4]' :
                  photo.aspect === 'square' ? 'aspect-square' : 'aspect-[4/3]'
                }`}>
                  <img
                    src={photo.url} alt={photo.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-90"
                  />
                  {/* Hover vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-burgundy-950/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

                  {/* Hover content */}
                  <motion.div
                    className="absolute inset-0 flex flex-col justify-end items-center pb-5 px-4 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                  >
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 mb-3 shadow-lg">
                      <Eye className="w-5 h-5 text-white" />
                    </div>
                    <p className="font-serif text-white text-base font-bold tracking-wide text-center">{photo.title}</p>
                    <span className="font-display text-[8px] uppercase tracking-[0.2em] text-gold-300 mt-1">{photo.category}</span>
                  </motion.div>
                </div>

                {/* Bottom label strip */}
                <div className="py-2 text-center relative z-20">
                  <p className="font-display text-[8px] uppercase tracking-widest text-gold-700 font-bold">{photo.title}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* — LIGHTBOX — */}
        <AnimatePresence>
          {selectedPhotoIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setSelectedPhotoIndex(null)}
              className="fixed inset-0 bg-black/96 z-50 flex items-center justify-center p-4 backdrop-blur-md"
            >
              <button onClick={() => setSelectedPhotoIndex(null)}
                className="absolute top-5 right-5 text-white/70 hover:text-white p-2.5 bg-white/10 hover:bg-white/20 rounded-full transition-colors cursor-pointer z-50"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="relative max-w-4xl w-full flex items-center justify-center">
                <button onClick={handlePrev}
                  className="absolute left-0 sm:left-2 z-40 text-white/70 hover:text-white p-3 bg-white/10 hover:bg-white/20 rounded-full transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>

                <motion.div
                  key={selectedPhotoIndex}
                  initial={{ opacity: 0, scale: 0.93, x: 20 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.93, x: -20 }}
                  transition={{ duration: 0.35 }}
                  className="relative flex flex-col items-center w-full max-h-[85vh]"
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Lightbox gold border frame */}
                  <div className="relative p-2 border-2 border-gold-400/40 rounded-lg shadow-2xl bg-black/20"
                    style={{ boxShadow: '0 0 60px rgba(204,167,92,0.15), 0 30px 80px rgba(0,0,0,0.6)' }}
                  >
                    <div className="absolute top-1 left-1 w-5 h-5 border-t-2 border-l-2 border-gold-400/60" />
                    <div className="absolute top-1 right-1 w-5 h-5 border-t-2 border-r-2 border-gold-400/60" />
                    <div className="absolute bottom-1 left-1 w-5 h-5 border-b-2 border-l-2 border-gold-400/60" />
                    <div className="absolute bottom-1 right-1 w-5 h-5 border-b-2 border-r-2 border-gold-400/60" />
                    <img
                      src={filteredPhotos[selectedPhotoIndex].url}
                      alt={filteredPhotos[selectedPhotoIndex].title}
                      referrerPolicy="no-referrer"
                      className="max-h-[65vh] max-w-full object-contain rounded"
                    />
                  </div>
                  <div className="mt-4 text-center">
                    <h4 className="font-serif text-lg text-white font-semibold">{filteredPhotos[selectedPhotoIndex].title}</h4>
                    <p className="font-display text-[9px] uppercase tracking-widest text-gold-400 mt-1">
                      {filteredPhotos[selectedPhotoIndex].category} · {selectedPhotoIndex + 1} / {filteredPhotos.length}
                    </p>
                  </div>
                </motion.div>

                <button onClick={handleNext}
                  className="absolute right-0 sm:right-2 z-40 text-white/70 hover:text-white p-3 bg-white/10 hover:bg-white/20 rounded-full transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
