import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import siteConfig from '../siteConfig'

function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <span key={i} className={`text-lg ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}>
          ★
        </span>
      ))}
    </div>
  )
}

export default function Reviews() {
  const { reviews } = siteConfig
  const [active, setActive] = useState(0)

  const next = () => setActive((p) => (p + 1) % reviews.length)
  const prev = () => setActive((p) => (p - 1 + reviews.length) % reviews.length)

  return (
    <section id="resenas" className="py-20 bg-base-alt overflow-hidden">
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="inline-block bg-yellow-100 text-yellow-700 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3">
            Reseñas de Clientes
          </span>
          <h2 className="font-heading text-4xl md:text-5xl text-blue-900 mb-3">
            Lo que dicen de nosotros
          </h2>
          <div className="flex items-center justify-center gap-2 mt-2">
            <span className="text-3xl font-heading text-yellow-500">⭐ 4.9</span>
            <span className="text-gray-500 text-sm">— Calificación en Google Maps</span>
          </div>
        </motion.div>

        {/* Carousel */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.35 }}
              className="bg-white rounded-3xl shadow-xl p-8 md:p-12 max-w-2xl mx-auto"
            >
              <div className="flex items-start gap-4 mb-6">
                {/* Avatar */}
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-400 to-blue-600 flex items-center justify-center text-white font-bold text-lg shrink-0">
                  {reviews[active].name[0]}
                </div>
                <div>
                  <div className="font-bold text-blue-900">{reviews[active].name}</div>
                  <div className="text-xs text-gray-400">{reviews[active].badge}</div>
                  <StarRating rating={reviews[active].rating} />
                </div>
              </div>

              <blockquote className="text-gray-700 text-lg leading-relaxed italic">
                "{reviews[active].text}"
              </blockquote>

              <div className="mt-6 flex items-center gap-2 text-sm text-gray-400">
                <span>Google Maps</span>
                <span>·</span>
                <span className="text-green-600 font-medium">Reseña Verificada</span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full bg-blue-100 hover:bg-blue-200 text-blue-800 flex items-center justify-center font-bold transition-all hover:scale-110"
            >
              ←
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    i === active ? 'bg-yellow-500 scale-125' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 rounded-full bg-blue-100 hover:bg-blue-200 text-blue-800 flex items-center justify-center font-bold transition-all hover:scale-110"
            >
              →
            </button>
          </div>
        </div>

        {/* All stars display */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-6 bg-white rounded-2xl px-8 py-4 shadow-md">
            <div className="text-center">
              <div className="font-heading text-4xl text-yellow-500">⭐ 4.9</div>
              <div className="text-xs text-gray-500 mt-1">Calificación Google</div>
            </div>
            <div className="h-12 w-px bg-gray-200" />
            <div className="text-center">
              <div className="font-heading text-2xl text-blue-800">100%</div>
              <div className="text-xs text-gray-500 mt-1">5 estrellas</div>
            </div>
            <div className="h-12 w-px bg-gray-200" />
            <div className="text-center">
              <div className="font-heading text-2xl text-blue-800">😊</div>
              <div className="text-xs text-gray-500 mt-1">Clientes felices</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
