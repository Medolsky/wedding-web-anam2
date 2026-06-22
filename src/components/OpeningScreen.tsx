/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'motion/react';
import { Heart, Sparkles } from 'lucide-react';

interface OpeningScreenProps {
  onOpen: () => void;
  onOpenStart?: () => void;
  guestName: string;
}

/* ─── auto-scale hook ─── */
function useViewportScale(designW: number, designH: number, pad = 20) {
  const [scale, setScale] = useState(1);
  const recalc = useCallback(() => {
    const sx = (window.innerWidth  - pad * 2) / designW;
    const sy = (window.innerHeight - pad * 2) / designH;
    setScale(Math.min(sx, sy, 1));
  }, [designW, designH, pad]);
  useEffect(() => {
    recalc();
    window.addEventListener('resize', recalc);
    return () => window.removeEventListener('resize', recalc);
  }, [recalc]);
  return scale;
}

/* ─── Shared dark batik backdrop ─── */
function DarkBg() {
  return (
    <>
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'linear-gradient(160deg,#120408 0%,#1e0810 40%,#2a0d18 70%,#100306 100%)' }}/>
      {/* kawung batik overlay */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ opacity: 0.05 }}
        preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id="kw" x="0" y="0" width="64" height="64" patternUnits="userSpaceOnUse">
            <ellipse cx="32" cy="32" rx="10" ry="6"  stroke="#cca75c" strokeWidth="0.8" fill="none"/>
            <ellipse cx="32" cy="32" rx="6"  ry="10" stroke="#cca75c" strokeWidth="0.8" fill="none"/>
            <ellipse cx="32" cy="17" rx="6"  ry="9"  stroke="#cca75c" strokeWidth="0.6" fill="none"/>
            <ellipse cx="32" cy="47" rx="6"  ry="9"  stroke="#cca75c" strokeWidth="0.6" fill="none"/>
            <ellipse cx="17" cy="32" rx="9"  ry="6"  stroke="#cca75c" strokeWidth="0.6" fill="none"/>
            <ellipse cx="47" cy="32" rx="9"  ry="6"  stroke="#cca75c" strokeWidth="0.6" fill="none"/>
            <circle  cx="32" cy="32" r="2"   fill="#cca75c"/>
            <circle  cx="16" cy="16" r="1"   fill="#f0bdc7" fillOpacity="0.45"/>
            <circle  cx="48" cy="16" r="1"   fill="#f0bdc7" fillOpacity="0.45"/>
            <circle  cx="16" cy="48" r="1"   fill="#f0bdc7" fillOpacity="0.45"/>
            <circle  cx="48" cy="48" r="1"   fill="#f0bdc7" fillOpacity="0.45"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#kw)"/>
      </svg>
      {/* corner glows */}
      <div className="absolute top-0 left-0 w-56 h-56 pointer-events-none"
        style={{ background:'radial-gradient(circle at 0% 0%,rgba(177,51,83,0.13) 0%,transparent 70%)' }}/>
      <div className="absolute bottom-0 right-0 w-56 h-56 pointer-events-none"
        style={{ background:'radial-gradient(circle at 100% 100%,rgba(204,167,92,0.09) 0%,transparent 70%)' }}/>
      {/* center ambient */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background:'radial-gradient(ellipse 60% 60% at 50% 50%,rgba(204,167,92,0.07) 0%,transparent 70%)' }}/>
    </>
  );
}

/* ─── floating dust particles ─── */
function Particle({ i }: { i: number; [key: string]: any }) {
  const x = (i * 137.5) % 100;
  const y = (i * 91.3)  % 100;
  const sz = 2 + (i % 3);
  return (
    <motion.span className="absolute rounded-full pointer-events-none"
      style={{ left: `${x}%`, top: `${y}%`, width: sz, height: sz,
        background: 'radial-gradient(circle,rgba(204,167,92,0.7) 0%,transparent 70%)' }}
      animate={{ opacity: [0, 0.8, 0], scale: [0.4, 1.5, 0.4], y: [0, -14, 0] }}
      transition={{ duration: 4 + (i % 5), repeat: Infinity, delay: (i % 8) * 0.6, ease: 'easeInOut' }}
    />
  );
}

