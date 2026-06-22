/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, VolumeX, Music } from 'lucide-react';

interface AudioPlayerProps {
  playAutomatically: boolean;
}

export default function AudioPlayer({ playAutomatically }: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Elegant soft piano instrumental URL from Mixkit/WAV source
    const audio = new Audio('https://assets.mixkit.co/music/preview/mixkit-delicate-piano-462.mp3');
    audio.loop = true;
    audio.volume = 0.5;
    audioRef.current = audio;

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (playAutomatically && audioRef.current) {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch((err) => {
          console.log('Autoplay blocked or audio load error, waiting for interaction:', err);
          setIsPlaying(false);
        });
    }
  }, [playAutomatically]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(err => console.log(err));
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <motion.button
        onClick={togglePlay}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className={`relative flex items-center justify-center w-12 h-12 rounded-full cursor-pointer transition-all duration-500 shadow-lg border border-gold-300/45 ${
          isPlaying 
            ? 'bg-burgundy-800 text-white shadow-burgundy-900/25' 
            : 'bg-white text-burgundy-900 shadow-black/5'
        }`}
        title={isPlaying ? "Matikan Musik" : "Putar Musik"}
      >
        {/* Revolving CD Spinner effect */}
        {isPlaying && (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 rounded-full border-2 border-dashed border-gold-300/50"
          />
        )}

        <div className="relative z-10">
          {isPlaying ? (
            <Volume2 className="w-5 h-5 animate-pulse" />
          ) : (
            <VolumeX className="w-5 h-5" />
          )}
        </div>

        {/* Floating notes as visual cue */}
        {isPlaying && (
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0, y: 0, scale: 0.8 }}
              animate={{ 
                opacity: [0, 0.8, 0], 
                y: -18,
                x: [0, -6, 6, 0],
                scale: [0.8, 1.2, 0.8]
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity,
                ease: 'easeOut'
              }}
              className="absolute -top-1 -right-1 text-gold-500 font-mono text-[10px] pointer-events-none select-none"
            >
              <Music className="w-3.5 h-3.5" />
            </motion.div>
          </AnimatePresence>
        )}
      </motion.button>
    </div>
  );
}
