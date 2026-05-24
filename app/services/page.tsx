import { Camera, Wind, Film, Scissors, Layers, Signal } from "lucide-react";
import Button from "@/components/Button";
import type { LucideIcon } from "lucide-react";

export const metadata = { title: "Serviços — FRAME7 Audiovisual" };

const services: {
  id: string;
  Icon: LucideIcon;
  title: string;
  subtitle: string;
  desc: string;
  specs: string[];
}[] = [
  {
    id: "SRV·01",
    Icon: Wind,
    title: "CAPTAÇÃO AÉREA",
    subtitle: "FPV & Drones Profissionais",
    desc: "Operação de drones certificados ANAC com câmeras 6K. Voos FPV imersivos e movimentos cinematográficos em altitude. Perspectivas que nenhuma câmera em solo alcança.",
    specs: ["6K / 120fps", "Altitude 120m", "ANAC Cert.", "Sensor 1″ CMOS"],
  },
  {
    id: "SRV·02",
    Icon: Camera,
    title: "CINEMATOGRAFIA",
    subtitle: "Corporativa & Comercial",
    desc: "Produção audiovisual de alto padrão para marcas que exigem excelência. Direção de arte, iluminação profissional e movimento com gimbal de 3 eixos.",
    specs: ["RAW 6K", "Gimbal 3-eixos", "Iluminação LED", "Color Grading"],
  },
  {
    id: "SRV·03",
    Icon: Film,
    title: "EVENTOS",
    subtitle: "Cobertura & Transmissão",
    desc: "Cobertura completa de eventos corporativos, culturais e esportivos. Sistema multi-câmeras, edição express e entrega no mesmo dia.",
    specs: ["Multi-câmera", "Full HD+", "Edição express", "Entrega D+0"],
  },
  {
    id: "SRV·04",
    Icon: Scissors,
    title: "PÓS-PRODUÇÃO",
    subtitle: "Edição & Color Grading",
    desc: "Edição narrativa com ritmo cinematográfico. Grade de cor técnica em pipeline ACES, sound design e motion graphics integrados.",
    specs: ["DaVinci Resolve", "ACES Pipeline", "Sound Design", "Entrega 4K"],
  },
  {
    id: "SRV·05",
    Icon: Layers,
    title: "MOTION DESIGN",
    subtitle: "Animação & VFX",
    desc: "Animações 2D/3D para peças institucionais, apresentações e branded content. Identidade visual em movimento com output web e broadcast.",
    specs: ["After Effects", "Cinema 4D", "60fps output", "Web & Broadcast"],
  },
  {
    id: "SRV·06",
    Icon: Signal,
    title: "LIVE STREAMING",
    subtitle: "Transmissão ao Vivo",
    desc: "Infraestrutura completa para transmissões simultâneas em múltiplas plataformas. Alta disponibilidade, redundância e qualidade garantida.",
    specs: ["Multi-platform", "4K stream", "CDN Global", "Backup redund."],
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-black/75 pt-24 pb-32">
      {/* Subtle dot-grid HUD background */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #f3b61f 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* ── Page header ── */}
        <div className="border-b border-white/[0.06] pb-12 mb-16">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-6 h-px bg-primary-gold/60" />
                <span className="text-primary-gold text-[10px] tracking-[0.45em] font-bold uppercase">
                  FRAME7 · AUDIOVISUAL
                </span>
              </div>
              <h1 className="text-text-main text-5xl md:text-7xl font-black tracking-tight">
                SERVIÇOS
              </h1>
            </div>
            {/* HUD readout */}
            <div className="hidden md:flex flex-col items-end gap-1 text-right">
              <span className="text-[10px] tracking-[0.3em] text-primary-gold/40 font-mono">
                SYS·STATUS
              </span>
              <span className="text-[11px] tracking-[0.2em] text-text-main/20 font-mono">
                06 MÓDULOS ATIVOS
              </span>
              <div className="flex items-center gap-2 mt-1">
                <div className="w-1.5 h-1.5 bg-primary-gold animate-pulse" />
                <span className="text-[9px] tracking-[0.3em] text-primary-gold/50 font-mono">
                  ONLINE
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Services grid ── */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-px bg-white/[0.04]">
          {services.map(({ id, Icon, title, subtitle, desc, specs }) => (
            <div
              key={id}
              className="relative bg-black/80 backdrop-blur-sm p-8 group transition-all duration-300 hover:bg-surface/80"
            >
              {/* Corner brackets */}
              <div className="absolute top-0 left-0 w-5 h-px bg-primary-gold/0 group-hover:bg-primary-gold/60 transition-colors duration-300" />
              <div className="absolute top-0 left-0 w-px h-5 bg-primary-gold/0 group-hover:bg-primary-gold/60 transition-colors duration-300" />
              <div className="absolute bottom-0 right-0 w-5 h-px bg-primary-gold/0 group-hover:bg-primary-gold/30 transition-colors duration-300" />
              <div className="absolute bottom-0 right-0 w-px h-5 bg-primary-gold/0 group-hover:bg-primary-gold/30 transition-colors duration-300" />

              {/* Service ID */}
              <div className="flex items-center justify-between mb-8">
                <span className="text-[9px] tracking-[0.4em] text-primary-gold/40 font-mono font-bold">
                  {id}
                </span>
                <Icon
                  size={18}
                  strokeWidth={1}
                  className="text-text-main/20 group-hover:text-primary-gold/50 transition-colors duration-300"
                />
              </div>

              {/* Title block */}
              <h2 className="text-text-main text-lg font-black tracking-tight mb-1">
                {title}
              </h2>
              <p className="text-primary-gold/60 text-[10px] tracking-[0.3em] font-bold uppercase mb-5">
                {subtitle}
              </p>

              {/* Description */}
              <p className="text-text-main/40 text-[13px] leading-relaxed font-medium mb-8">
                {desc}
              </p>

              {/* Spec tags */}
              <div className="flex flex-wrap gap-1.5">
                {specs.map((s) => (
                  <span
                    key={s}
                    className="text-[9px] tracking-[0.2em] font-bold text-text-main/30 border border-white/[0.06] px-2 py-1 font-mono group-hover:border-primary-gold/20 group-hover:text-primary-gold/40 transition-all duration-300"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* ── Bottom CTA ── */}
        <div className="mt-20 border-t border-white/[0.06] pt-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <p className="text-text-main/30 text-[10px] tracking-[0.35em] font-bold uppercase mb-2">
              Pronto para começar?
            </p>
            <p className="text-text-main text-xl md:text-2xl font-black tracking-tight">
              Solicite um orçamento personalizado.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <Button href="/packages" variant="secondary">
              VER PACOTES
            </Button>
            <Button href="/budget" icon>
              FAZER ORÇAMENTO
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}
