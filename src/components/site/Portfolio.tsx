// @ts-nocheck
import { motion } from 'framer-motion'
import { ArrowLeftRight, ImageIcon } from 'lucide-react'
import { Chart } from './Charts'
import {
  PORTFOLIO_BEFORE_AFTER,
  PORTFOLIO_RESULTS,
  PORTFOLIO_CREATIVES,
} from '@/lib/site/constants'

function Placeholder({ label, icon: Icon = ImageIcon, className = '' }) {
  return (
    <div
      className={`relative w-full h-full rounded-xl border border-dashed border-white/[0.10] bg-white/[0.02] overflow-hidden flex flex-col items-center justify-center gap-2 ${className}`}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />
      <Icon size={18} className="relative text-white/25" />
      <span className="relative font-mono-tech text-[10px] uppercase tracking-[0.18em] text-white/35">
        {label}
      </span>
    </div>
  )
}

function Frame({ src, alt, label, icon, ratio = 'aspect-[4/5]' }) {
  return (
    <div className={`${ratio} w-full`}>
      {src ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="w-full h-full object-cover rounded-xl border border-white/[0.06]"
        />
      ) : (
        <Placeholder label={label} icon={icon} />
      )}
    </div>
  )
}

function GroupHeader({ eyebrow, title, description }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="mb-8"
    >
      <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#60A5FA]">
        {eyebrow}
      </span>
      <h3 className="font-display text-2xl sm:text-3xl text-white mt-2 tracking-[-0.03em]">
        {title}
      </h3>
      {description && <p className="text-white/50 text-sm mt-2 max-w-xl">{description}</p>}
    </motion.div>
  )
}

export default function Portfolio() {
  return (
    <section
      id="portfolio"
      className="relative py-28 sm:py-36 overflow-hidden"
      aria-labelledby="portfolio-title"
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] rounded-full bg-[#3B82F6] opacity-[0.05] blur-[140px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/[0.08] bg-white/[0.02] mb-5">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#60A5FA]">
                Portfólio
              </span>
            </div>
            <h2
              id="portfolio-title"
              className="font-display text-4xl sm:text-5xl lg:text-6xl gradient-text tracking-[-0.04em] leading-[1.05]"
            >
              Trabalho entregue{' '}
              <span className="font-italic-serif text-[#60A5FA]">na prática</span>.
            </h2>
          </div>
          <p className="text-white/55 text-sm max-w-sm">
            Transformações visuais, desempenho e criativos produzidos para marcas em operação
            contínua.
          </p>
        </motion.div>

        {/* Antes e Depois */}
        <div className="mb-20">
          <GroupHeader
            eyebrow="01 — Antes e Depois"
            title="A transformação visual"
            description="Comparativo direto entre o ponto de partida e o resultado após a nossa operação."
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {PORTFOLIO_BEFORE_AFTER.map((item, i) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 hover:border-white/[0.14] transition-all"
              >
                <div className="rounded-xl overflow-hidden border border-white/[0.06] bg-black/40">
                  <img
                    src={item.image}
                    alt={`Antes e depois — ${item.client}`}
                    loading="lazy"
                    className="w-full h-auto object-contain"
                  />
                </div>
                <div className="flex items-start gap-2 mt-4 pt-4 border-t border-white/[0.05]">
                  <ArrowLeftRight size={14} className="text-[#60A5FA] mt-0.5 shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-white/40">
                      {item.client}
                    </span>
                    <h4 className="text-white font-semibold text-sm mt-1">{item.title}</h4>
                    <p className="text-white/50 text-xs leading-relaxed mt-1">{item.description}</p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Resultados */}
        <div className="mb-20">
          <GroupHeader
            eyebrow="02 — Resultados"
            title="Desempenho documentado"
            description="Evolução de engajamento e alcance das contas em operação contínua."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5">
            {PORTFOLIO_RESULTS.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 hover:border-white/[0.14] transition-all"
              >
                <Chart
                  type={item.type}
                  data={item.data}
                  labels={item.labels}
                  suffix={item.suffix}
                  id={`pf-${item.id}`}
                />
                <h4 className="text-white font-semibold text-sm mt-4">{item.title}</h4>
                <p className="text-white/50 text-xs mt-1 font-mono-tech">{item.caption}</p>
                <p className="text-[#60A5FA] text-xs mt-2">{item.footnote}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Criativos */}
        <div>
          <GroupHeader
            eyebrow="03 — Criativos"
            title="Galeria de peças"
            description="Frames de produções audiovisuais entregues para marcas da região."
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {PORTFOLIO_CREATIVES.map((item, i) => (
              <motion.a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="group block rounded-xl overflow-hidden hover:-translate-y-1 transition-transform"
              >
                <Frame src={item.image} alt={item.title} label="criativo" ratio="aspect-[4/5]" />
                <p className="text-white/50 text-xs mt-2 truncate">{item.title}</p>
              </motion.a>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
