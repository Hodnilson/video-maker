import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function CtaSection() {
  return (
    <section id="contact" className="bg-surface-dim py-32 md:py-44">
      <div className="max-w-4xl mx-auto px-6 text-center">
        {/* Decorative vertical line */}
        <div className="w-px h-16 bg-gradient-to-b from-transparent to-primary-gold/50 mx-auto mb-14" />

        <p className="text-text-main text-[clamp(1.375rem,3vw,2.5rem)] font-bold leading-[1.22] tracking-tight mb-14">
          Sua marca merece ser vista como uma{" "}
          <span className="text-primary-gold">grande marca</span>. Vamos criar
          juntos o próximo grande filme da sua história?
        </p>

        <Link
          href="https://wa.me/55"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-primary-gold text-on-primary text-[11px] font-black tracking-[0.28em] px-10 py-4 hover:opacity-90 transition-opacity duration-300"
        >
          FALAR NO WHATSAPP
          <ArrowUpRight size={14} strokeWidth={2} />
        </Link>
      </div>
    </section>
  );
}
