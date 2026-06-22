/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CreditCard, Copy, Check, Gift, Heart, Send } from 'lucide-react';

export default function DigitalGiftSection() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const paymentOptions = [
    {
      id: 'bca',
      bankName: 'Bank BCA',
      accountNumber: '8645028472',
      holderName: 'Aditya Pramana',
      logoColor: 'text-blue-600',
    },
    {
      id: 'mandiri',
      bankName: 'Bank Mandiri',
      accountNumber: '137001837492',
      holderName: 'Clarissa Amalia',
      logoColor: 'text-yellow-600',
    },
  ];

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => {
      setCopiedId(null);
    }, 2500);
  };

  return (
    <section id="amplop-digital" className="relative py-24 px-4 bg-watercolor overflow-hidden">
      {/* Decorative Vectors */}
      <div className="absolute top-10 left-10 text-burgundy-200 opacity-25 select-none animate-float-slow">
        <Gift className="w-16 h-16" />
      </div>
      <div className="absolute bottom-10 right-10 text-burgundy-200 opacity-25 select-none animate-float-slower">
        <Heart className="w-12 h-12 fill-burgundy-200/25" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16 flex flex-col items-center">
          <span className="font-display text-xs tracking-[0.25em] text-burgundy-700 uppercase font-bold block mb-2">
            Tanda Kasih
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-burgundy-900 font-bold">
            Amplop Digital & Kado
          </h2>
          <p className="font-sans text-xs md:text-sm text-burgundy-950 font-medium mt-2 max-w-md mx-auto leading-relaxed">
            Doa restu Anda adalah karunia terindah bagi kami. Namun, jika Anda ingin menyematkan tanda kasih, kami menyediakan fitur amplop digital berikut.
          </p>

          {/* Elegant Gift Section Bouquet Clipart */}
          <div className="w-32 h-16 mt-4 relative flex items-center justify-center select-none pointer-events-none">
            <img
              src="https://images.unsplash.com/photo-1596436889106-be35e843f974?auto=format&fit=crop&q=80&w=250"
              alt="Decorative Watercolor Bouquet"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain filter drop-shadow-[0_2px_8px_rgba(177,51,83,0.12)] opacity-95 animate-float-slower"
            />
          </div>
        </div>

        {/* Gift Options Grid with card-shadow-premium glassmorphism */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-2 max-w-3xl mx-auto mb-12">
          
          {paymentOptions.map((pay) => (
            <motion.div
              key={pay.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8 }}
              className="relative rounded-3xl p-8 card-shadow-premium flex flex-col justify-between overflow-hidden group"
            >
              {/* Card visual details */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-white/20 rounded-bl-full pointer-events-none transition-all duration-500 group-hover:scale-110" />
              
              <div>
                <div className="flex justify-between items-center mb-6">
                  {/* Bank Name stylized */}
                  <span className={`font-serif text-xl font-black text-burgundy-900`}>
                    {pay.bankName}
                  </span>
                  <CreditCard className="w-5 h-5 text-burgundy-600" />
                </div>

                <div className="space-y-1 mb-6">
                  <p className="font-sans text-[10px] uppercase tracking-widest text-[#96203f] font-bold">
                    Nomor Rekening
                  </p>
                  <p className="font-mono text-2xl font-extrabold text-burgundy-950 tracking-wider">
                    {pay.accountNumber}
                  </p>
                </div>

                <div className="space-y-1 mb-8">
                  <p className="font-sans text-[10px] uppercase tracking-widest text-[#96203f] font-bold">
                    Atas Nama
                  </p>
                  <p className="font-serif text-md font-bold text-burgundy-900 bg-gold-100/50 py-1 px-3.5 rounded-lg border border-gold-200 inline-block">
                    {pay.holderName}
                  </p>
                </div>
              </div>

              {/* Copy Button */}
              <button
                onClick={() => handleCopy(pay.id, pay.accountNumber)}
                className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-sans text-xs tracking-wider uppercase font-bold border cursor-pointer transition-all duration-300 ${
                  copiedId === pay.id
                    ? 'bg-emerald-600 border-transparent text-white shadow-md'
                    : 'bg-burgundy-800 hover:bg-burgundy-900 border-transparent text-white shadow-sm'
                }`}
              >
                {copiedId === pay.id ? (
                  <>
                    <Check className="w-4 h-4 text-white" />
                    <span>Tersalin!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Salin Rekening</span>
                  </>
                )}
              </button>
            </motion.div>
          ))}
        </div>

        {/* Physical Gift Card Address inside full-width container with card-shadow-premium */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mx-auto rounded-3xl p-8 card-shadow-premium text-center px-4"
        >
          <div className="w-12 h-12 bg-white/60 rounded-full flex items-center justify-center text-burgundy-600 mx-auto mb-4 border border-gold-300 shadow-sm">
            <Gift className="w-5 h-5 text-burgundy-600" />
          </div>
          
          <h3 className="font-serif text-lg font-bold text-burgundy-900 mb-2">
            Kirim Hadiah Fisik
          </h3>
          <p className="font-sans text-xs text-burgundy-950 max-w-sm mx-auto mb-6 leading-relaxed font-medium">
            Apabila Anda berencana mengirimkan kado fisik, silakan kirimkan kado melalui alamat pengiriman utama berikut:
          </p>

          <div className="bg-white/70 px-6 py-5 rounded-2xl border border-gold-300 inline-block text-center max-w-md mx-auto mb-6 shadow-sm">
            <p className="font-serif text-sm font-bold text-burgundy-900 mb-1">
              Kediaman Mempelai Wanita (Hotel Mulia / Alamat Penerima)
            </p>
            <p className="font-sans text-xs text-burgundy-750 leading-relaxed font-bold">
              a.n. Clarissa Amalia (Gifts Desk) — 0812-3456-7890
            </p>
            <p className="font-sans text-xs text-burgundy-950 leading-relaxed mt-1 font-extrabold">
              Jl. Asia Afrika, Gelora, Tanah Abang, Jakarta Pusat, DKI Jakarta — 10270
            </p>
          </div>

          <div className="flex justify-center">
            <button
              onClick={() => handleCopy('alamat', 'Clarissa Amalia, Jl. Asia Afrika, Gelora, Tanah Abang, Jakarta Pusat, DKI Jakarta - 10270 (081234567890)')}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-full font-sans text-xs uppercase tracking-widest font-bold border transition-all cursor-pointer ${
                copiedId === 'alamat'
                  ? 'bg-emerald-600 border-transparent text-white shadow-md'
                  : 'bg-white/80 border-gold-400 hover:bg-gold-50 text-burgundy-900 shadow-sm'
              }`}
            >
              {copiedId === 'alamat' ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Alamat Tersalin!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Salin Alamat Kirim</span>
                </>
              )}
            </button>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
