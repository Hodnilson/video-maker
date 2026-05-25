import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";

const projects = [
  {
    title: "Campanha Institucional",
    client: "TechCorp Brasil",
    category: "INSTITUCIONAL",
    videoSrc: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/videos/campanha-institucional.mp4`,
  },
  {
    title: "Documentário Aéreo",
    client: "Serra Gaúcha Turismo",
    category: "DOCUMENTÁRIO",
    videoSrc: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/videos/documentario-aereo.mp4`,
  },
  {
    title: "Reel de Produto",
    client: "Luxe Brand",
    category: "PRODUTO",
    videoSrc: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/videos/reel-produto.mp4`,
  },
  {
    title: "Manifesto de Marca",
    client: "Grupo Horizonte",
    category: "BRANDING",
    videoSrc: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/videos/manifesto-marca.mp4`,
  },
  {
    title: "Cobertura de Evento",
    client: "Summit Connect 2024",
    category: "EVENTO",
    videoSrc: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/videos/cobertura-evento.mp4`,
  },
  {
    title: "Vídeo Social Media",
    client: "Studio Forma",
    category: "SOCIAL",
    videoSrc: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/videos/social-media.mp4`,
  },
];

export default function PortfolioSection() {
  return (
    <section id="work" className="bg-surface py-24 md:py-36">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-6 h-px bg-primary-gold/60" />
              <span className="text-primary-gold text-[10px] tracking-[0.45em] font-bold uppercase">
                Portfólio
              </span>
            </div>
            <h2 className="text-text-main text-3xl md:text-5xl font-black tracking-tight">
              Nossos{" "}
              <span className="text-primary-gold">Trabalhos</span>.
            </h2>
          </div>

          <Link
            href="/#"
            className="hidden md:flex items-center gap-1.5 text-text-main/50 hover:text-text-main text-[11px] tracking-[0.2em] font-bold transition-colors duration-300 group pb-1 border-b border-text-main/10 hover:border-text-main/30"
          >
            VER TODOS OS TRABALHOS
            <ArrowUpRight
              size={13}
              strokeWidth={2}
              className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300"
            />
          </Link>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>

        {/* Mobile CTA */}
        <div className="flex justify-center mt-12 md:hidden">
          <Link
            href="/#"
            className="flex items-center gap-1.5 bg-primary-gold text-on-primary text-[11px] font-black tracking-[0.22em] px-7 py-3.5 hover:opacity-90 transition-opacity duration-300"
          >
            VER TODOS OS TRABALHOS
            <ArrowUpRight size={14} strokeWidth={2} />
          </Link>
        </div>
      </div>
    </section>
  );
}
