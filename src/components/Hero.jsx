import { motion } from 'framer-motion'
import siteConfig from '../siteConfig'

const floatingItems = [
  { emoji: '✏️', x: '8%', y: '20%', delay: 0, size: 'text-4xl' },
  { emoji: '📚', x: '85%', y: '15%', delay: 0.3, size: 'text-5xl' },
  { emoji: '📐', x: '15%', y: '70%', delay: 0.6, size: 'text-3xl' },
  { emoji: '🎨', x: '80%', y: '65%', delay: 0.9, size: 'text-4xl' },
  { emoji: '✂️', x: '5%', y: '45%', delay: 1.2, size: 'text-3xl' },
  { emoji: '🎉', x: '90%', y: '40%', delay: 1.5, size: 'text-4xl' },
  { emoji: '📏', x: '50%', y: '10%', delay: 0.5, size: 'text-3xl' },
  { emoji: '🖊️', x: '70%', y: '85%', delay: 0.8, size: 'text-3xl' },
  { emoji: '📌', x: '30%', y: '80%', delay: 1.1, size: 'text-2xl' },
]

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-950 z-0" />

      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-yellow-400/10 -translate-y-1/3 translate-x-1/4 z-0" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-red-500/10 translate-y-1/3 -translate-x-1/4 z-0" />

      {/* Floating emojis */}
      {floatingItems.map((item, i) => (
        <motion.div
          key={i}
          className={`absolute ${item.size} select-none pointer-events-none`}
          style={{ left: item.x, top: item.y }}
          animate={{
            y: [0, -18, 0],
            rotate: [-5, 5, -5],
          }}
          transition={{
            duration: 3 + i * 0.4,
            repeat: Infinity,
            delay: item.delay,
            ease: 'easeInOut',
          }}
        >
          {item.emoji}
        </motion.div>
      ))}

      {/* Main content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 bg-yellow-400 text-blue-900 font-bold text-sm px-4 py-2 rounded-full mb-6 shadow-lg"
        >
          ⭐ 4.9 en Google — ¡La favorita del vecindario!
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-heading text-5xl md:text-7xl text-white leading-tight mb-4"
        >
          Todo lo que{' '}
          <span className="text-yellow-400 relative">
            necesitas
            <motion.span
              className="absolute -bottom-1 left-0 right-0 h-1 bg-red-500 rounded-full"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.5, delay: 0.8 }}
            />
          </span>
          ,<br />
          en un solo lugar.
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-blue-200 text-lg md:text-xl max-w-xl mx-auto mb-8 leading-relaxed"
        >
          Útiles escolares, libros de texto, materiales para maquetas y artículos para fiestas — todo en{' '}
          <strong className="text-white">Brisas del Golf</strong>.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href={siteConfig.business.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-green-500 hover:bg-green-400 text-white font-bold text-base px-8 py-4 rounded-full shadow-lg transition-all hover:scale-105 hover:shadow-green-500/30 hover:shadow-xl"
          >
            <span className="text-xl">💬</span>
            ¡Escríbenos por WhatsApp!
          </a>
          <a
            href="#productos"
            className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold text-base px-8 py-4 rounded-full transition-all hover:scale-105"
          >
            Ver Productos ↓
          </a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-8"
        >
          {[
            { label: 'Calificación', value: '⭐ 4.9/5' },
            { label: 'Atención', value: '100% Amable' },
            { label: 'Variedad', value: 'Increíble' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-yellow-400 font-heading text-2xl">{stat.value}</div>
              <div className="text-blue-300 text-sm">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0 80L60 70C120 60 240 40 360 35C480 30 600 40 720 45C840 50 960 50 1080 42.5C1200 35 1320 20 1380 12.5L1440 5V80H0Z"
            fill="#FAFAFA"
          />
        </svg>
      </div>
    </section>
  )
}
