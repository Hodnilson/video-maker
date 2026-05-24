"use client";

import { motion } from "framer-motion";

const metrics = [
  { value: "200+", label: "Projetos Entregues" },
  { value: "5", label: "Anos de Experiência" },
  { value: "80+", label: "Marcas Atendidas" },
  { value: "4K", label: "Qualidade Máxima" },
];

const clients = [
  "TechCorp Brasil",
  "Grupo Horizonte",
  "Luxe Brand",
  "Summit Connect",
  "Serra Gaúcha Turismo",
  "Studio Forma",
];

export default function MetricsSection() {
  return (
    <section className="bg-surface py-24 md:py-36 relative overflow-hidden">
      {/* Subtle top gradient from previous section */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section label */}
        <div className="flex items-center gap-3 mb-14">
          <div className="w-6 h-px bg-primary-gold/60" />
          <span className="text-primary-gold text-[10px] tracking-[0.45em] font-bold uppercase">
            Números
          </span>
        </div>

        {/* Metrics grid — glassmorphism cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-20 md:mb-28">
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.7,
                delay: i * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative group"
            >
              {/* Glass card */}
              <div className="bg-white/[0.03] backdrop-blur-glass border border-white/[0.07] hover:border-primary-gold/25 transition-colors duration-500 p-8 md:p-10 h-full">
                {/* Corner accent — visible on hover */}
                <div className="absolute top-0 left-0 w-0 h-px bg-primary-gold group-hover:w-8 transition-all duration-500" />
                <div className="absolute top-0 left-0 w-px h-0 bg-primary-gold group-hover:h-8 transition-all duration-500" />

                <p className="text-primary-gold text-[2.5rem] md:text-[3.5rem] font-black tracking-tight leading-none mb-3">
                  {m.value}
                </p>
                <p className="text-text-main/40 text-[10px] font-bold tracking-[0.2em] uppercase">
                  {m.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Clients strip */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-6 h-px bg-white/10" />
            <span className="text-text-main/25 text-[10px] tracking-[0.45em] font-bold uppercase">
              Clientes
            </span>
            <div className="flex-1 h-px bg-white/[0.04]" />
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="flex flex-wrap gap-x-10 gap-y-5"
          >
            {clients.map((c, i) => (
              <motion.span
                key={c}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="text-text-main/18 text-[12px] md:text-[13px] font-black tracking-[0.1em] hover:text-text-main/45 transition-colors duration-400 cursor-default"
              >
                {c.toUpperCase()}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom separator */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
    </section>
  );
}
