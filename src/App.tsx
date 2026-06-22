/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Heart, Calendar, Users, MapPin, Image as ImageIcon,
  Gift, MessageSquareHeart, ChevronUp, Sparkles,
} from 'lucide-react';

import OpeningScreen from './components/OpeningScreen';
import AudioPlayer from './components/AudioPlayer';
import BrideGroomSection from './components/BrideGroomSection';
import EventScheduleSection from './components/EventScheduleSection';
import LoveStorySection from './components/LoveStorySection';
import PhotoGallery from './components/PhotoGallery';
import DigitalGiftSection from './components/DigitalGiftSection';
import RsvpSection from './components/RsvpSection';
import FallingPetals from './components/FallingPetals';

/* Javanese Kawung SVG as a decorative motif */
function KawungBg() {
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.04]" preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id="kawung-hero" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
          <ellipse cx="40" cy="40" rx="12" ry="7" stroke="#a98947" strokeWidth="1" fill="none"/>
          <ellipse cx="40" cy="40" rx="7" ry="12" stroke="#a98947" strokeWidth="1" fill="none"/>
          <ellipse cx="40" cy="22" rx="7" ry="10" stroke="#a98947" strokeWidth="0.8" fill="none"/>
          <ellipse cx="40" cy="58" rx="7" ry="10" stroke="#a98947" strokeWidth="0.8" fill="none"/>
          <ellipse cx="22" cy="40" rx="10" ry="7" stroke="#a98947" strokeWidth="0.8" fill="none"/>
          <ellipse cx="58" cy="40" rx="10" ry="7" stroke="#a98947" strokeWidth="0.8" fill="none"/>
          <circle cx="40" cy="40" r="2.5" fill="#a98947"/>
          <circle cx="20" cy="20" r="1.5" fill="#620a20"/>
          <circle cx="60" cy="20" r="1.5" fill="#620a20"/>
          <circle cx="20" cy="60" r="1.5" fill="#620a20"/>
          <circle cx="60" cy="60" r="1.5" fill="#620a20"/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#kawung-hero)"/>
    </svg>
  );
}

