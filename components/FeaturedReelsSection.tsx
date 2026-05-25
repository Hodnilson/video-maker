"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import VideoThumbnail from "@/components/VideoThumbnail";
import Button from "@/components/Button";

const reels = [
  {
    id: "campanha-institucional",
    title: "Campanha Institucional",
    client: "TechCorp Brasil",
    category: "INSTITUCIONAL",
    videoSrc: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/videos/campanha-institucional.mp4`,
  },
  {
    id: "documentario-aereo",
    title: "Documentário Aéreo",
    client: "Serra Gaúcha Turismo",
    category: "DOCUMENTÁRIO",
    videoSrc: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/videos/documentario-aereo.mp4`,
  },
  {
    id: "manifesto-marca",
    title: "Manifesto de Marca",
    client: "Grupo Horizonte",
    category: "BRANDING",
    videoSrc: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/videos/manifesto-marca.mp4`,
  },
];

export default function FeaturedReelsSection() {
  const [active, setActive] = useState<(typeof reels)[0] | null>(null);

  return (
    <>
      <section id="reels" className="bg-[#0e0e0e] py-28 md:py-44">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-6 h-px bg-primary-gold/60" />
                <span className="text-primary-gold text-[10px] tracking-[0.45em] font-bold uppercase">
                  Destaques
                </span>
              </div>
              <h2 className="text-text-main text-3xl md:text-5xl font-black tracking-tight">
                Featured{" "}
                <span className="text-primary-gold">Reels</span>.
              </h2>
            </div>
            <Button href="/#work" variant="secondary" icon>
              VER PORTFÓLIO
            </Button>
          </div>

          {/* Grid: 1 featured (col-span-2) + 2 stacked right */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Featured reel — spans 2 cols */}
            <div className="md:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                {/* Gold corner accent on featured */}
                <div className="absolute -top-px -left-px w-10 h-px bg-primary-gold z-10" />
                <div className="absolute -top-px -left-px w-px h-10 bg-primary-gold z-10" />
                <VideoThumbnail
                  src={reels[0].videoSrc}
                  title={reels[0].title}
                  category={reels[0].category}
                  onClick={() => setActive(reels[0])}
                />
              </motion.div>
            </div>

            {/* Two secondary reels stacked */}
            <div className="flex flex-col gap-4">
              {reels.slice(1).map((reel, i) => (
                <motion.div
                  key={reel.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.8,
                    delay: (i + 1) * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <VideoThumbnail
                    src={reel.videoSrc}
                    title={reel.title}
                    category={reel.category}
                    onClick={() => setActive(reel)}
                  />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Index line */}
          <div className="flex items-center gap-6 mt-10">
            <div className="flex-1 h-px bg-white/[0.05]" />
            <span className="text-text-main/20 text-[10px] tracking-[0.3em] font-bold">
              {String(reels.length).padStart(2, "0")} PROJETOS EM DESTAQUE
            </span>
          </div>
        </div>
      </section>

      {/* Lightbox modal */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 backdrop-blur-sm px-4"
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActive(null)}
                className="absolute -top-10 right-0 text-text-main/50 hover:text-text-main transition-colors duration-200 flex items-center gap-2 text-[10px] tracking-[0.3em] font-bold"
              >
                FECHAR <X size={13} strokeWidth={1.5} />
              </button>

              <div className="aspect-video bg-surface-dim border border-white/[0.06]">
                <video
                  src={active.videoSrc}
                  className="w-full h-full object-cover"
                  controls
                  autoPlay
                  playsInline
                />
              </div>

              <div className="flex items-center justify-between mt-4 px-1">
                <div>
                  <p className="text-primary-gold text-[9px] tracking-[0.3em] font-bold mb-1">
                    {active.category}
                  </p>
                  <p className="text-text-main text-sm font-black tracking-tight">
                    {active.title}
                  </p>
                </div>
                <p className="text-text-main/30 text-[11px] tracking-[0.15em] font-medium">
                  {active.client}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
