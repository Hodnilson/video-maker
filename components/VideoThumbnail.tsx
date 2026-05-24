"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface VideoThumbnailProps {
  src?: string;
  poster?: string;
  title?: string;
  category?: string;
  onClick?: () => void;
  className?: string;
}

export default function VideoThumbnail({
  src,
  poster,
  title,
  category,
  onClick,
  className = "",
}: VideoThumbnailProps) {
  return (
    <motion.div
      className={`relative overflow-hidden cursor-pointer group aspect-video bg-surface ${className}`}
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {/* Media */}
      {src ? (
        <video
          src={src}
          poster={poster}
          className="absolute inset-0 w-full h-full object-cover"
          muted
          playsInline
          loop
          preload="none"
          onMouseEnter={(e) => e.currentTarget.play()}
          onMouseLeave={(e) => {
            e.currentTarget.pause();
            e.currentTarget.currentTime = 0;
          }}
        />
      ) : poster ? (
        <Image
          src={poster}
          alt={title ?? ""}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      ) : (
        /* Placeholder when no media */
        <div className="absolute inset-0 bg-gradient-to-br from-surface to-[#0a0a0a]">
          <div className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(255,255,255,1) 2px,rgba(255,255,255,1) 3px)",
              backgroundSize: "100% 4px",
            }}
          />
        </div>
      )}

      {/* Dark overlay — lifts on hover */}
      <motion.div
        className="absolute inset-0 bg-black/50"
        animate={{ opacity: 1 }}
        whileHover={{ opacity: 0.3 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      />

      {/* Play icon */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          className="relative flex items-center justify-center w-12 h-12"
          whileHover={{ scale: 1.15 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          {/* Circle */}
          <svg
            viewBox="0 0 48 48"
            fill="none"
            className="absolute inset-0 w-full h-full"
          >
            <circle
              cx="24"
              cy="24"
              r="23"
              stroke="rgba(255,255,255,0.7)"
              strokeWidth="1"
            />
          </svg>
          {/* Triangle */}
          <svg
            viewBox="0 0 12 14"
            fill="none"
            className="w-3 h-3 translate-x-[1px]"
          >
            <path d="M1 1L11 7L1 13V1Z" fill="white" stroke="none" />
          </svg>
        </motion.div>
      </div>

      {/* Meta */}
      {(title || category) && (
        <motion.div
          className="absolute bottom-0 left-0 right-0 p-4"
          initial={{ opacity: 0, y: 6 }}
          whileHover={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          {category && (
            <p className="text-primary-gold text-[9px] font-bold tracking-[0.25em] mb-1">
              {category.toUpperCase()}
            </p>
          )}
          {title && (
            <p className="text-text-main text-[13px] font-black tracking-[-0.01em] leading-tight">
              {title}
            </p>
          )}
        </motion.div>
      )}
    </motion.div>
  );
}
