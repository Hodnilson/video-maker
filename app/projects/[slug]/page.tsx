import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return { title: `${slug.replace(/-/g, " ").toUpperCase()} — FRAME7 Audiovisual` };
}

export async function generateStaticParams() {
  return [
    { slug: "campanha-institucional" },
    { slug: "documentario-aereo" },
    { slug: "reel-de-produto" },
    { slug: "manifesto-de-marca" },
    { slug: "cobertura-de-evento" },
    { slug: "video-social-media" },
  ];
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;

  if (!slug) notFound();

  return (
    <main className="min-h-screen bg-surface flex flex-col items-center justify-center gap-8 px-6 text-center">
      <div className="flex items-center gap-3">
        <div className="w-6 h-px bg-primary-gold/60" />
        <span className="text-primary-gold text-[10px] tracking-[0.45em] font-bold uppercase">
          Projeto
        </span>
      </div>
      <h1 className="text-text-main text-4xl md:text-6xl font-black tracking-tight max-w-3xl">
        {slug.replace(/-/g, " ").toUpperCase()}
      </h1>
      <Link
        href="/#work"
        className="inline-flex items-center gap-1.5 text-text-main/40 hover:text-text-main text-[11px] tracking-[0.22em] font-bold transition-colors duration-300"
      >
        TODOS OS TRABALHOS <ArrowUpRight size={13} strokeWidth={2} />
      </Link>
    </main>
  );
}
