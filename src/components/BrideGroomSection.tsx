/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Instagram, Sparkles, Heart, Star } from 'lucide-react';

/* Decorative Batik SVG Motif */
function KawungMotif({ size = 80, opacity = 0.12 }: { size?: number; opacity?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" style={{ opacity }}>
      <ellipse cx="40" cy="40" rx="12" ry="7" stroke="#a98947" strokeWidth="1"/>
      <ellipse cx="40" cy="40" rx="7" ry="12" stroke="#a98947" strokeWidth="1"/>
      <ellipse cx="40" cy="22" rx="7" ry="11" stroke="#a98947" strokeWidth="0.8"/>
      <ellipse cx="40" cy="58" rx="7" ry="11" stroke="#a98947" strokeWidth="0.8"/>
      <ellipse cx="22" cy="40" rx="11" ry="7" stroke="#a98947" strokeWidth="0.8"/>
      <ellipse cx="58" cy="40" rx="11" ry="7" stroke="#a98947" strokeWidth="0.8"/>
      <circle cx="40" cy="40" r="2.5" fill="#a98947"/>
      <circle cx="22" cy="22" r="1.5" fill="#620a20" fillOpacity="0.5"/>
      <circle cx="58" cy="22" r="1.5" fill="#620a20" fillOpacity="0.5"/>
      <circle cx="22" cy="58" r="1.5" fill="#620a20" fillOpacity="0.5"/>
      <circle cx="58" cy="58" r="1.5" fill="#620a20" fillOpacity="0.5"/>
    </svg>
  );
}

interface ProfileCardProps {
  name: string;
  fullName: string;
  role: string;
  parentLabel: string;
  parent1: string;
  parent2: string;
  imageUrl: string;
  instagram: string;
  delay?: number;
  isLeft?: boolean;
}

function ProfileCard({ name, fullName, role, parentLabel, parent1, parent2, imageUrl, instagram, delay = 0, isLeft = true }: ProfileCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, delay, ease: [0.34, 1.1, 0.64, 1] }}
      className="flex flex-col items-center"
    >
      {/* Portrait frame with rings */}
      <div className="relative group mb-7">
        {/* Outer rotating decorative ring */}
        <motion.div
          animate={{ rotate: isLeft ? 360 : -360 }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          className="absolute -inset-3 rounded-full border border-dashed border-gold-300/50 pointer-events-none"
        />
        {/* Pulsing glow ring */}
        <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-burgundy-200/40 to-gold-200/30 blur-sm animate-glow-pulse pointer-events-none" />
        {/* Solid ring */}
        <div className="absolute inset-0 rounded-full border-2 border-gold-300/60 pointer-events-none" />

        {/* Photo */}
        <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-full overflow-hidden border-4 border-white shadow-xl group-hover:shadow-2xl transition-shadow duration-500">
          <img src={imageUrl} alt={fullName} referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          {/* Shimmer overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>

        {/* Bottom heart badge */}
        <motion.div
          whileHover={{ scale: 1.2 }}
          className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-8 h-8 bg-burgundy-800 rounded-full flex items-center justify-center border-2 border-white shadow-md z-10"
        >
          <Heart className="w-4 h-4 text-white fill-white/80 animate-heartbeat" />
        </motion.div>
      </div>

      {/* Role label */}
      <span className="font-display text-[9px] tracking-[0.3em] text-gold-700 uppercase font-bold mb-1">{role}</span>

      {/* Cursive name */}
      <h3 className="font-cursive text-5xl text-burgundy-900 mb-1 leading-none">{name}</h3>

      {/* Full name */}
      <h4 className="font-serif text-base font-bold text-burgundy-800 tracking-wide mb-3">{fullName}</h4>

      {/* Gold line */}
      <div className="w-14 h-[1.5px] bg-gradient-to-r from-transparent via-gold-400 to-transparent mb-3" />

      {/* Parents */}
      <p className="font-display text-[8px] text-gold-700 uppercase tracking-[0.2em] font-bold mb-1.5">{parentLabel}</p>
      <p className="font-serif text-sm text-burgundy-950 font-bold leading-snug text-center">{parent1}</p>
      <p className="font-serif text-sm text-burgundy-950 font-bold leading-snug text-center mb-5">{parent2}</p>

      {/* Instagram */}
      <motion.a
        href="https://instagram.com" target="_blank" rel="noopener noreferrer"
        whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
        className="flex items-center gap-1.5 text-xs text-burgundy-700 hover:text-burgundy-900 bg-white/70 hover:bg-white px-4 py-2 rounded-full border border-gold-300/70 transition-all font-bold shadow-sm"
      >
        <Instagram className="w-3.5 h-3.5 text-burgundy-500" />
        <span>{instagram}</span>
      </motion.a>
    </motion.div>
  );
}

