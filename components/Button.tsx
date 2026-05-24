"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary";

interface ButtonProps {
  children: ReactNode;
  variant?: Variant;
  href?: string;
  onClick?: () => void;
  icon?: boolean;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

const base =
  "inline-flex items-center gap-2 text-[11px] font-black tracking-[0.22em] px-6 py-3 transition-all duration-300 ease-out cursor-pointer select-none disabled:opacity-40 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  primary:
    "bg-primary-gold text-on-primary hover:bg-primary-gold/85",
  secondary:
    "bg-transparent text-text-main border border-primary-gold hover:bg-primary-gold/10 hover:text-primary-gold",
};

export default function Button({
  children,
  variant = "primary",
  href,
  onClick,
  icon = false,
  className = "",
  type = "button",
  disabled = false,
}: ButtonProps) {
  const cls = `${base} ${variants[variant]} ${className}`;

  const inner = (
    <>
      <span>{children}</span>
      {icon && (
        <ArrowUpRight
          size={13}
          strokeWidth={2.5}
          className="transition-transform duration-300 ease-out group-hover:translate-x-[2px] group-hover:translate-y-[-2px]"
        />
      )}
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        className={`group ${cls}`}
        whileTap={{ scale: 0.97 }}
        transition={{ duration: 0.15, ease: "easeOut" }}
      >
        {inner}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`group ${cls}`}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.15, ease: "easeOut" }}
    >
      {inner}
    </motion.button>
  );
}
