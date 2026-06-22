/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface Petal {
  id: number;
  left: string;
  size: number;
  delay: number;
  duration: number;
  color: string;
  shapeType: number;
  swayRange: number;
  rotate: number;
}

function PetalShape({ shapeType, size, color }: { shapeType: number; size: number; color: string }) {
  switch (shapeType) {
    case 0:
      // Heart petal
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill={color} opacity="0.55">
          <path d="M12 21C12 21 3 14 3 8.5C3 5.46 5.46 3 8.5 3C10.3 3 11.4 3.9 12 4.5C12.6 3.9 13.7 3 15.5 3C18.54 3 21 5.46 21 8.5C21 14 12 21 12 21Z"/>
        </svg>
      );
    case 1:
      // Leaf petal
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill={color} opacity="0.50">
          <path d="M21 3C11.66 3 4 10.66 4 20C9.64 20 20 12.48 21 3Z"/>
        </svg>
      );
    case 2:
      // Diamond / kawung petal
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill={color} opacity="0.45">
          <path d="M12 2 L22 12 L12 22 L2 12 Z"/>
        </svg>
      );
    default:
      // Ellipse petal
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill={color} opacity="0.50">
          <ellipse cx="12" cy="12" rx="6" ry="10"/>
        </svg>
      );
  }
}

export default function FallingPetals() {
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    const colors = [
      '#f0bdc7', // light sakura pink
      '#cf5875', // rich rose pink
      '#e28ca0', // warm peach
      '#eadfb5', // glistening gold
      '#d7c18c', // pale gold
      '#c9ada7', // dusty mauve
    ];

    const generated: Petal[] = Array.from({ length: 14 }).map((_, i) => ({
      id: i,
      left: `${(i * 7 + (i % 3) * 2.5) % 96}%`,
      size: 9 + (i % 5) * 2.5,
      delay: -(i * 1.8),
      duration: 14 + (i % 5) * 3,
      color: colors[i % colors.length],
      shapeType: i % 4,
      swayRange: 30 + (i % 4) * 15,
      rotate: i % 2 === 0 ? 360 : -360,
    }));

    setPetals(generated);
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none overflow-hidden z-10">
      {petals.map((pt) => (
        <motion.div
          key={pt.id}
          className="absolute"
          style={{ left: pt.left, top: '-6%' }}
          animate={{
            y: ['0vh', '108vh'],
            x: [0, pt.swayRange, -pt.swayRange * 0.7, pt.swayRange * 0.4, 0],
            rotate: [0, pt.rotate * 0.5, pt.rotate],
          }}
          transition={{
            duration: pt.duration,
            repeat: Infinity,
            delay: pt.delay,
            ease: 'linear',
          }}
        >
          <PetalShape shapeType={pt.shapeType} size={pt.size} color={pt.color} />
        </motion.div>
      ))}
    </div>
  );
}
