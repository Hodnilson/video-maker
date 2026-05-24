"use client";

import { Play, Menu, X, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";

const navLinks = [
  { label: "HOME", href: "/" },
  { label: "WORK", href: "/#work" },
  { label: "SERVICES", href: "/#services" },
  { label: "ABOUT", href: "/#about" },
  { label: "CONTACT", href: "/#contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[rgba(255,255,255,0.03)] backdrop-blur-xl border-b border-white/[0.06]"
          : "bg-transparent"
      }`}
    >
      {/* Gold accent line — always visible */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-primary-gold/60 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="relative flex items-center justify-center w-6 h-6">
            <span className="absolute inset-0 border border-primary-gold/30 group-hover:border-primary-gold/80 transition-colors duration-500" />
            <Play
              size={10}
              className="text-primary-gold fill-primary-gold translate-x-[1px]"
              strokeWidth={0}
            />
          </span>
          <span className="text-text-main font-black tracking-[0.28em] text-[13px]">
            FRAME<span className="text-primary-gold">7</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              className="relative text-text-main/40 hover:text-text-main/90 text-[10px] tracking-[0.22em] font-bold transition-colors duration-300 group py-1"
            >
              {label}
              <span className="absolute bottom-0 left-0 h-[1px] w-0 bg-primary-gold transition-all duration-400 ease-out group-hover:w-full" />
            </Link>
          ))}
        </nav>

        {/* Right */}
        <div className="flex items-center gap-4">
          <Link
            href="/#contact"
            className="hidden md:flex items-center gap-1 relative overflow-hidden bg-primary-gold text-on-primary text-[10px] font-black tracking-[0.22em] px-5 py-2.5 group transition-all duration-300 hover:bg-primary-gold/85"
          >
            <span className="relative z-10 flex items-center gap-1">
              BUDGET
              <ArrowUpRight
                size={12}
                strokeWidth={2.5}
                className="transition-transform duration-300 group-hover:translate-x-[2px] group-hover:translate-y-[-2px]"
              />
            </span>
          </Link>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-text-main/70 hover:text-text-main p-1 transition-colors duration-300"
            aria-label="Toggle menu"
          >
            {open ? (
              <X size={18} strokeWidth={1.5} />
            ) : (
              <Menu size={18} strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-400 ease-in-out ${
          open ? "max-h-[420px] border-t border-white/[0.06]" : "max-h-0"
        } bg-[#0a0a0a]`}
      >
        <nav className="flex flex-col px-6 py-5 gap-0">
          {navLinks.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              onClick={() => setOpen(false)}
              className="text-text-main/40 hover:text-primary-gold text-[10px] tracking-[0.22em] font-bold transition-colors duration-300 py-4 border-b border-white/[0.05] last:border-0"
            >
              {label}
            </Link>
          ))}
          <Link
            href="/#contact"
            onClick={() => setOpen(false)}
            className="flex items-center gap-1 bg-primary-gold text-on-primary text-[10px] font-black tracking-[0.22em] px-5 py-3 w-fit mt-5"
          >
            BUDGET <ArrowUpRight size={12} strokeWidth={2.5} />
          </Link>
        </nav>
      </div>
    </header>
  );
}
