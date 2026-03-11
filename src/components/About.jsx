import { motion } from 'framer-motion'

const highlights = [
  { icon: '🏆', title: '4.9 Estrellas', desc: 'Calificación perfecta en Google por nuestros clientes satisfechos' },
  { icon: '🎒', title: 'Todo en Un Lugar', desc: 'Útiles, libros, maquetas, fiestas — no necesitas ir a ningún otro lado' },
  { icon: '😊', title: 'Atención Excepcional', desc: 'Un equipo amable y dedicado listo para ayudarte a encontrar lo que buscas' },
  { icon: '📍', title: 'Ubicación Conveniente', desc: 'En el corazón de Brisas del Golf, al lado del Banco Nacional' },
]

export default function About() {
  return (
    <section id="nosotros" className="py-20 bg-gradient-to-br from-blue-900 to-blue-950 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Left: Photo + decoration */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="/store-photo.jpg"
                alt="Discovery Store — Tu papelería de confianza en Brisas del Golf"
                className="w-full h-80 lg:h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 to-transparent" />

              {/* Rating badge on photo */}
              <div className="absolute bottom-5 left-5 bg-yellow-400 text-blue-900 font-bold px-4 py-2 rounded-2xl shadow-lg">
                <span className="text-2xl font-heading">⭐ 4.9</span>
                <span className="text-xs block">en Google Maps</span>
              </div>
            </div>

            {/* Decorative shapes */}
            <div className="absolute -top-4 -left-4 w-20 h-20 bg-yellow-400 rounded-2xl rotate-12 opacity-20 z-[-1]" />
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-red-500 rounded-full opacity-10 z-[-1]" />
          </motion.div>

          {/* Right: Text content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-block bg-yellow-400/20 text-yellow-400 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
                Sobre Nosotros
              </span>
              <h2 className="font-heading text-4xl md:text-5xl text-white mb-5 leading-tight">
                La papelería favorita de{' '}
                <span className="text-yellow-400">Brisas del Golf</span>
              </h2>
              <p className="text-blue-200 leading-relaxed mb-6">
                En <strong className="text-white">Discovery Store</strong>, somos más que una papelería — somos el lugar de confianza del vecindario donde siempre encuentras lo que buscas. Desde útiles escolares para el regreso a clases hasta todo lo necesario para organizar una fiesta de cumpleaños inolvidable.
              </p>
              <p className="text-blue-200 leading-relaxed mb-8">
                Nuestros clientes nos destacan por nuestra <strong className="text-white">increíble variedad</strong> y nuestra <strong className="text-white">atención amable y personalizada</strong>. ¡Mereces más de 5 estrellas!
              </p>
            </motion.div>

            {/* Highlights grid */}
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1 + i * 0.1 }}
                  className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl p-4 transition-all"
                >
                  <div className="text-2xl mb-2">{h.icon}</div>
                  <div className="text-white font-semibold text-sm mb-1">{h.title}</div>
                  <div className="text-blue-300 text-xs leading-relaxed">{h.desc}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
