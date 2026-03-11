import { motion } from 'framer-motion'
import siteConfig from '../siteConfig'

export default function Location() {
  const { hours, business } = siteConfig

  return (
    <section id="ubicacion" className="py-20 bg-base">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="inline-block bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3">
            Cómo Llegarnos
          </span>
          <h2 className="font-heading text-4xl md:text-5xl text-blue-900 mb-3">
            Visítanos
          </h2>
          <p className="text-gray-500 max-w-md mx-auto">
            Estamos en el corazón de Brisas del Golf, fácil de encontrar y con estacionamiento cercano.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl overflow-hidden shadow-xl h-80 lg:h-[400px] bg-blue-100"
          >
            <iframe
              title="Ubicación Discovery Store Brisas del Golf"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3942.123456789!2d-79.5340!3d8.9936!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8faca7fdf4b0f1cd%3A0x4ea0a7a8e2df8c7a!2sBrisas%20del%20Golf%2C%20Panama!5e0!3m2!1ses!2spa!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>

          {/* Info cards */}
          <div className="space-y-5">
            {/* Address */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white rounded-2xl p-5 shadow-md flex items-start gap-4"
            >
              <div className="w-11 h-11 rounded-xl bg-yellow-100 flex items-center justify-center text-xl shrink-0">
                📍
              </div>
              <div>
                <div className="font-bold text-blue-900 mb-1">Dirección</div>
                <div className="text-gray-600 text-sm leading-relaxed">{business.address}</div>
              </div>
            </motion.div>

            {/* Phone */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white rounded-2xl p-5 shadow-md flex items-start gap-4"
            >
              <div className="w-11 h-11 rounded-xl bg-blue-100 flex items-center justify-center text-xl shrink-0">
                📞
              </div>
              <div>
                <div className="font-bold text-blue-900 mb-1">Teléfono</div>
                <a
                  href={`tel:+507${business.phone.replace(/-/g, '')}`}
                  className="text-blue-600 hover:text-blue-800 font-medium text-sm"
                >
                  +507 {business.phone}
                </a>
              </div>
            </motion.div>

            {/* WhatsApp */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-white rounded-2xl p-5 shadow-md flex items-start gap-4"
            >
              <div className="w-11 h-11 rounded-xl bg-green-100 flex items-center justify-center text-xl shrink-0">
                💬
              </div>
              <div>
                <div className="font-bold text-blue-900 mb-1">WhatsApp</div>
                <a
                  href={business.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-600 hover:text-green-800 font-medium text-sm"
                >
                  Escríbenos al +507 {business.phone}
                </a>
              </div>
            </motion.div>

            {/* Hours */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="bg-white rounded-2xl p-5 shadow-md"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-11 h-11 rounded-xl bg-red-100 flex items-center justify-center text-xl shrink-0">
                  🕐
                </div>
                <div className="font-bold text-blue-900">Horario de Atención</div>
              </div>
              <div className="space-y-1 ml-[60px]">
                {hours.map((h) => (
                  <div key={h.day} className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">{h.day}</span>
                    <span className={`font-medium ${h.hours === 'Por confirmar' ? 'text-gray-400 italic' : 'text-blue-800'}`}>
                      {h.hours}
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-400 mt-3 ml-[60px]">
                * Horario completo por confirmar. Contáctanos para más info.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
