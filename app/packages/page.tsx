import { Check, Minus } from "lucide-react";
import Button from "@/components/Button";

export const metadata = { title: "Pacotes — FRAME7 Audiovisual" };

type Tier = {
  id: string;
  name: string;
  price: string;
  priceNote: string;
  badge?: string;
  featured: boolean;
  premium: boolean;
  features: { label: string; included: boolean }[];
  cta: string;
};

const tiers: Tier[] = [
  {
    id: "PKG·01",
    name: "ESSENCIAL",
    price: "R$ 1.800",
    priceNote: "por projeto",
    featured: false,
    premium: false,
    features: [
      { label: "Captação 4K (1 câmera)", included: true },
      { label: "Até 4 horas de gravação", included: true },
      { label: "Edição até 3 minutos", included: true },
      { label: "1 revisão inclusa", included: true },
      { label: "Entrega em 7 dias úteis", included: true },
      { label: "Color grading básico", included: true },
      { label: "Captação aérea / drone", included: false },
      { label: "Motion design", included: false },
      { label: "Sound design", included: false },
      { label: "Gerente de projeto dedicado", included: false },
    ],
    cta: "SOLICITAR ESSENCIAL",
  },
  {
    id: "PKG·02",
    name: "PROFISSIONAL",
    price: "R$ 4.500",
    priceNote: "por projeto",
    badge: "MAIS POPULAR",
    featured: true,
    premium: false,
    features: [
      { label: "Captação 6K (2 câmeras)", included: true },
      { label: "Até 8 horas de gravação", included: true },
      { label: "Edição até 8 minutos", included: true },
      { label: "3 revisões inclusas", included: true },
      { label: "Entrega em 10 dias úteis", included: true },
      { label: "Color grading cinematográfico", included: true },
      { label: "Captação aérea / drone", included: true },
      { label: "Motion design", included: false },
      { label: "Sound design", included: false },
      { label: "Gerente de projeto dedicado", included: false },
    ],
    cta: "SOLICITAR PROFISSIONAL",
  },
  {
    id: "PKG·03",
    name: "CINEMATIC",
    price: "SOB CONSULTA",
    priceNote: "produção completa",
    featured: false,
    premium: true,
    features: [
      { label: "Captação RAW 6K (3+ câmeras)", included: true },
      { label: "Gravação sem limite de horas", included: true },
      { label: "Edição sem limite de duração", included: true },
      { label: "Revisões ilimitadas", included: true },
      { label: "Prazo negociável", included: true },
      { label: "Color grading ACES pipeline", included: true },
      { label: "Captação aérea / drone FPV", included: true },
      { label: "Motion design completo", included: true },
      { label: "Sound design & trilha licenciada", included: true },
      { label: "Gerente de projeto dedicado", included: true },
    ],
    cta: "SOLICITAR CINEMATIC",
  },
];

export default function PackagesPage() {
  return (
    <main className="min-h-screen bg-black/75 pt-24 pb-32">
      {/* Dot-grid HUD background */}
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
          <div className="flex items-center gap-3 mb-5">
            <div className="w-6 h-px bg-primary-gold/60" />
            <span className="text-primary-gold text-[10px] tracking-[0.45em] font-bold uppercase">
              FRAME7 · AUDIOVISUAL
            </span>
          </div>
          <h1 className="text-text-main text-5xl md:text-7xl font-black tracking-tight mb-4">
            PACOTES
          </h1>
          <p className="text-text-main/35 text-sm md:text-base font-medium max-w-xl">
            Escolha o nível de produção ideal para sua marca. Todos os pacotes
            incluem direção criativa e entrega em alta resolução.
          </p>
        </div>

        {/* ── Pricing grid ── */}
        <div className="grid md:grid-cols-3 gap-px bg-white/[0.04] md:gap-6 md:bg-transparent">
          {tiers.map((tier) => (
            <div
              key={tier.id}
              className={`relative flex flex-col bg-black/80 backdrop-blur-sm p-8 transition-all duration-300 ${
                tier.premium
                  ? "border border-primary-gold shadow-[0_0_50px_rgba(243,182,31,0.15)] hover:shadow-[0_0_70px_rgba(243,182,31,0.22)]"
                  : tier.featured
                  ? "border border-[#f3b61f]/30 hover:border-[#f3b61f]/50"
                  : "border border-white/[0.08] hover:border-white/[0.16]"
              }`}
            >
              {/* Premium top accent */}
              {tier.premium && (
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-gold to-transparent" />
              )}

              {/* Badge */}
              {tier.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-primary-gold text-on-primary text-[9px] tracking-[0.3em] font-black px-3 py-1">
                    {tier.badge}
                  </span>
                </div>
              )}

              {/* Card header */}
              <div className="mb-8">
                <span className="text-[9px] tracking-[0.4em] text-primary-gold/40 font-mono font-bold block mb-4">
                  {tier.id}
                </span>
                <h2
                  className={`text-2xl font-black tracking-tight mb-5 ${
                    tier.premium ? "text-primary-gold" : "text-text-main"
                  }`}
                >
                  {tier.name}
                </h2>
                <div className="border-t border-white/[0.06] pt-5">
                  <p
                    className={`text-3xl font-black tracking-tight ${
                      tier.premium ? "text-primary-gold" : "text-text-main"
                    }`}
                  >
                    {tier.price}
                  </p>
                  <p className="text-text-main/30 text-[10px] tracking-[0.25em] font-bold uppercase mt-1">
                    {tier.priceNote}
                  </p>
                </div>
              </div>

              {/* Feature list */}
              <ul className="flex flex-col gap-3 flex-1 mb-10">
                {tier.features.map(({ label, included }) => (
                  <li key={label} className="flex items-center gap-3">
                    {included ? (
                      <Check
                        size={13}
                        strokeWidth={2.5}
                        className={
                          tier.premium
                            ? "text-primary-gold flex-shrink-0"
                            : "text-primary-gold/70 flex-shrink-0"
                        }
                      />
                    ) : (
                      <Minus
                        size={13}
                        strokeWidth={2}
                        className="text-white/15 flex-shrink-0"
                      />
                    )}
                    <span
                      className={`text-[12px] font-medium ${
                        included ? "text-text-main/70" : "text-text-main/20"
                      }`}
                    >
                      {label}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Button
                href="/budget"
                variant={tier.premium || tier.featured ? "primary" : "secondary"}
                icon
                className="w-full justify-center"
              >
                {tier.cta}
              </Button>
            </div>
          ))}
        </div>

        {/* ── Disclaimer ── */}
        <div className="mt-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-t border-white/[0.06] pt-10">
          <p className="text-text-main/20 text-[11px] tracking-[0.15em] font-medium max-w-lg">
            Valores base. Projetos com deslocamento, locações externas ou
            complexidade técnica podem ter ajustes. Solicite um orçamento
            detalhado.
          </p>
          <Button href="/budget" variant="secondary">
            ORÇAMENTO PERSONALIZADO
          </Button>
        </div>
      </div>
    </main>
  );
}