export default function OpeningScreen({ onOpen, onOpenStart, guestName }: OpeningScreenProps) {
  const scale = useViewportScale(380, 580, 20);
  const pts = Array.from({ length: 24 }, (_, i) => i);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center">
      <DarkBg />
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {pts.map(i => <Particle key={i} i={i} />)}
      </div>

      {/* 3D scaled canvas container */}
      <div style={{
        width: 380, height: 580,
        transform: `scale(${scale})`,
        transformOrigin: 'center center',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
      }}>

        {/* Top rule */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          style={{ width: 110, height: 1, marginBottom: 24,
            background: 'linear-gradient(90deg,transparent,rgba(204,167,92,0.65),transparent)' }}
        />

        {/* Pre-title */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          style={{ fontFamily: 'var(--font-display)', fontSize: 10, letterSpacing: '0.38em',
            textTransform: 'uppercase', color: 'rgba(204,167,92,0.60)', marginBottom: 20 }}
        >
          The Wedding Of
        </motion.p>

        {/* Names */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.25, 1, 0.5, 1] }}
          style={{ fontFamily: 'var(--font-cursive)', fontSize: 82, lineHeight: 1, margin: 0,
            color: '#d7c18c', textShadow: '0 0 40px rgba(204,167,92,0.4), 0 2px 4px rgba(0,0,0,0.55)' }}
        >
          Aditya & Clarissa
        </motion.h1>

        {/* Heart icon */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.7, type: 'spring', stiffness: 260 }}
          style={{ margin: '14px 0' }}
        >
          <motion.div animate={{ scale: [1, 1.25, 1] }} transition={{ duration: 1.6, repeat: Infinity }}>
            <Heart style={{ width: 22, height: 22, color: '#cf5875', fill: 'rgba(207,88,117,0.52)' }}/>
          </motion.div>
        </motion.div>

        {/* Guest Name Card */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          style={{
            margin: '28px 0 36px',
            width: 320,
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(204, 167, 92, 0.25)',
            borderRadius: '16px',
            padding: '18px 24px',
            boxShadow: '0 12px 40px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
          }}
        >
          <p style={{
            fontFamily: 'var(--font-display)',
            fontSize: 8.5,
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: 'rgba(204, 167, 92, 0.65)',
            margin: '0 0 6px 0',
            fontWeight: 'bold',
          }}>
            Kepada Yth. Bapak/Ibu/Saudara/i
          </p>
          <p style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 18,
            fontWeight: 700,
            color: 'rgba(240, 220, 180, 0.95)',
            margin: 0,
            textShadow: '0 2px 8px rgba(0, 0, 0, 0.5)',
          }}>
            {guestName || 'Tamu Undangan'}
          </p>
        </motion.div>

        {/* Action Button */}
        <motion.button
          initial={{ opacity: 0, y: 18, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 1, ease: [0.34, 1.3, 0.64, 1] }}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => {
            if (onOpenStart) onOpenStart();
            onOpen();
          }}
          style={{
            position: 'relative', overflow: 'hidden', cursor: 'pointer',
            padding: '14px 48px', borderRadius: 999,
            background: 'linear-gradient(135deg,rgba(98,10,32,0.95),rgba(150,32,63,0.9),rgba(98,10,32,0.95))',
            border: '1px solid rgba(204,167,92,0.55)',
            boxShadow: '0 0 25px rgba(204,167,92,0.22), 0 8px 24px rgba(0,0,0,0.4)',
          }}
        >
          <motion.div animate={{ x: ['-110%', '160%'] }}
            transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 1.5 }}
            style={{ position: 'absolute', inset: 0, pointerEvents: 'none',
              background: 'linear-gradient(90deg,transparent,rgba(255,255,255,0.07),transparent)', width: '55%' }}
          />
          <span style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', gap: 10 }}>
            <Sparkles style={{ width: 15, height: 15, color: '#cca75c' }}/>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 10.5, letterSpacing: '0.28em',
              textTransform: 'uppercase', fontWeight: 600, color: 'rgba(220,195,140,0.95)' }}>
              Buka Undangan
            </span>
          </span>
        </motion.button>

        {/* Bottom rule */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.2 }}
          style={{ width: 110, height: 1, marginTop: 28,
            background: 'linear-gradient(90deg,transparent,rgba(204,167,92,0.45),transparent)' }}
        />

      </div>
    </div>
  );
}
