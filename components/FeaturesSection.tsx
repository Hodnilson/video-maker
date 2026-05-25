"use client";

import { motion } from "framer-motion";
import { Aperture, Lightbulb, Wind, Scissors, X } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import VideoThumbnail from "./VideoThumbnail";
import { useState, useEffect } from "react";
import { createPortal } from "react-dom";

const features: {
  number: string;
  title: string;
  description: string;
  Icon: LucideIcon;
  videoSrc?: string;
  videoPoster?: string;
}[] = [
  {
    number: "01",
    title: "Qualidade Cinematográfica",
    description:
      "Câmeras Full Frame, lentes anamórficas e iluminação profissional. Cada frame construído para comunicar autoridade e beleza visual.",
    Icon: Aperture,
    videoSrc: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/videos/VÍDEO-MOTOCROSS-ARENA-BEIRA-RIO.mp4`,
  },
  {
    number: "02",
    title: "Direção Criativa",
    description:
      "Conceito, roteiro e direção de arte sob medida. Narrativas que conectam a identidade da sua marca ao emocional do público.",
    Icon: Lightbulb,
  },
  {
    number: "03",
    title: "Captação Aérea",
    description:
      "Drone com câmera 6K operado por piloto certificado ANAC. Perspectivas aéreas que ampliam o alcance visual da sua produção.",
    Icon: Wind,
  },
  {
    number: "04",
    title: "Edição Premium",
    description:
      "Color grading cinematográfico, motion design e trilha licenciada. Entrega em 4K com múltiplos formatos e ratios.",
    Icon: Scissors,
  },
];

const slideIn = {
  hidden: { opacity: 0, x: -32 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
};

const slideInRight = {
  hidden: { opacity: 0, x: 32 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function FeaturesSection() {
  const [activeVideo, setActiveVideo] = useState<{src: string; title: string} | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!activeVideo) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveVideo(null);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [activeVideo]);

  return (
    <>
      <section id="services" className="bg-surface py-24 md:py-36">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="mb-24 md:mb-32">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-6 h-px bg-primary-gold/60" />
            <span className="text-primary-gold text-[10px] tracking-[0.45em] font-bold uppercase">
              Serviços
            </span>
          </div>
          <h2 className="text-text-main text-3xl md:text-5xl font-black tracking-tight">
            Mais que vídeos.{" "}
            <span className="text-primary-gold">Experiências.</span>
          </h2>
        </div>

        {/* Features grid */}
        <div className="flex flex-col gap-y-24 md:gap-y-32">
          {features.map(({ number, title, description, Icon, videoSrc, videoPoster }, i) => {
            const isEven = i % 2 === 1;
            return (
              <div
                key={number}
                className={`grid md:grid-cols-2 gap-10 md:gap-16 items-center ${
                  isEven ? "md:[direction:rtl]" : ""
                }`}
              >
                {/* Placeholder visual */}
                <motion.div
                  initial="hidden"
                  whileInView={isEven ? "visible" : "visible"}
                  variants={isEven ? slideInRight : slideIn}
                  viewport={{ once: true, margin: "-80px" }}
                  className={isEven ? "md:[direction:ltr]" : ""}
                >
                  {videoSrc || videoPoster ? (
                    <VideoThumbnail
                      src={videoSrc}
                      poster={videoPoster}
                      title={title}
                      category="Serviço"
                      className="w-full h-full border border-white/[0.06]"
                      onClick={() => {
                        if (videoSrc) setActiveVideo({ src: videoSrc, title });
                      }}
                    />
                  ) : (
                    <div className="aspect-video bg-surface-dim border border-white/[0.06] flex items-center justify-center relative overflow-hidden group">
                      {/* Gradient */}
                      <div className="absolute inset-0 bg-gradient-to-br from-primary-gold/[0.04] via-transparent to-transparent" />
                      {/* Corner accent */}
                      <div className="absolute top-0 left-0 w-8 h-px bg-primary-gold/40" />
                      <div className="absolute top-0 left-0 w-px h-8 bg-primary-gold/40" />
                      <div className="absolute bottom-0 right-0 w-8 h-px bg-primary-gold/20" />
                      <div className="absolute bottom-0 right-0 w-px h-8 bg-primary-gold/20" />
                      {/* Icon */}
                      <div className="flex flex-col items-center gap-3 opacity-20 group-hover:opacity-30 transition-opacity duration-500">
                        <Icon size={32} strokeWidth={0.75} className="text-text-main" />
                        <span className="text-text-main text-[10px] tracking-[0.3em] font-medium">
                          {title.toUpperCase()}
                        </span>
                      </div>
                    </div>
                  )}
                </motion.div>

                {/* Text */}
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  variants={isEven ? slideIn : slideInRight}
                  viewport={{ once: true, margin: "-80px" }}
                  className={isEven ? "md:[direction:ltr]" : ""}
                >
                  <span className="text-primary-gold/30 text-[4.5rem] md:text-[6rem] font-black leading-none tracking-tighter block mb-2">
                    {number}
                  </span>
                  <h3 className="text-text-main text-xl md:text-2xl font-black tracking-tight mb-4">
                    {title}
                  </h3>
                  <p className="text-text-main/50 text-sm md:text-base leading-relaxed font-medium">
                    {description}
                  </p>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>

      {/* Modal de vídeo em tela cheia */}
      {mounted &&
        activeVideo &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/92 backdrop-blur-md"
            onClick={() => setActiveVideo(null)}
          >
            <div
              className="relative w-full max-w-5xl mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActiveVideo(null)}
                aria-label="Fechar"
                className="absolute -top-11 right-0 text-text-main/50 hover:text-text-main transition-colors duration-200 flex items-center gap-2"
              >
                <span className="text-[10px] tracking-[0.25em] font-bold">
                  FECHAR
                </span>
                <X size={16} strokeWidth={1} />
              </button>

              <video
                src={activeVideo.src}
                className="w-full aspect-video bg-surface-dim shadow-2xl"
                controls
                autoPlay
                playsInline
              />

              <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-4">
                <div>
                  <p className="text-text-main/40 text-[10px] tracking-[0.3em] font-medium mb-1">
                    SERVIÇO
                  </p>
                  <p className="text-text-main text-sm font-bold tracking-tight">
                    {activeVideo.title}
                  </p>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
