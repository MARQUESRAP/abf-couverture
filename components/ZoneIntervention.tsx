'use client'

import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'

const villes = [
  'Haubourdin',
  'Loos',
  'Emmerin',
  'Santes',
  'Hallennes-lez-Haubourdin',
  'Lambersart',
  'Lille',
  'Sequedin',
  'Lomme',
  'Englos',
  'La Madeleine',
  'Wattignies',
  'Faches-Thumesnil',
  'Seclin',
  'Don',
]

export default function ZoneIntervention() {
  return (
    <section className="py-24 bg-neutral-light">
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
            Secteur géographique
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-neutral-dark mt-3">
            Notre zone d&apos;intervention
          </h2>
          <p className="text-gray-600 mt-4 text-lg max-w-2xl mx-auto">
            Nous intervenons à Haubourdin et dans toute la métropole lilloise
          </p>
          <div className="w-16 h-1 bg-accent mx-auto mt-4 rounded-full" />
        </motion.div>

        {/* 2 columns: map + cities */}
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl overflow-hidden shadow-lg aspect-[4/3]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d40596.55!2d2.95!3d50.608!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c2d4e8c6a74d7f%3A0x40af13e8163e0b0!2sHaubourdin!5e0!3m2!1sfr!2sfr!4v1700000000000!5m2!1sfr!2sfr"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Zone d'intervention ABF Couverture — Haubourdin et métropole lilloise"
            />
          </motion.div>

          {/* Cities list */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-heading text-2xl font-bold text-neutral-dark mb-6">
              Communes desservies
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {villes.map((ville, index) => (
                <motion.div
                  key={ville}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.03 }}
                  className="flex items-center gap-2 text-gray-700"
                >
                  <MapPin size={14} className="text-accent flex-shrink-0" />
                  <span className="text-sm">{ville}</span>
                </motion.div>
              ))}
            </div>
            <div className="mt-8 p-6 bg-primary/5 rounded-xl border border-primary/10">
              <p className="text-gray-700 text-sm leading-relaxed">
                <strong>Vous ne trouvez pas votre commune ?</strong> Contactez-nous !
                Nous intervenons dans un rayon de 30 km autour d&apos;Haubourdin.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
