"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

type Particle = {
  id: number;
  x: number;
  y: number;
  size: number;
  isGold: boolean;
  opacity: number;
  duration: number;
  dx: number;
  dy: number;
  delay: number;
};

export default function BackgroundEffects() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    setParticles(
      Array.from({ length: 42 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 2.5 + 0.8,
        isGold: Math.random() < 0.28,
        opacity: Math.random() * 0.1 + 0.04,
        duration: Math.random() * 25 + 20,
        dx: (Math.random() - 0.5) * 80,
        dy: (Math.random() - 0.5) * 80,
        delay: Math.random() * -30,
      }))
    );
  }, []);

  if (!particles.length) return null;

  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            backgroundColor: p.isGold ? "#f3b61f" : "#ffffff",
            opacity: p.opacity,
          }}
          animate={{
            x: [0, p.dx, p.dx * -0.4, 0],
            y: [0, p.dy, p.dy * -0.6, 0],
            opacity: [
              p.opacity,
              p.opacity * 2.2,
              p.opacity * 0.3,
              p.opacity,
            ],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}
