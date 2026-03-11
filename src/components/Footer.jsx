import siteConfig from '../siteConfig'

export default function Footer() {
  const { business } = siteConfig

  return (
    <footer className="bg-blue-950 text-white py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          {/* Brand column */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-yellow-400 flex items-center justify-center text-blue-900 font-bold text-xl font-heading">
                D
              </div>
              <div>
                <div className="font-heading text-lg text-white">Discovery Store</div>
                <div className="text-yellow-400 text-xs">Brisas del Golf</div>
              </div>
            </div>
            <p className="text-blue-300 text-sm leading-relaxed">
              Tu papelería de confianza en el vecindario. Útiles, libros, maquetas y todo para tus fiestas.
            </p>
            <div className="mt-4 flex items-center gap-2">
              <span className="text-yellow-400 font-heading text-lg">⭐ 4.9</span>
              <span className="text-blue-400 text-xs">en Google Maps</span>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-bold text-sm uppercase tracking-widest text-blue-300 mb-4">
              Navegación
            </h3>
            <ul className="space-y-2">
              {[
                ['Inicio', '#inicio'],
                ['Productos', '#productos'],
                ['Nosotros', '#nosotros'],
                ['Reseñas', '#resenas'],
                ['Ubicación', '#ubicacion'],
                ['Preguntas Frecuentes', '#faq'],
              ].map(([label, href]) => (
                <li key={href}>
                  <a
                    href={href}
                    className="text-blue-300 hover:text-yellow-400 text-sm transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-sm uppercase tracking-widest text-blue-300 mb-4">
              Contacto
            </h3>
            <div className="space-y-3">
              <div className="flex items-start gap-2 text-sm text-blue-300">
                <span className="text-base mt-0.5">📍</span>
                <span>{business.address}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-base">📞</span>
                <a
                  href={`tel:+507${business.phone.replace(/-/g, '')}`}
                  className="text-blue-300 hover:text-yellow-400 transition-colors"
                >
                  +507 {business.phone}
                </a>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-base">💬</span>
                <a
                  href={business.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-400 hover:text-green-300 transition-colors font-medium"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-blue-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-blue-400 text-xs">
            © {new Date().getFullYear()} Discovery Store | Brisas del Golf. Todos los derechos reservados.
          </p>
          <p className="text-blue-500 text-xs">
            Desarrollado por{' '}
            <a
              href="https://axiomsais.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-yellow-400 hover:text-yellow-300 transition-colors font-medium"
            >
              Axiom Software & AI Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