export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [playMusic, setPlayMusic] = useState(false);
  const [guestName, setGuestName] = useState('');
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const nominee = params.get('to');
    if (nominee) setGuestName(nominee.replace(/\+/g, ' '));
  }, []);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 800);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    document.body.style.overflow = isOpened ? 'unset' : 'hidden';
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpened]);

  return (
    <div className="relative min-h-screen bg-batik selection:bg-gold-200 selection:text-burgundy-950" style={{ overflowX: 'clip' }}>

      <AudioPlayer playAutomatically={playMusic || isOpened} />
      {isOpened && <FallingPetals />}

      <AnimatePresence mode="wait">
        {!isOpened ? (
          <motion.div key="opening"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] } }}
            className="fixed inset-0 z-50 w-full h-full"
          >
            <OpeningScreen
              guestName={guestName}
              onOpen={() => setIsOpened(true)}
              onOpenStart={() => setPlayMusic(true)}
            />
          </motion.div>
        ) : (
          <motion.div key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
            className="w-full relative"
          >

            {/* ======= HERO SECTION ======= */}
            <header className="relative w-full min-h-[100svh] flex flex-col justify-center items-center text-center px-4" style={{ overflowX: 'clip' }}>
              
              {/* Background Image with Ken Burns auto-scale */}
              <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                <motion.img
                  src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=1200"
                  alt="Aditya dan Clarissa Background"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                  animate={{ scale: [1, 1.08, 1] }}
                  transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                />
                {/* Warm cream-tinted vignette overlay to ensure text contrast and page blend */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#fdfbf4]/80 via-[#fdfbf4]/65 to-[#fdfbf4]" />
              </div>

              <KawungBg />

              {/* Ambient glows */}
              <div className="absolute top-[8%] left-[5%] w-52 h-52 bg-burgundy-100/30 rounded-full blur-3xl animate-pulse-slow pointer-events-none" />
              <div className="absolute bottom-[15%] right-[5%] w-60 h-60 bg-gold-100/25 rounded-full blur-3xl animate-pulse-slow pointer-events-none" />
              <div className="absolute top-[40%] left-[30%] w-40 h-40 bg-mauve-100/20 rounded-full blur-3xl animate-pulse-slow pointer-events-none" />

              <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.3, ease: 'easeOut' }}
                className="max-w-sm w-full relative z-10 py-10 pb-28 flex flex-col items-center"
              >
                {/* Top ornament */}
                <motion.div
                  animate={{ y: [0, -7, 0], rotate: [0, 5, 0, -5, 0] }}
                  transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                  className="mb-6 w-12 h-12 rounded-full border border-dashed border-gold-400/50 flex items-center justify-center bg-white/30 backdrop-blur-sm"
                >
                  <Sparkles className="w-5 h-5 text-gold-500 fill-gold-100/40" />
                </motion.div>

                {/* Pre-title */}
                <motion.p
                  initial={{ opacity: 0, letterSpacing: '0.1em' }}
                  animate={{ opacity: 1, letterSpacing: '0.35em' }}
                  transition={{ duration: 1.2, delay: 0.3 }}
                  className="font-display text-[9px] sm:text-[11px] text-gold-700 font-bold uppercase mb-5"
                >
                  The Wedding Celebration Of
                </motion.p>

                {/* Names */}
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="font-cursive text-[clamp(3rem,14vw,6rem)] text-burgundy-900 tracking-wide leading-none mb-2"
                >
                  Aditya
                </motion.h1>

                <motion.div
                  initial={{ scale: 0 }} animate={{ scale: 1 }}
                  transition={{ delay: 0.9, type: 'spring', stiffness: 180 }}
                  className="my-3 animate-heartbeat"
                >
                  <Heart className="w-6 h-6 text-burgundy-500 fill-burgundy-200/80" />
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: 1.0 }}
                  className="font-cursive text-[clamp(3rem,14vw,6rem)] text-burgundy-900 tracking-wide leading-none mb-7"
                >
                  Clarissa
                </motion.h1>

                {/* Date overlay pill styled as a glass card */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1, delay: 1.2 }}
                  className="bg-white/70 backdrop-blur-md py-3.5 px-6 rounded-2xl border border-gold-300/40 text-center shadow-lg max-w-xs mt-2"
                >
                  <p className="font-display text-[9px] uppercase tracking-[0.2em] text-gold-700 font-bold mb-1">
                    Sabtu, 15 Agustus 2026
                  </p>
                  <p className="font-serif text-[12px] text-burgundy-900 font-bold">
                    Hotel Mulia Senayan, Jakarta
                  </p>
                </motion.div>

                {/* Quote */}
                <motion.p
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  transition={{ duration: 1, delay: 1.6 }}
                  className="font-serif italic text-sm text-gold-900 max-w-md leading-relaxed px-6 mt-7 text-center"
                >
                  "Saling menggenggam jemari dalam cinta abadi, melangkah bersama menggapai ridha-Mu yang suci."
                </motion.p>

                {/* Scroll hint */}
                <motion.div
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  transition={{ delay: 2.2 }}
                  className="mt-8 flex flex-col items-center gap-1.5 text-mauve-400"
                >
                  <span className="font-display text-[8px] uppercase tracking-[0.25em]">Scroll ke bawah</span>
                  <motion.div
                    animate={{ y: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="w-4 h-4 border-b-2 border-r-2 border-gold-400/50 rotate-45"
                  />
                </motion.div>
              </motion.div>
            </header>

            {/* ======= MAIN SECTIONS ======= */}
            <main className="w-full relative bg-batik" style={{ overflowX: 'clip' }}>
              <BrideGroomSection />
              <EventScheduleSection />
              <LoveStorySection />
              <PhotoGallery />
              <DigitalGiftSection />
              <RsvpSection />
            </main>

            {/* ======= FOOTER ======= */}
            <footer className="relative py-20 px-4 bg-batik border-t border-gold-200/30 text-center">
              <div className="max-w-md mx-auto flex flex-col items-center">
                <motion.div
                  animate={{ y: [0,-5,0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="mb-5 w-14 h-14 rounded-full border border-gold-300/50 bg-white/40 flex items-center justify-center"
                >
                  <Heart className="w-6 h-6 text-burgundy-700 fill-burgundy-100/60" />
                </motion.div>

                <h3 className="font-cursive text-4xl sm:text-5xl text-burgundy-900 mb-3">
                  Aditya & Clarissa
                </h3>

                <div className="section-ornament mb-5">
                  <Sparkles className="w-3 h-3 text-gold-400" />
                </div>

                <p className="font-serif italic text-sm text-gold-900 max-w-xs mb-7 leading-relaxed">
                  Merupakan suatu kehormatan dan kebahagiaan apabila Bapak/Ibu/Saudara/i berkenan hadir memberikan doa restu.
                </p>

                <p className="font-display text-[9px] uppercase tracking-[0.25em] text-gold-700 font-bold mb-1">
                  Kami yang berbahagia,
                </p>
                <p className="font-serif text-sm text-burgundy-950 font-bold">
                  Keluarga Besar Aditya & Clarissa
                </p>

                <p className="font-sans text-[9px] text-mauve-400 mt-8 leading-relaxed">
                  © 2026 Aditya & Clarissa Wedding Invitation. All Rights Reserved.
                </p>
              </div>
            </footer>

            {/* ======= FLOATING BOTTOM NAV ======= */}
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 0.8 }}
              className="fixed bottom-4 sm:bottom-5 inset-x-0 mx-auto z-40 max-w-md w-[93%] px-3 sm:px-5 py-2.5 bg-white/80 backdrop-blur-xl rounded-full border border-gold-200/50 shadow-xl flex items-center justify-around"
              style={{ boxShadow: '0 8px 32px rgba(98,10,32,0.10), 0 1px 0 rgba(204,167,92,0.15)' }}
            >
              {[
                { label: 'Mempelai', id: 'mempelai', icon: Users },
                { label: 'Acara',    id: 'acara',    icon: Calendar },
                { label: 'Kisah',   id: 'kisah-cinta', icon: Heart },
                { label: 'Galeri',  id: 'galeri',   icon: ImageIcon },
                { label: 'Kado',    id: 'amplop-digital', icon: Gift },
                { label: 'RSVP',    id: 'rsvp',     icon: MessageSquareHeart },
              ].map((nav) => (
                <button key={nav.id} onClick={() => scrollToSection(nav.id)}
                  className="flex flex-col items-center gap-0.5 p-1.5 group text-mauve-500 hover:text-burgundy-800 transition-colors cursor-pointer"
                  title={nav.label}
                >
                  <nav.icon className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                  <span className="text-[6.5px] sm:text-[7.5px] font-bold font-display uppercase tracking-wide group-hover:tracking-wider transition-all leading-none">
                    {nav.label}
                  </span>
                </button>
              ))}
            </motion.div>

            {/* ======= BACK TO TOP ======= */}
            <AnimatePresence>
              {showScrollTop && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="fixed bottom-20 sm:bottom-20 right-4 z-50 p-2.5 bg-burgundy-800 hover:bg-burgundy-900 text-white rounded-full shadow-lg border border-gold-300/30 cursor-pointer transition-colors"
                >
                  <ChevronUp className="w-4 h-4" />
                </motion.button>
              )}
            </AnimatePresence>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
