"use client";

import { useState, type FormEvent } from "react";
import { Check } from "lucide-react";
import Input from "@/components/Input";
import Button from "@/components/Button";

const PROJECT_TYPES = [
  "Vídeo Institucional",
  "Campanha Comercial",
  "Evento Corporativo",
  "Captação Aérea / Drone",
  "Documentário / Série",
  "Live Streaming",
  "Motion Design / VFX",
  "Outro",
];

const BUDGET_RANGES = [
  "Até R$ 2.000",
  "R$ 2.000 – R$ 5.000",
  "R$ 5.000 – R$ 15.000",
  "R$ 15.000 – R$ 50.000",
  "Acima de R$ 50.000",
  "A definir",
];

interface FormData {
  name: string;
  company: string;
  email: string;
  phone: string;
  projectType: string;
  deadline: string;
  location: string;
  description: string;
  references: string;
  budgetRange: string;
}

const INITIAL: FormData = {
  name: "",
  company: "",
  email: "",
  phone: "",
  projectType: "",
  deadline: "",
  location: "",
  description: "",
  references: "",
  budgetRange: "",
};

export default function BudgetPage() {
  const [form, setForm] = useState<FormData>(INITIAL);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  function set(field: keyof FormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <main className="min-h-screen bg-black/75 flex items-center justify-center px-6 pt-24">
        <div className="relative max-w-lg w-full text-center">
          <div className="border border-primary-gold p-12 shadow-[0_0_60px_rgba(243,182,31,0.15)]">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-gold to-transparent" />
            <div className="w-12 h-12 border border-primary-gold/60 flex items-center justify-center mx-auto mb-6">
              <Check size={20} strokeWidth={2} className="text-primary-gold" />
            </div>
            <span className="text-[10px] tracking-[0.4em] text-primary-gold/50 font-bold uppercase block mb-3">
              TRANSMISSÃO CONCLUÍDA
            </span>
            <h2 className="text-text-main text-2xl font-black tracking-tight mb-4">
              Orçamento Recebido.
            </h2>
            <p className="text-text-main/40 text-sm leading-relaxed font-medium mb-8">
              Analisaremos seu briefing e retornaremos em até 24 horas com uma
              proposta personalizada.
            </p>
            <Button href="/" variant="secondary">
              VOLTAR AO INÍCIO
            </Button>
          </div>
        </div>
      </main>
    );
  }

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

      <div className="relative max-w-5xl mx-auto px-6">
        {/* ── Page header ── */}
        <div className="border-b border-white/[0.06] pb-12 mb-16">
          <div className="grid md:grid-cols-2 gap-8 items-end">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-6 h-px bg-primary-gold/60" />
                <span className="text-primary-gold text-[10px] tracking-[0.45em] font-bold uppercase">
                  FRAME7 · AUDIOVISUAL
                </span>
              </div>
              <h1 className="text-text-main text-5xl md:text-7xl font-black tracking-tight">
                ORÇAMENTO
              </h1>
            </div>
            <div className="flex flex-col gap-2 md:items-end">
              <span className="text-[9px] tracking-[0.35em] text-primary-gold/30 font-mono uppercase">
                PROTOCOLO DE BRIEFING
              </span>
              <p className="text-text-main/30 text-[12px] font-medium leading-relaxed md:text-right">
                Preencha os campos abaixo. Retorno em até 24h com proposta
                detalhada.
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="flex flex-col gap-16">

            {/* ── GROUP 01: Identificação ── */}
            <fieldset>
              <div className="flex items-center gap-4 mb-8">
                <span className="text-primary-gold/40 text-[2.5rem] font-black leading-none font-mono">
                  01
                </span>
                <div>
                  <legend className="text-text-main text-lg font-black tracking-tight">
                    IDENTIFICAÇÃO
                  </legend>
                  <p className="text-text-main/25 text-[10px] tracking-[0.25em] font-bold uppercase">
                    Dados do solicitante
                  </p>
                </div>
              </div>
              <div className="border border-white/[0.06] p-6 md:p-8 grid md:grid-cols-2 gap-5">
                <Input
                  label="Nome completo"
                  placeholder="Seu nome"
                  value={form.name}
                  onChange={(e) => set("name", e.target.value)}
                  required
                />
                <Input
                  label="Empresa / Marca"
                  placeholder="Nome da empresa"
                  value={form.company}
                  onChange={(e) => set("company", e.target.value)}
                />
                <Input
                  label="E-mail profissional"
                  type="email"
                  placeholder="contato@empresa.com"
                  value={form.email}
                  onChange={(e) => set("email", e.target.value)}
                  required
                />
                <Input
                  label="WhatsApp / Telefone"
                  type="tel"
                  placeholder="(11) 9 0000-0000"
                  value={form.phone}
                  onChange={(e) => set("phone", e.target.value)}
                  required
                />
              </div>
            </fieldset>

            {/* ── GROUP 02: Projeto ── */}
            <fieldset>
              <div className="flex items-center gap-4 mb-8">
                <span className="text-primary-gold/40 text-[2.5rem] font-black leading-none font-mono">
                  02
                </span>
                <div>
                  <legend className="text-text-main text-lg font-black tracking-tight">
                    PROJETO
                  </legend>
                  <p className="text-text-main/25 text-[10px] tracking-[0.25em] font-bold uppercase">
                    Parâmetros da produção
                  </p>
                </div>
              </div>
              <div className="border border-white/[0.06] p-6 md:p-8">
                {/* Project type selector */}
                <div className="mb-5">
                  <label className="text-[10px] font-bold tracking-[0.18em] text-text-main/50 uppercase block mb-3">
                    Tipo de projeto
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {PROJECT_TYPES.map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => set("projectType", type)}
                        className={`text-[10px] tracking-[0.12em] font-bold px-3 py-2.5 border transition-all duration-200 text-left ${
                          form.projectType === type
                            ? "border-primary-gold bg-primary-gold/10 text-primary-gold"
                            : "border-white/[0.08] text-text-main/40 hover:border-white/20 hover:text-text-main/60"
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-5 mt-5">
                  <Input
                    label="Prazo desejado"
                    type="date"
                    value={form.deadline}
                    onChange={(e) => set("deadline", e.target.value)}
                  />
                  <Input
                    label="Localização / Cidade"
                    placeholder="São Paulo, SP"
                    value={form.location}
                    onChange={(e) => set("location", e.target.value)}
                  />
                </div>
              </div>
            </fieldset>

            {/* ── GROUP 03: Detalhes ── */}
            <fieldset>
              <div className="flex items-center gap-4 mb-8">
                <span className="text-primary-gold/40 text-[2.5rem] font-black leading-none font-mono">
                  03
                </span>
                <div>
                  <legend className="text-text-main text-lg font-black tracking-tight">
                    DETALHES
                  </legend>
                  <p className="text-text-main/25 text-[10px] tracking-[0.25em] font-bold uppercase">
                    Briefing & contexto criativo
                  </p>
                </div>
              </div>
              <div className="border border-white/[0.06] p-6 md:p-8 flex flex-col gap-5">
                <Input
                  label="Descrição do projeto"
                  placeholder="Descreva o objetivo, público-alvo e mensagem principal do vídeo..."
                  multiline
                  rows={5}
                  value={form.description}
                  onChange={(e) => set("description", e.target.value)}
                  required
                />
                <Input
                  label="Referências visuais (URLs, nomes)"
                  placeholder="Links de vídeos de referência, concorrentes, estilo desejado..."
                  multiline
                  rows={3}
                  value={form.references}
                  onChange={(e) => set("references", e.target.value)}
                />

                {/* Budget range selector */}
                <div>
                  <label className="text-[10px] font-bold tracking-[0.18em] text-text-main/50 uppercase block mb-3">
                    Faixa de investimento
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {BUDGET_RANGES.map((range) => (
                      <button
                        key={range}
                        type="button"
                        onClick={() => set("budgetRange", range)}
                        className={`text-[10px] tracking-[0.12em] font-bold px-3 py-2.5 border transition-all duration-200 text-left ${
                          form.budgetRange === range
                            ? "border-primary-gold bg-primary-gold/10 text-primary-gold"
                            : "border-white/[0.08] text-text-main/40 hover:border-white/20 hover:text-text-main/60"
                        }`}
                      >
                        {range}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </fieldset>

            {/* ── Submit ── */}
            <div className="border-t border-white/[0.06] pt-10">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div>
                  <p className="text-text-main/20 text-[10px] tracking-[0.2em] font-bold uppercase mb-1">
                    Transmissão segura
                  </p>
                  <p className="text-text-main/25 text-[12px] font-medium">
                    Seus dados são usados exclusivamente para elaborar sua proposta.
                  </p>
                </div>
                <Button
                  type="submit"
                  disabled={loading || !form.name || !form.email || !form.description}
                  className="min-w-[240px] justify-center"
                  icon
                >
                  {loading ? "ENVIANDO..." : "ENVIAR BRIEFING"}
                </Button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </main>
  );
}