export default function BrideGroomSection() {
  return (
    <section id="mempelai" className="relative py-16 px-4 bg-batik" style={{ overflowX: 'clip' }}>
      {/* Batik motif decorations */}
      <div className="absolute top-10 left-6 animate-float-slow pointer-events-none">
        <KawungMotif size={80} opacity={0.18} />
      </div>
      <div className="absolute bottom-10 right-6 animate-float-slower pointer-events-none">
        <KawungMotif size={100} opacity={0.12} />
      </div>
      <div className="absolute top-1/2 left-4 -translate-y-1/2 animate-float-slow pointer-events-none">
        <KawungMotif size={60} opacity={0.10} />
      </div>
      <div className="absolute top-1/3 right-4 animate-float-slower pointer-events-none">
        <KawungMotif size={70} opacity={0.10} />
      </div>

      <div className="max-w-4xl mx-auto relative z-10 text-center">

        {/* Holy verse */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1 }}
          className="mb-16 px-4"
        >
          <motion.p
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-serif text-2xl sm:text-3xl text-burgundy-900 mb-4 tracking-wide"
          >
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </motion.p>

          <div className="w-20 h-[1px] bg-gradient-to-r from-transparent via-gold-400 to-transparent mx-auto mb-5" />

          <motion.blockquote
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.35 }}
            className="font-serif italic text-sm md:text-base text-gold-900 leading-loose max-w-2xl mx-auto bg-white/45 px-7 py-5 rounded-2xl border border-gold-200/40 shadow-sm relative overflow-hidden"
          >
            {/* Batik inner accent */}
            <div className="absolute top-2 left-2 opacity-10"><KawungMotif size={50} opacity={1}/></div>
            <div className="absolute bottom-2 right-2 opacity-10"><KawungMotif size={50} opacity={1}/></div>
            <span className="relative z-10">
              "Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang."
            </span>
          </motion.blockquote>
          <p className="font-display text-[9px] uppercase tracking-[0.25em] text-burgundy-700 font-bold mt-3">
            QS. Ar-Rum : 21
          </p>
        </motion.div>

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="mb-14"
        >
          <span className="font-display text-[10px] sm:text-xs tracking-[0.3em] text-gold-700 uppercase font-bold block mb-2">
            Mempelai Pengantin
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-burgundy-900 font-bold mb-3">
            Menyatukan Dua Jiwa
          </h2>
          <p className="font-sans text-xs md:text-sm text-mauve-500 max-w-md mx-auto leading-relaxed">
            Dengan memohon rahmat dan ridha Allah SWT, kami dengan penuh kebahagiaan memperkenalkan kedua mempelai yang berbahagia.
          </p>
          <div className="section-ornament mt-6">
            <Sparkles className="w-3 h-3 text-gold-400" />
          </div>
        </motion.div>

        {/* Profile cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 lg:gap-20 items-start px-2">
          <ProfileCard
            name="Aditya"
            fullName="Aditya Pramana, S.T."
            role="Mempelai Pria"
            parentLabel="Putra Pertama dari"
            parent1="Bapak Dr. Ir. Hermawan Pramana"
            parent2="& Ibu Dra. Retno Lestari"
            imageUrl="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400&h=400"
            instagram="@aditya_pram"
            delay={0}
            isLeft={true}
          />
          <ProfileCard
            name="Clarissa"
            fullName="Clarissa Amalia, S.I.Kom."
            role="Mempelai Wanita"
            parentLabel="Putri Bungsu dari"
            parent1="Bapak H. Ahmad Syarifuddin (Alm.)"
            parent2="& Ibu Hajah Siti Aminah"
            imageUrl="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=400&h=400"
            instagram="@claramallia"
            delay={0.15}
            isLeft={false}
          />
        </div>

        {/* Connecting hearts between cards (visible on desktop) */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, type: 'spring', stiffness: 180 }}
          className="hidden md:flex items-center justify-center mt-12 gap-3"
        >
          <div className="flex-1 h-[1px] bg-gradient-to-r from-transparent to-gold-300/60" />
          <div className="flex items-center gap-2 bg-white/60 backdrop-blur-sm rounded-full px-5 py-2.5 border border-gold-200 shadow-sm">
            <Star className="w-3 h-3 text-gold-500 fill-gold-200" />
            <Heart className="w-4 h-4 text-burgundy-600 fill-burgundy-300/60 animate-heartbeat" />
            <Star className="w-3 h-3 text-gold-500 fill-gold-200" />
          </div>
          <div className="flex-1 h-[1px] bg-gradient-to-l from-transparent to-gold-300/60" />
        </motion.div>
      </div>
    </section>
  );
}
