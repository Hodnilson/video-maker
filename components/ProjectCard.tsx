"use client";

import { motion } from "framer-motion";
import { Play, X } from "lucide-react";
import { useRef, useState, useEffect } from "react";
import { createPortal } from "react-dom";

interface ProjectCardProps {
  title: string;
  client: string;
  category: string;
  videoSrc?: string; // e.g. `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/videos/project.mp4`
}

export default function ProjectCard({
  title,
  client,
  category,
  videoSrc,
}: ProjectCardProps) {
  const previewRef = useRef<HTMLVideoElement>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [modalOpen]);

  const handleMouseEnter = () => {
    if (videoSrc) previewRef.current?.play().catch(() => {});
  };

  const handleMouseLeave = () => {
    if (videoSrc && previewRef.current) {
      previewRef.current.pause();
      previewRef.current.currentTime = 0;
    }
  };

  return (
    <>
      <motion.article
        whileHover={{ y: -4 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="bg-white/5 backdrop-blur-sm border border-white/[0.07] hover:border-primary-gold/25 transition-colors duration-500 group cursor-pointer"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={() => videoSrc && setModalOpen(true)}
      >
        {/* Thumbnail */}
        <div className="aspect-video bg-surface-dim relative overflow-hidden">
          {/* Native video hover preview */}
          {videoSrc && (
            <video
              ref={previewRef}
              src={videoSrc}
              className="absolute inset-0 w-full h-full object-cover"
              muted
              playsInline
              loop
              preload="metadata"
            />
          )}

          {/* Tonal overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] via-transparent to-primary-gold/[0.04]" />

          {/* Corner accents */}
          <div className="absolute top-0 left-0 w-6 h-px bg-primary-gold/30 group-hover:w-12 transition-all duration-500" />
          <div className="absolute top-0 left-0 w-px h-6 bg-primary-gold/30 group-hover:h-12 transition-all duration-500" />

          {/* Play button */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              whileHover={{ scale: 1.08 }}
              transition={{ duration: 0.25 }}
              className="w-14 h-14 bg-primary-gold/90 group-hover:bg-primary-gold flex items-center justify-center transition-colors duration-300"
            >
              <Play
                size={16}
                className="text-on-primary fill-on-primary ml-0.5"
                strokeWidth={0}
              />
            </motion.div>
          </div>

          {/* Category badge */}
          <div className="absolute top-3 right-3">
            <span className="text-text-main/50 text-[9px] tracking-[0.3em] font-bold bg-black/40 backdrop-blur-sm px-2 py-1">
              {category}
            </span>
          </div>
        </div>

        {/* Info */}
        <div className="p-5 border-t border-white/[0.05]">
          <p className="text-text-main/40 text-[10px] tracking-[0.3em] font-medium mb-1.5">
            {client}
          </p>
          <h3 className="text-text-main text-sm font-bold tracking-tight">
            {title}
          </h3>
        </div>
      </motion.article>

      {/* Full-video modal — rendered via portal to escape stacking contexts */}
      {mounted &&
        modalOpen &&
        videoSrc &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/92 backdrop-blur-md"
            onClick={() => setModalOpen(false)}
          >
            <div
              className="relative w-full max-w-5xl mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setModalOpen(false)}
                aria-label="Fechar"
                className="absolute -top-11 right-0 text-text-main/50 hover:text-text-main transition-colors duration-200 flex items-center gap-2"
              >
                <span className="text-[10px] tracking-[0.25em] font-bold">
                  FECHAR
                </span>
                <X size={16} strokeWidth={1} />
              </button>

              <video
                src={videoSrc}
                className="w-full aspect-video bg-surface-dim"
                controls
                autoPlay
                playsInline
              />

              <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-4">
                <div>
                  <p className="text-text-main/40 text-[10px] tracking-[0.3em] font-medium mb-1">
                    {client}
                  </p>
                  <p className="text-text-main text-sm font-bold tracking-tight">
                    {title}
                  </p>
                </div>
                <span className="text-text-main/25 text-[9px] tracking-[0.3em] font-bold">
                  {category}
                </span>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
