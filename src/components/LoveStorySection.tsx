/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Heart, Sparkles, Star } from 'lucide-react';

const stories = [
  {
    year: 'September 2022',
    title: 'Pertama Kali Bertemu',
    description: 'Takdir mempertemukan kami di sebuah seminar kreatif di Jakarta. Dari diskusi singkat mengalir canda tawa yang natural — kami sadar ada kecocokan visi hidup yang langka dan tulus.',
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=600',
    icon: '✦',
    color: 'from-burgundy-50/80 to-white/70',
  },
  {
    year: 'Maret 2024',
    title: 'Menjalin Komitmen',
    description: 'Setelah hampir dua tahun bertumbuh bersama, kami memutuskan berkomitmen serius. Saling mendukung mimpi karier dan belajar memaknai cinta sejati di setiap suka dan duka.',
    image: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&q=80&w=600',
    icon: '♡',
    color: 'from-gold-50/80 to-white/70',
  },
  {
    year: 'Oktober 2025',
    title: 'Prosesi Pertunangan',
    description: 'Di hadapan kedua keluarga besar, Aditya meminang Clarissa secara adat. Kami bertukar cincin pertunangan sebagai simbol kesiapan menuju bahtera rumah tangga abadi.',
    image: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&q=80&w=600',
    icon: '◈',
    color: 'from-burgundy-50/80 to-white/70',
  },
  {
    year: 'Agustus 2026',
    title: 'Gerbang Pernikahan',
    description: 'Kini perjalanan cinta kami bermuara pada janji suci pernikahan. Menyatukan doa dan menyelaraskan harapan, siap menulis bab baru kehidupan sebagai suami istri hingga akhir hayat.',
    image: 'https://images.unsplash.com/photo-1519225495810-7512c696505a?auto=format&fit=crop&q=80&w=600',
    icon: '❋',
    color: 'from-gold-50/80 to-white/70',
  },
];

export default function LoveStorySection() {
  return (
    <section id="kisah-cinta" className="relative py-24 px-4 bg-batik overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-[20%] -left-16 w-52 h-52 rounded-full bg-burgundy-100/25 blur-3xl animate-pulse-slow pointer-events-none" />
      <div className="absolute top-[65%] -right-16 w-52 h-52 rounded-full bg-gold-100/20 blur-3xl animate-pulse-slow pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">

        {/* Header */}
        <div className="text-center mb-16">
          <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.8 }}
          >
            <span className="font-display text-[10px] sm:text-xs tracking-[0.3em] text-burgundy-700 uppercase font-bold block mb-2">
              Perjalanan Kami
            </span>
            <h2 className="font-serif text-3xl md:text-5xl text-burgundy-900 font-bold mb-3">
              Kisah Cinta Dua Hati
            </h2>
            <p className="font-serif italic text-sm text-gold-800 max-w-md mx-auto">
              "Bagaimana sekeping kebetulan berubah menjadi janji sehidup semati."
            </p>
            <div className="section-ornament mt-6">
              <Heart className="w-3 h-3 text-burgundy-400 fill-burgundy-200" />
            </div>
          </motion.div>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Center vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-gold-300/60 to-transparent pointer-events-none" />

          <div className="space-y-12 md:space-y-20">
            {stories.map((story, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={story.title} className={`relative flex flex-col md:flex-row items-start gap-0 ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}>

                  {/* Timeline node */}
                  <motion.div
                    initial={{ scale: 0 }} whileInView={{ scale: 1 }}
                    viewport={{ once: true }} transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
                    className="absolute left-[0px] md:left-1/2 md:-translate-x-1/2 top-6 z-20 w-8 h-8 rounded-full bg-white border-2 border-gold-400/70 shadow-md flex items-center justify-center"
                  >
                    <span className="text-gold-600 text-[10px] font-bold">{story.icon}</span>
                  </motion.div>

                  {/* Content card (left or right) */}
                  <div className={`w-full md:w-[47%] pl-12 md:pl-0 ${isEven ? 'md:pr-10' : 'md:pl-10'}`}>
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? -35 : 35, y: 15 }}
                      whileInView={{ opacity: 1, x: 0, y: 0 }}
                      viewport={{ once: true, amount: 0.15, margin: '-60px' }}
                      transition={{ duration: 0.85, type: 'spring', stiffness: 90 }}
                      className="relative rounded-2xl overflow-hidden shadow-lg border border-white/60 group"
                      style={{ boxShadow: '0 8px 32px rgba(98,10,32,0.08), 0 1px 0 rgba(255,255,255,0.8)' }}
                    >
                      {/* Photo with ken-burns hover */}
                      <div className="relative h-44 sm:h-52 overflow-hidden">
                        <img src={story.image} alt={story.title} referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                        {/* Year pill */}
                        <div className="absolute bottom-4 left-4 flex items-center gap-1.5 bg-burgundy-800/90 backdrop-blur-sm text-white font-display text-[9px] uppercase tracking-widest px-3.5 py-1.5 rounded-full shadow-md">
                          <Calendar className="w-3 h-3 text-gold-300" />
                          {story.year}
                        </div>

                        {/* Batik overlay corners on photo */}
                        <div className="absolute top-2 right-2 w-6 h-6 border-t-2 border-r-2 border-gold-300/50 pointer-events-none" />
                        <div className="absolute top-2 left-2 w-6 h-6 border-t-2 border-l-2 border-gold-300/50 pointer-events-none" />
                      </div>

                      {/* Text */}
                      <div className={`p-6 bg-gradient-to-b ${story.color} backdrop-blur-sm`}>
                        <h3 className="font-serif text-xl md:text-2xl text-burgundy-900 font-bold mb-2.5">{story.title}</h3>
                        <p className="font-sans text-xs md:text-sm text-gray-600 leading-relaxed">{story.description}</p>
                      </div>
                    </motion.div>
                  </div>

                  {/* Spacer for opposite side */}
                  <div className="hidden md:block md:w-[47%]" />
                </div>
              );
            })}
          </div>

          {/* End node */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }} transition={{ delay: 0.2, type: 'spring' }}
            className="relative flex justify-center mt-12 md:mt-16"
          >
            <div className="flex items-center gap-3 bg-white/70 backdrop-blur-md border border-gold-300/60 rounded-full px-6 py-3 shadow-md">
              <Star className="w-3 h-3 text-gold-400 fill-gold-200" />
              <span className="font-script text-xl text-burgundy-900">Selama-lamanya...</span>
              <Heart className="w-4 h-4 text-burgundy-500 fill-burgundy-300/60 animate-heartbeat" />
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
