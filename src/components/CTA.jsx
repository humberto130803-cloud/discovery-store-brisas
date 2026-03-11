import { motion } from 'framer-motion'
import siteConfig from '../siteConfig'

export default function CTA() {
  return (
    <section className="py-20 bg-gradient-to-br from-yellow-400 via-yellow-300 to-yellow-500 relative overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-white/20 rounded-full -translate-y-1/2 translate-x-1/4" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-900/10 rounded-full translate-y-1/2 -translate-x-1/4" />

      {/* Floating emojis */}
      <div className="absolute top-8 left-[15%] text-4xl animate-bounce" style={{ animationDelay: '0.2s' }}>🎒</div>
      <div className="absolute bottom-8 right-[15%] text-4xl animate-bounce" style={{ animationDelay: '0.5s' }}>✏️</div>
      <div className="absolute top-10 right-[30%] text-3xl animate-bounce" style={{ animationDelay: '0.8s' }}>🎉</div>

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="font-heading text-4xl md:text-6xl text-blue-900 mb-4 leading-tight">
            ¿Listo para encontrar<br />
            <span className="text-white drop-shadow">todo lo que necesitas?</span>
          </h2>
          <p className="text-blue-800 text-lg mb-8 max-w-lg mx-auto">
            Visítanos en Brisas del Golf o escríbenos por WhatsApp — ¡te ayudamos con lo que busques!
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.a
              href={siteConfig.business.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-3 bg-green-500 hover:bg-green-400 text-white font-bold text-lg px-8 py-4 rounded-full shadow-xl transition-all"
            >
              <span className="text-2xl">💬</span>
              ¡Escríbenos por WhatsApp!
            </motion.a>

            <a
              href={`tel:+507${siteConfig.business.phone.replace(/-/g, '')}`}
              className="flex items-center gap-2 bg-blue-900 hover:bg-blue-800 text-white font-bold text-base px-6 py-4 rounded-full transition-all hover:scale-105"
            >
              📞 Llamar: {siteConfig.business.phone}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
