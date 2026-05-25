"use client";

import { motion } from "framer-motion";
import { Play, ArrowUpRight, ChevronDown } from "lucide-react";
import Link from "next/link";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      delay: i * 0.16,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export default function HeroSection() {
  return (
    <section className="relative h-screen flex items-center overflow-hidden">
      {/* Background video — blurred, scale-110 prevents blur edge artifacts */}
      <div className="absolute inset-0 blur-sm scale-110">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src=`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/videos/hero-bg.mp4` type="video/mp4" />
        </video>
        {/* Fallback surface when video hasn't loaded yet */}
        <div className="absolute inset-0 bg-surface" style={{ zIndex: -1 }} />
      </div>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/72" />

      {/* Cinematic gradient layers */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/30 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#131313] via-transparent to-transparent" />

      {/* Film grain */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundSize: "200px 200px",
        }}
      />

      {/* Left edge accent */}
      <div className="absolute left-0 top-1/4 bottom-1/4 w-px bg-gradient-to-b from-transparent via-primary-gold/40 to-transparent" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-16">
        <div className="max-w-3xl">
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="flex items-center gap-2.5 mb-8"
          >
            <div className="w-6 h-px bg-primary-gold" />
            <span className="text-primary-gold text-[10px] tracking-[0.45em] font-bold uppercase">
              Produção Audiovisual Corporativa
            </span>
          </motion.div>

          <motion.h1
            custom={1}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="text-text-main text-[clamp(2rem,4.5vw,3.75rem)] font-black leading-[1.1] tracking-[-0.02em] mb-5"
          >
            Produção de vídeos que conectam{" "}
            <span className="text-primary-gold">marcas</span>, pessoas e
            resultados.
          </motion.h1>

          <motion.p
            custom={2}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="text-text-main/55 text-[clamp(0.9rem,1.4vw,1.05rem)] font-medium leading-relaxed tracking-wide mb-10 max-w-xl"
          >
            Especialistas em captação aérea e cinematografia corporativa de alto
            padrão. Do conceito à entrega final em 4K.
          </motion.p>

          <motion.div
            custom={3}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="flex flex-wrap gap-4"
          >
            <Link
              href="/#work"
              className="flex items-center gap-2.5 border border-primary-gold text-primary-gold text-[11px] font-black tracking-[0.22em] px-7 py-3.5 hover:bg-primary-gold hover:text-on-primary transition-all duration-300"
            >
              <Play size={10} className="fill-current" strokeWidth={0} />
              VER TRABALHOS
            </Link>

            <Link
              href="/budget"
              className="flex items-center gap-1.5 bg-primary-gold text-on-primary text-[11px] font-black tracking-[0.22em] px-7 py-3.5 hover:opacity-90 transition-opacity duration-300"
            >
              FAZER ORÇAMENTO
              <ArrowUpRight size={14} strokeWidth={2} />
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-text-main/25 text-[9px] tracking-[0.4em] font-medium">
          SCROLL
        </span>
        <ChevronDown
          size={13}
          className="text-text-main/25 animate-bounce"
          strokeWidth={1}
        />
      </motion.div>
    </section>
  );
}
