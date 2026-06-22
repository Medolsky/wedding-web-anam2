/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, MessageSquareHeart, CheckCircle, CheckCircle2, AlertCircle, XCircle } from 'lucide-react';
import { Wish } from '../types';

export default function RsvpSection() {
  const [name, setName] = useState('');
  const [status, setStatus] = useState<'hadir' | 'belum_pasti' | 'tidak_hadir'>('hadir');
  const [message, setMessage] = useState('');
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Pre-populate sweet wishes
  const defaultWishes: Wish[] = [
    {
      id: 'default-1',
      name: 'Dian Sastrowardoyo',
      status: 'hadir',
      message: 'Barakallahu lakuma wa baraka \'alaikuma wa jama\'a bainakuma fii khair. Selamat menempuh hidup baru Aditya & Clarissa! Semoga senantiasa menjadi keluarga sakinah mawaddah warahmah yang penuh berkah. Aamiin ya rabbal alamiin.',
      timestamp: '17 Juni 2026, 09:30',
    },
    {
      id: 'default-2',
      name: 'Budi Raharjo',
      status: 'tidak_hadir',
      message: 'Selamat ya Adis dan Ara! Ikut senang mendengar kabar bahagia ini. Mohon maaf sebesar-besarnya belum bisa hadir langsung karena sedang bertugas di luar kota pada tanggal tersebut. Doa terbaik kami sekeluarga menyertai perjalanan baru kalian berdua.',
      timestamp: '17 Juni 2026, 11:20',
    },
    {
      id: 'default-3',
      name: 'Citra Kirana Prasetyo',
      status: 'belum_pasti',
      message: 'Wah, akhirnya! Selamat menempuh bahtera rumah tangga Ara & Adis! Semoga seluruh persiapan dilancarkan sampai hari H nanti ya. Aku sedang atur jadwal cuti, semoga bisa menyempatkan hadir langsung menyaksikan hari bahagia kalian!',
      timestamp: '17 Juni 2026, 12:00',
    },
  ];

  useEffect(() => {
    const stored = localStorage.getItem('wedding_invitation_wishes');
    if (stored) {
      try {
        setWishes(JSON.parse(stored));
      } catch (e) {
        setWishes(defaultWishes);
      }
    } else {
      setWishes(defaultWishes);
      localStorage.setItem('wedding_invitation_wishes', JSON.stringify(defaultWishes));
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    setIsSubmitting(true);

    // Simulate database write
    setTimeout(() => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = { 
        day: 'numeric', 
        month: 'long', 
        year: 'numeric',
        hour: '2-digit', 
        minute: '2-digit' 
      };
      const formattedDate = now.toLocaleDateString('id-ID', options);

      const newWish: Wish = {
        id: `wish-${Date.now()}`,
        name: name.trim(),
        status,
        message: message.trim(),
        timestamp: formattedDate,
      };

      const updated = [newWish, ...wishes];
      setWishes(updated);
      localStorage.setItem('wedding_invitation_wishes', JSON.stringify(updated));

      setName('');
      setMessage('');
      setStatus('hadir');
      setIsSubmitting(false);
      setSubmitSuccess(true);

      // Hide success banner after 4 seconds
      setTimeout(() => {
        setSubmitSuccess(false);
      }, 4000);
    }, 1000);
  };

  return (
    <section id="rsvp" className="relative py-16 px-4 bg-watercolor" style={{ overflowX: 'clip' }}>
      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* Decorative elements */}
        <div className="absolute top-24 right-5 w-48 h-48 rounded-full bg-pink-100/20 blur-3xl pointer-events-none animate-pulse-slow" />
        <div className="absolute bottom-24 left-5 w-48 h-48 rounded-full bg-burgundy-100/15 blur-3xl pointer-events-none animate-pulse-slow" />

        <div className="text-center mb-16">
          <span className="font-display text-xs tracking-[0.25em] text-burgundy-700 uppercase font-bold block mb-2">
            Konfirmasi Kehadiran
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-burgundy-900 font-bold mb-4">
            RSVP & Ucapan Bahagia
          </h2>
          <p className="font-sans text-xs md:text-sm text-gray-550 max-w-sm mx-auto leading-relaxed">
            Berikan konfirmasi kehadiran Anda beserta ucapan doa restu yang tulus untuk memeriahkan hari suci kami.
          </p>
        </div>

        {/* Outer Split Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start px-2">
          
          {/* COLUMN 1: FORM (Spans 5) with card-shadow-premium glassmorphism */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 rounded-[32px] p-6 md:p-8 card-shadow-premium relative"
          >
            <div className="absolute top-0 right-0 w-16 h-16 bg-white/10 rounded-bl-full pointer-events-none" />

            <div className="flex items-center gap-2 mb-6">
              <MessageSquareHeart className="w-5 h-5 text-burgundy-700" />
              <h3 className="font-serif text-lg font-bold text-burgundy-950">
                Formulir RSVP
              </h3>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Input Name */}
              <div className="space-y-1">
                <label className="block text-[10px] font-sans font-bold tracking-widest text-burgundy-800 uppercase">
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Dian Sastrowardoyo"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 bg-white/70 hover:bg-white/90 focus:bg-white/95 border border-gold-300 rounded-xl font-sans text-sm outline-none focus:ring-1 focus:ring-burgundy-700 font-medium text-burgundy-950 transition"
                />
              </div>

              {/* Status Radio Choice Cards */}
              <div className="space-y-2">
                <label className="block text-[10px] font-sans font-bold tracking-widest text-burgundy-800 uppercase">
                  Konfirmasi Kehadiran
                </label>
                
                <div className="space-y-2">
                  {[
                    { id: 'hadir', label: 'Saya Akan Hadir 🎉', color: 'border-gold-200 text-emerald-900 hover:bg-emerald-50/15' },
                    { id: 'belum_pasti', label: 'Masih Belum Pasti 🤔', color: 'border-gold-200 text-amber-950 hover:bg-amber-50/15' },
                    { id: 'tidak_hadir', label: 'Berhalangan Hadir ✉️', color: 'border-gold-200 text-rose-950 hover:bg-rose-50/15' },
                  ].map((option) => {
                    const isSelected = status === option.id;
                    return (
                      <label
                        key={option.id}
                        className={`flex items-center justify-between p-3.5 border rounded-xl cursor-pointer transition ${
                          isSelected 
                            ? 'bg-burgundy-800 border-burgundy-800 text-white shadow-md'
                            : `bg-white/60 backdrop-blur-md ${option.color}`
                        }`}
                      >
                        <span className="font-sans text-xs font-bold">{option.label}</span>
                        <input
                          type="radio"
                          name="attendance_status"
                          value={option.id}
                          checked={isSelected}
                          onChange={() => setStatus(option.id as any)}
                          className="opacity-0 w-0 h-0"
                        />
                        <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                          isSelected ? 'border-white bg-white' : 'border-burgundy-400'
                        }`}>
                          {isSelected && <div className="w-2 h-2 rounded-full bg-burgundy-900" />}
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Text Area Wishing */}
              <div className="space-y-1">
                <label className="block text-[10px] font-sans font-bold tracking-widest text-burgundy-800 uppercase">
                  Ucapan & Doa Restu
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Tuliskan ucapan selamat dan doa tulus untuk kedua mempelai di sini..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-3 bg-white/70 hover:bg-white/90 focus:bg-white/95 border border-gold-300 rounded-xl font-sans text-sm outline-none focus:ring-1 focus:ring-burgundy-700 font-medium text-burgundy-950 transition resize-none leading-relaxed"
                />
              </div>

              {/* Submit trigger button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2 py-3.5 bg-burgundy-800 hover:bg-burgundy-900 disabled:opacity-50 text-white rounded-xl font-sans text-xs tracking-widest uppercase font-bold shadow-md cursor-pointer transition-colors"
              >
                {isSubmitting ? (
                  <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>Kirim Ucapan</span>
                  </>
                )}
              </button>

              {/* Toast response message inside card */}
              <AnimatePresence>
                {submitSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="p-3 bg-emerald-50 text-emerald-800 rounded-xl border border-emerald-200 flex items-center gap-2 text-xs font-sans font-semibold"
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Terima kasih! Ucapan Anda berhasil terkirim ke Buku Tamu.</span>
                  </motion.div>
                )}
              </AnimatePresence>

            </form>
          </motion.div>

          {/* COLUMN 2: WISHES GUEST BOOK LIST (Spans 7) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 flex flex-col h-full self-stretch"
          >
            <div className="flex items-center justify-between mb-4 px-2">
              <h3 className="font-serif text-lg font-bold text-burgundy-950 flex items-center gap-2">
                Buku Tamu digital ({wishes.length})
              </h3>
              <span className="font-sans text-[10px] text-burgundy-700 uppercase tracking-widest bg-[#c9ada7]/20 px-3.5 py-1.5 rounded-full border border-[#c9ada7]/30 font-bold">
                Paling Baru
              </span>
            </div>

            {/* Wishes Scrollbox Area */}
            <div className="flex-1 overflow-y-auto max-h-[510px] pr-2 space-y-4 scroll-smooth">
              <AnimatePresence initial={false}>
                {wishes.map((item) => {
                  let badgeColor = '';
                  let badgeText = '';

                  if (item.status === 'hadir') {
                    badgeColor = 'bg-emerald-50 text-emerald-700 border-emerald-200';
                    badgeText = 'Hadir';
                  } else if (item.status === 'belum_pasti') {
                    badgeColor = 'bg-amber-50 text-amber-700 border-amber-200';
                    badgeText = 'Belum Pasti';
                  } else {
                    badgeColor = 'bg-rose-50 text-rose-700 border-rose-200';
                    badgeText = 'Berhalangan';
                  }

                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: -15, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.4 }}
                      className="bg-white/75 border border-gold-200/60 rounded-2xl p-5 card-shadow-premium"
                    >
                      {/* guest detail line */}
                      <div className="flex justify-between items-start gap-4 mb-2">
                        <div>
                          <h4 className="font-serif text-sm font-bold text-burgundy-950">
                            {item.name}
                          </h4>
                          <span className="font-sans text-[10px] text-gray-400">
                            {item.timestamp}
                          </span>
                        </div>
                        
                        {/* Status tag badge */}
                        <span className={`font-sans text-[9px] uppercase tracking-wider font-semibold px-2.5 py-1 rounded-full border shrink-0 ${badgeColor}`}>
                          {badgeText}
                        </span>
                      </div>

                      {/* Content of wish */}
                      <p className="font-sans text-xs md:text-sm text-gray-700 leading-relaxed font-normal">
                        {item.message}
                      </p>
                    </motion.div>
                  );
                })}
              </AnimatePresence>

              {wishes.length === 0 && (
                <div className="text-center py-12 text-gray-400 font-sans text-xs">
                  Belum ada ucapan. Jadilah yang pertama memberikan doa restu!
                </div>
              )}
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
