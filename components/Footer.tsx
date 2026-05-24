import { Instagram, Linkedin, Video, MessageCircle, Play } from "lucide-react";
import Link from "next/link";

const socials = [
  { label: "INSTAGRAM", href: "#", Icon: Instagram },
  { label: "VIMEO", href: "#", Icon: Video },
  { label: "LINKEDIN", href: "#", Icon: Linkedin },
  { label: "WHATSAPP", href: "#", Icon: MessageCircle },
];

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] relative overflow-hidden">
      {/* Gold top line */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-primary-gold/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Copyright */}
          <div className="flex items-center gap-3">
            <span className="flex items-center justify-center w-5 h-5 border border-primary-gold/20">
              <Play size={8} className="text-primary-gold/40 fill-primary-gold/40 translate-x-[0.5px]" strokeWidth={0} />
            </span>
            <p className="text-text-main/30 text-[10px] tracking-[0.18em] font-semibold">
              © 2024 FRAME 7 AUDIOVISUAL. ALL RIGHTS RESERVED.
            </p>
          </div>

          {/* Socials */}
          <div className="flex items-center gap-5">
            {socials.map(({ label, href, Icon }) => (
              <Link
                key={label}
                href={href}
                className="flex items-center gap-1.5 text-text-main/30 hover:text-primary-gold text-[10px] tracking-[0.16em] font-semibold transition-colors duration-300 group"
              >
                <Icon
                  size={12}
                  strokeWidth={1.5}
                  className="transition-colors duration-300"
                />
                <span className="hidden sm:inline">{label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
