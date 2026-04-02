'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const realisations = [
  {
    src: '/images/realisation-1.png',
    title: 'Réfection complète',
    description: 'Remplacement intégral de la couverture en tuiles',
  },
  {
    src: '/images/realisation-2.png',
    title: 'Détail de finition',
    description: 'Pose soignée d\'ardoises traditionnelles',
  },
  {
    src: '/images/realisation-3.png',
    title: 'Rénovation & lucarnes',
    description: 'Restauration de toiture avec reprise de lucarnes',
  },
]

export default function Realisations() {
  return (
    <section id="realisations" className="py-24 bg-neutral-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-widest">
            Notre savoir-faire
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-neutral-dark mt-3">
            Nos réalisations
          </h2>
          <p className="text-gray-600 mt-4 text-lg max-w-2xl mx-auto">
            Découvrez quelques-uns de nos derniers chantiers dans la métropole lilloise
          </p>
          <div className="w-16 h-1 bg-accent mx-auto mt-4 rounded-full" />
        </motion.div>

        {/* Images grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {realisations.map((real, index) => (
            <motion.div
              key={real.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="group relative aspect-[16/9] rounded-2xl overflow-hidden cursor-pointer"
            >
              <Image
                src={real.src}
                alt={real.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/80 via-primary-dark/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-end p-6">
                <div>
                  <h3 className="text-white font-heading text-2xl font-bold">
                    {real.title}
                  </h3>
                  <p className="text-white/80 mt-1">{real.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
