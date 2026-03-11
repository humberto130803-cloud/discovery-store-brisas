import { motion } from 'framer-motion'
import siteConfig from '../siteConfig'

export default function Categories() {
  const { categories } = siteConfig

  return (
    <section id="productos" className="py-20 bg-base">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="inline-block bg-yellow-100 text-yellow-700 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3">
            Nuestros Productos
          </span>
          <h2 className="font-heading text-4xl md:text-5xl text-blue-900 mb-4">
            ¿Qué estás buscando hoy?
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto">
            Desde útiles escolares hasta decoraciones para fiestas — ¡te sorprenderás con todo lo que tenemos!
          </p>
        </motion.div>

        {/* Asymmetric Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`
                ${cat.color} ${cat.textColor}
                rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1
                ${i === 0 ? 'md:col-span-2 lg:col-span-1' : ''}
                ${i === 3 ? 'lg:col-span-2' : ''}
                cursor-pointer group relative overflow-hidden
              `}
            >
              {/* Background decoration */}
              <div className="absolute -right-6 -bottom-6 text-8xl opacity-10 group-hover:opacity-20 transition-opacity">
                {cat.icon}
              </div>

              <div className="relative z-10">
                <div className="text-4xl mb-3">{cat.icon}</div>
                <h3 className="font-heading text-xl mb-2">{cat.title}</h3>
                <p className={`text-sm leading-relaxed ${cat.textColor === 'text-white' ? 'opacity-80' : 'opacity-70'}`}>
                  {cat.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <a
            href={siteConfig.business.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-blue-800 hover:bg-blue-700 text-white font-bold px-8 py-4 rounded-full shadow-md transition-all hover:scale-105"
          >
            💬 Pregunta por disponibilidad
          </a>
        </motion.div>
      </div>
    </section>
  )
}
