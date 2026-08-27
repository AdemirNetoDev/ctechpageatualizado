// @ts-nocheck
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Play, ExternalLink } from 'lucide-react'
import { VIDEO_CASES } from '@/lib/site/constants'

function VideoCard({ item, index }) {
  const [playing, setPlaying] = useState(false)
  const thumb = `https://i.ytimg.com/vi/${item.videoId}/hqdefault.jpg`
  const watchUrl = `https://www.youtube.com/shorts/${item.videoId}`

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col rounded-2xl border border-white/[0.06] bg-white/[0.02] p-3 sm:p-4 hover:border-white/[0.14] transition-colors"
    >
      <div className="relative w-full aspect-[9/16] rounded-xl overflow-hidden border border-white/[0.06] bg-black">
        {playing ? (
          <iframe
            src={`https://www.youtube.com/embed/${item.videoId}?autoplay=1&rel=0&playsinline=1`}
            title={`${item.title} — ${item.client}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            loading="lazy"
            className="absolute inset-0 w-full h-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Assistir: ${item.title} — ${item.client}`}
            className="absolute inset-0 w-full h-full"
          >
            <img
              src={thumb}
              alt={`Capa do vídeo ${item.title} para ${item.client}`}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/35" aria-hidden="true" />

            <span
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-[#3B82F6]/90 backdrop-blur flex items-center justify-center shadow-[0_0_40px_rgba(59,130,246,0.45)] transition-transform duration-300 group-hover:scale-110"
              aria-hidden="true"
            >
              <Play size={20} className="text-white fill-white ml-0.5" />
            </span>
            <span className="absolute top-3 left-3 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-white/80 bg-black/50 border border-white/10 rounded-full px-2.5 py-1">
              {item.segment}
            </span>
          </button>
        )}
      </div>

      <div className="pt-4 flex flex-col flex-1">
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#60A5FA]">
          {item.highlight}
        </span>
        <h3 className="text-white font-semibold text-base mt-2 tracking-[-0.01em]">
          {item.title}
        </h3>
        <p className="text-white/50 text-xs mt-0.5">{item.client}</p>
        <p className="text-white/55 text-sm leading-relaxed mt-3 flex-1">{item.summary}</p>
        <a
          href={watchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 mt-4 text-xs font-medium text-white/70 hover:text-[#60A5FA] transition-colors"
        >
          Assistir no YouTube
          <ExternalLink size={12} aria-hidden="true" />
        </a>
      </div>
    </motion.article>
  )
}

export default function Testimonials() {
  return (
    <section
      id="depoimentos"
      className="relative py-28 sm:py-36 overflow-hidden bg-[#0A0A0F]"
      aria-labelledby="testimonials-title"
    >
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[rgba(59,130,246,0.18)] to-transparent" aria-hidden="true" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[rgba(59,130,246,0.18)] to-transparent" aria-hidden="true" />
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/3 left-1/4 w-[500px] h-[400px] rounded-full bg-[#3B82F6] opacity-[0.06] blur-[140px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/[0.08] bg-white/[0.02] mb-5">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#60A5FA]">
                Cases em vídeo
              </span>
            </div>
            <h2
              id="testimonials-title"
              className="font-display text-4xl sm:text-5xl lg:text-6xl gradient-text tracking-[-0.04em] leading-[1.05]"
            >
              Marcas reais,{' '}
              <span className="font-italic-serif text-[#60A5FA]">entregas reais</span>.
            </h2>
          </div>
          <p className="text-white/55 text-sm max-w-sm">
            Produções feitas para empresas da região — dá play e veja o padrão de entrega que a
            Condé Tech coloca no ar todos os meses.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          {VIDEO_CASES.map((item, i) => (
            <VideoCard key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
