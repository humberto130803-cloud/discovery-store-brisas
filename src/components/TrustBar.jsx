import { motion } from 'framer-motion'

const trustItems = [
  { icon: '⭐', text: '4.9 / 5 en Google' },
  { icon: '😊', text: 'Atención al Cliente Excepcional' },
  { icon: '🎒', text: 'Todo para la Escuela' },
  { icon: '🎉', text: 'Artículos para Fiestas' },
  { icon: '📍', text: 'Brisas del Golf, Panamá' },
  { icon: '💬', text: 'Atención por WhatsApp' },
]

export default function TrustBar() {
  return (
    <div className="bg-yellow-400 py-3 overflow-hidden">
      <div className="flex items-center gap-12 animate-[marquee_20s_linear_infinite] whitespace-nowrap">
        {[...trustItems, ...trustItems].map((item, i) => (
          <span key={i} className="inline-flex items-center gap-2 text-blue-900 font-bold text-sm shrink-0">
            <span className="text-base">{item.icon}</span>
            {item.text}
            <span className="text-blue-900/40 ml-4">•</span>
          </span>
        ))}
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  )
}
