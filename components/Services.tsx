'use client'

import { motion } from 'framer-motion'
import { Hammer, Home, Shield, Droplets, Thermometer, Bug } from 'lucide-react'

const services = [
  {
    icon: Home,
    title: 'Couverture neuve',
    description:
      'Pose de toiture complète pour vos constructions neuves. Tuiles, ardoises, zinc — nous adaptons les matériaux à votre projet et à votre budget.',
  },
  {
    icon: Hammer,
    title: 'Rénovation de toiture',
    description:
      'Redonnez vie à votre toiture avec une rénovation complète. Remplacement de la couverture, remise aux normes et amélioration de l\'étanchéité.',
  },
  {
    icon: Shield,
    title: 'Réparation & entretien',
    description:
      'Fuite, tuile cassée, infiltration ? Nous intervenons rapidement pour réparer et entretenir votre toiture dans toute la métropole lilloise.',
  },
  {
    icon: Droplets,
    title: 'Zinguerie & gouttières',
    description:
      'Installation et remplacement de gouttières, descentes d\'eaux pluviales, chéneaux et habillages de toit en zinc ou aluminium.',
  },
  {
    icon: Thermometer,
    title: 'Isolation de toiture',
    description:
      'Améliorez le confort thermique de votre maison et réduisez vos factures énergétiques grâce à une isolation de toiture performante.',
  },
  {
    icon: Bug,
    title: 'Traitement de charpente',
    description:
      'Protégez votre charpente contre les insectes xylophages et les champignons. Diagnostic, traitement préventif et curatif.',
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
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
            Ce que nous faisons
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-neutral-dark mt-3">
            Nos expertises
          </h2>
          <div className="w-16 h-1 bg-accent mx-auto mt-4 rounded-full" />
        </motion.div>

        {/* Cards grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.title}
                variants={cardVariants}
                className="group bg-neutral-light rounded-2xl p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-accent/15 transition-colors duration-300">
                  <Icon size={28} className="text-primary group-hover:text-accent transition-colors duration-300" />
                </div>
                <h3 className="font-heading text-2xl font-bold text-neutral-dark mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
