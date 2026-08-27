// @ts-nocheck
import { motion } from 'framer-motion'

/** Gráfico de área/linha em SVG puro — sem dependências externas. */
export function AreaChart({ data = [], labels = [], suffix = '', id = 'area' }) {
  const max = Math.max(...data) * 1.15 || 1
  const w = 320
  const h = 120
  const step = data.length > 1 ? w / (data.length - 1) : w
  const points = data.map((v, i) => [i * step, h - (v / max) * h])
  const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')
  const area = `${line} L${w},${h} L0,${h} Z`

  return (
    <div className="w-full">
      <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="w-full h-[120px]" role="img" aria-label="Gráfico de evolução">
        <defs>
          <linearGradient id={`grad-${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((g) => (
          <line key={g} x1="0" x2={w} y1={h * g} y2={h * g} stroke="rgba(255,255,255,0.06)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        ))}
        <motion.path
          d={area}
          fill={`url(#grad-${id})`}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        />
        <motion.path
          d={line}
          fill="none"
          stroke="#60A5FA"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        />
        {points.map((p, i) => (
          <circle key={i} cx={p[0]} cy={p[1]} r="2" fill="#0B0B0D" stroke="#60A5FA" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
      <div className="flex justify-between mt-2">
        {labels.map((l) => (
          <span key={l} className="font-mono-tech text-[9px] uppercase tracking-wider text-white/30">
            {l}
          </span>
        ))}
      </div>
    </div>
  )
}

/** Gráfico de barras em SVG/CSS. */
export function BarChart({ data = [], labels = [], suffix = '' }) {
  const max = Math.max(...data) * 1.15 || 1
  return (
    <div className="w-full">
      <div className="flex items-end justify-between gap-2 h-[120px]">
        {data.map((v, i) => (
          <div key={i} className="flex-1 flex flex-col items-center justify-end h-full gap-2">
            <span className="font-mono-tech text-[9px] text-white/45 tabular-nums">
              {v}
              {suffix}
            </span>
            <motion.div
              initial={{ height: 0 }}
              whileInView={{ height: `${(v / max) * 100}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="w-full rounded-t-md bg-gradient-to-t from-[#3B82F6]/25 to-[#60A5FA]/80 border-t border-[#60A5FA]/60"
            />
          </div>
        ))}
      </div>
      <div className="flex justify-between gap-2 mt-2">
        {labels.map((l) => (
          <span
            key={l}
            className="flex-1 text-center font-mono-tech text-[9px] uppercase tracking-wider text-white/30"
          >
            {l}
          </span>
        ))}
      </div>
    </div>
  )
}

export function Chart({ type = 'area', data, labels, suffix, id }) {
  return type === 'bar' ? (
    <BarChart data={data} labels={labels} suffix={suffix} />
  ) : (
    <AreaChart data={data} labels={labels} suffix={suffix} id={id} />
  )
}
