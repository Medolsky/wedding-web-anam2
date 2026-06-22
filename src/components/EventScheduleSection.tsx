/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, MapPin, ExternalLink, CalendarPlus, Sparkles, Star } from 'lucide-react';

/* Javanese ornamental SVG divider */
function BatikDivider() {
  return (
    <svg width="240" height="24" viewBox="0 0 240 24" fill="none" className="mx-auto opacity-60">
      <line x1="0" y1="12" x2="90" y2="12" stroke="url(#g1)" strokeWidth="1"/>
      <circle cx="105" cy="12" r="3" fill="none" stroke="#bfa15f" strokeWidth="1.2"/>
      <circle cx="105" cy="12" r="1.2" fill="#bfa15f" fillOpacity="0.7"/>
      <circle cx="120" cy="12" r="5" fill="none" stroke="#bfa15f" strokeWidth="1.5"/>
      <path d="M120 7 L125 12 L120 17 L115 12 Z" fill="none" stroke="#bfa15f" strokeWidth="1"/>
      <circle cx="120" cy="12" r="1.8" fill="#bfa15f" fillOpacity="0.6"/>
      <circle cx="135" cy="12" r="3" fill="none" stroke="#bfa15f" strokeWidth="1.2"/>
      <circle cx="135" cy="12" r="1.2" fill="#bfa15f" fillOpacity="0.7"/>
      <line x1="150" y1="12" x2="240" y2="12" stroke="url(#g2)" strokeWidth="1"/>
      <defs>
        <linearGradient id="g1" x1="0" y1="0" x2="90" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#bfa15f" stopOpacity="0"/>
          <stop offset="1" stopColor="#bfa15f" stopOpacity="0.7"/>
        </linearGradient>
        <linearGradient id="g2" x1="150" y1="0" x2="240" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#bfa15f" stopOpacity="0.7"/>
          <stop offset="1" stopColor="#bfa15f" stopOpacity="0"/>
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function EventScheduleSection() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: false });
  const [tick, setTick] = useState(false);

  const targetDateStr = '2026-08-15T09:00:00+07:00';

  useEffect(() => {
    const calculateTime = () => {
      const difference = +new Date(targetDateStr) - +new Date();
      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true });
        return;
      }
      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
        isExpired: false,
      });
      setTick(t => !t);
    };
    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const gcalUrl = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=Pernikahan+Aditya+%26+Clarissa&dates=20260815T020000Z/20260815T140000Z&details=Undangan+pernikahan+Aditya+%26+Clarissa&location=Hotel+Mulia+Senayan+Jakarta';
  const gmapsUrl = 'https://maps.google.com/?q=Hotel+Mulia+Senayan+Jakarta';

  return (
    <section id="acara" className="relative py-16 px-4 bg-batik" style={{ overflowX: 'clip' }}>
      {/* Top SVG wave */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none pointer-events-none">
        <svg className="block w-full h-[50px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M1200 120L0 120 0 0C161 64 344 100 533 102 755 104 983 67 1200 0Z" className="fill-burgundy-50/30"/>
        </svg>
      </div>

      {/* Ambient glows */}
      <div className="absolute top-1/3 -left-20 w-64 h-64 rounded-full bg-gold-100/20 blur-3xl pointer-events-none animate-glow-pulse" />
      <div className="absolute top-2/3 -right-20 w-64 h-64 rounded-full bg-burgundy-100/15 blur-3xl pointer-events-none animate-glow-pulse" />

      <div className="max-w-5xl mx-auto relative z-10">

        {/* — SECTION HEADER — */}
        <div className="text-center mb-14 flex flex-col items-center">
          <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7 }}
          >
            <span className="font-display text-[10px] sm:text-xs tracking-[0.3em] text-burgundy-700 uppercase font-bold block mb-3">
              Menuju Hari Bahagia
            </span>
            <h2 className="font-serif text-3xl md:text-5xl text-burgundy-900 font-bold mb-2">
              Hitung Mundur Pernikahan
            </h2>
            <p className="font-serif italic text-sm text-gold-800 mb-6">
              "Setiap detik adalah bagian dari perjalanan indah menuju hari istimewa kami."
            </p>
          </motion.div>

          <BatikDivider />
        </div>

        {/* — PREMIUM COUNTDOWN TIMER — */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9 }}
          className="mb-16"
        >
          {/* Outer glow frame */}
          <div className="relative max-w-2xl mx-auto">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-gold-200/30 to-burgundy-100/20 blur-xl" />
            <div className="relative rounded-3xl border border-gold-300/40 bg-white/30 backdrop-blur-sm p-6 sm:p-8"
              style={{ boxShadow: '0 20px 60px rgba(98,10,32,0.10), inset 0 1px 0 rgba(255,255,255,0.7)' }}
            >
              {/* Batik corner marks */}
              <div className="absolute top-3 left-3 w-8 h-8 border-t-2 border-l-2 border-gold-400/50 rounded-tl-lg" />
              <div className="absolute top-3 right-3 w-8 h-8 border-t-2 border-r-2 border-gold-400/50 rounded-tr-lg" />
              <div className="absolute bottom-3 left-3 w-8 h-8 border-b-2 border-l-2 border-gold-400/50 rounded-bl-lg" />
              <div className="absolute bottom-3 right-3 w-8 h-8 border-b-2 border-r-2 border-gold-400/50 rounded-br-lg" />

              {/* Date banner */}
              <div className="text-center mb-6">
                <p className="font-display text-[9px] sm:text-[11px] tracking-[0.3em] text-gold-700 uppercase font-bold">
                  Sabtu · 15 Agustus 2026 · Hotel Mulia Senayan Jakarta
                </p>
              </div>

              {/* Timer boxes */}
              <div className="flex flex-wrap justify-center gap-2 sm:gap-4">
                {[
                  { label: 'Hari', value: timeLeft.days, sublabel: 'Days' },
                  { label: 'Jam', value: timeLeft.hours, sublabel: 'Hours' },
                  { label: 'Menit', value: timeLeft.minutes, sublabel: 'Minutes' },
                  { label: 'Detik', value: timeLeft.seconds, sublabel: 'Seconds' },
                ].map((box, index) => (
                  <motion.div
                    key={box.label}
                    initial={{ opacity: 0, y: 20, scale: 0.9 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="countdown-box flex flex-col justify-center items-center"
                    style={{ width: 'clamp(64px, 18vw, 96px)', height: 'clamp(72px, 20vw, 108px)' }}
                  >
                    <motion.span
                      key={`${box.label}-${box.value}`}
                      initial={{ y: -10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.2 }}
                      className="font-ornate font-bold text-burgundy-900 tracking-tight"
                      style={{ fontSize: 'clamp(22px, 5vw, 40px)' }}
                    >
                      {timeLeft.isExpired ? '00' : String(box.value).padStart(2, '0')}
                    </motion.span>
                    <span className="font-display text-[8px] sm:text-[9px] uppercase tracking-[0.15em] text-gold-700 font-bold mt-1">
                      {box.label}
                    </span>
                    <span className="font-sans text-[6px] uppercase tracking-wider text-mauve-400 mt-0.5 hidden sm:block">
                      {box.sublabel}
                    </span>
                  </motion.div>
                ))}
              </div>

              {timeLeft.isExpired && (
                <motion.p initial={{ scale: 0.9 }} animate={{ scale: 1 }}
                  className="text-center font-serif text-burgundy-900 font-semibold italic mt-4 text-sm"
                >
                  🎉 Hari yang ditunggu-tunggu telah tiba!
                </motion.p>
              )}
            </div>
          </div>
        </motion.div>

        {/* — EVENT CARDS — */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 px-2 mb-14">
          {[
            {
              tag: 'Ijab & Kabul', title: 'Akad Nikah',
              date: 'Sabtu, 15 Agustus 2026', dateNote: 'Khidmat & Sakral',
              time: 'Pukul 08.00 – 10.00 WIB', timeNote: 'Prosesi Inti',
              location: 'Grand Ballroom – Hotel Mulia', address: 'Jl. Asia Afrika, Gelora, Tanah Abang, Jakarta Pusat',
              dresscode: 'Pakaian formal nuansa Earthy Tone atau Blush Pink.',
              dir: -1,
            },
            {
              tag: 'Perayaan Agung', title: 'Resepsi Pernikahan',
              date: 'Sabtu, 15 Agustus 2026', dateNote: 'Malam Meriah',
              time: 'Pukul 11.00 – 14.00 WIB', timeNote: 'Ramah Tamah',
              location: 'Grand Ballroom – Hotel Mulia', address: 'Jl. Asia Afrika, Gelora, Tanah Abang, Jakarta Pusat',
              dresscode: 'Batik Elegan, Gaun, atau Jas dengan nuansa Blush Pink, Gold, atau Muted Earthy.',
              dir: 1,
            },
          ].map((ev) => (
            <motion.div
              key={ev.title}
              initial={{ opacity: 0, x: ev.dir * 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8 }}
              className="relative rounded-3xl p-7 card-shadow-premium overflow-hidden group"
            >
              {/* Corner glow */}
              <div className="absolute -top-8 -right-8 w-24 h-24 bg-gold-100/30 rounded-full group-hover:scale-150 transition-all duration-700 pointer-events-none" />

              <div className="flex items-center gap-2 mb-5">
                <Star className="w-4 h-4 text-gold-500 fill-gold-200/60" />
                <span className="font-display text-[9px] tracking-[0.25em] text-gold-700 uppercase font-bold">
                  {ev.tag}
                </span>
              </div>

              <h3 className="font-serif text-2xl text-burgundy-900 font-bold mb-3">{ev.title}</h3>
              <div className="h-[1.5px] w-10 bg-gradient-to-r from-burgundy-400 to-transparent mb-5" />

              <div className="space-y-3.5 mb-6">
                {[
                  { Icon: Calendar, main: ev.date, sub: ev.dateNote },
                  { Icon: Clock,    main: ev.time, sub: ev.timeNote },
                  { Icon: MapPin,   main: ev.location, sub: ev.address },
                ].map(({ Icon, main, sub }) => (
                  <div key={main} className="flex items-start gap-3 text-sm">
                    <div className="w-8 h-8 rounded-lg bg-burgundy-50/80 border border-burgundy-100 flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-4 h-4 text-burgundy-600" />
                    </div>
                    <div>
                      <p className="font-sans font-bold text-burgundy-950 text-sm">{main}</p>
                      <p className="text-[11px] text-burgundy-500 font-semibold">{sub}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-white/60 p-4 rounded-2xl border border-gold-200 text-xs text-burgundy-950 font-medium shadow-sm">
                <span className="font-bold text-gold-700 block mb-1">📋 Saran Busana:</span>
                <p dangerouslySetInnerHTML={{ __html: ev.dresscode.replace(/Earthy Tone|Blush Pink|Gold|Muted Earthy|Batik Elegan/g, '<strong>$&</strong>') }} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* — CTA BUTTONS — */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 max-w-lg mx-auto mb-14 px-4">
          <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
            target="_blank" rel="noopener noreferrer" href={gcalUrl}
            className="flex-1 flex items-center justify-center gap-2 bg-burgundy-800 hover:bg-burgundy-900 text-white font-sans text-xs uppercase tracking-widest px-6 py-3.5 rounded-full shadow-md cursor-pointer transition-all font-semibold border border-transparent hover:border-gold-300"
          >
            <CalendarPlus className="w-4 h-4" />
            <span>Simpan ke Kalender</span>
          </motion.a>
          <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
            target="_blank" rel="noopener noreferrer" href={gmapsUrl}
            className="flex-1 flex items-center justify-center gap-2 bg-white hover:bg-gold-50 text-burgundy-950 border border-gold-300 font-sans text-xs uppercase tracking-widest px-6 py-3.5 rounded-full shadow-md cursor-pointer transition-all font-semibold"
          >
            <ExternalLink className="w-4 h-4 text-gold-500" />
            <span>Petunjuk Arah</span>
          </motion.a>
        </div>

        {/* — EMBEDDED MAP — */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1 }}
          className="w-full bg-white border border-gold-200 rounded-3xl p-4 md:p-6 card-shadow-premium lg:max-w-4xl mx-auto"
        >
          <div className="text-center mb-3 font-display text-[9px] text-gold-700 uppercase tracking-widest font-bold">
            Peta Lokasi — Hotel Mulia Senayan, Jakarta
          </div>
          <div className="relative w-full h-[280px] md:h-[380px] rounded-2xl overflow-hidden border border-gold-100/50">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.3683100346083!2d106.79644027411623!3d-6.215065260875317!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f1437142b47f%3A0xe54e2fe7e4e8ffb8!2sHotel%20Mulia%20Senayan%20Jakarta!5e0!3m2!1sid!2sid!4v1714856030999!5m2!1sid!2sid"
              width="100%" height="100%"
              style={{ border: 0 }} allowFullScreen loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Lokasi Pernikahan"
              className="absolute inset-0"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
