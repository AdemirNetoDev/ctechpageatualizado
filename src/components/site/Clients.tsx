// @ts-nocheck
import { motion } from 'framer-motion'
import { CLIENTS } from '@/lib/site/constants'

function LogoItem({ client }) {
  return (
    <li className="shrink-0 px-2.5 sm:px-3">
      <div className="h-24 w-40 sm:w-48 rounded-2xl border border-white/[0.06] bg-white/[0.02] flex items-center justify-center p-5 transition-colors hover:bg-white/[0.04] hover:border-white/[0.12]">
        {client.src ? (
          <img
            src={client.src}
            alt={client.name}
            loading="lazy"
            decoding="async"
            className="max-h-11 sm:max-h-12 max-w-full w-auto object-contain opacity-70 hover:opacity-100 transition-opacity"
          />
        ) : (
          <span className="font-display text-sm text-white/60 text-center leading-tight tracking-tight">
            {client.name}
          </span>
        )}
      </div>
    </li>
  )
}

export default function Clients() {
  const loop = [...CLIENTS, ...CLIENTS]

  return (
    <section
      id="clientes"
      className="relative py-24 sm:py-28 overflow-hidden"
      aria-labelledby="clients-title"
    >
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[rgba(59,130,246,0.2)] to-transparent" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-[#3B82F6] text-xs font-semibold tracking-[0.2em] uppercase mb-3 block">
            Clientes
          </span>
          <h2 id="clients-title" className="font-display text-4xl sm:text-5xl text-white">
            Marcas que confiam{' '}
            <span className="font-italic-serif text-[#3B82F6] font-normal">na Condé Tech</span>
          </h2>
        </motion.div>
      </div>

      <div className="logo-marquee-wrap relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-32 z-10 bg-gradient-to-r from-[#050508] to-transparent" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-32 z-10 bg-gradient-to-l from-[#050508] to-transparent" aria-hidden="true" />

        <ul className="logo-marquee flex items-center w-max" role="list">
          {loop.map((client, i) => (
            <LogoItem key={`${client.id}-${i}`} client={client} />
          ))}
        </ul>
      </div>
    </section>
  )
}
