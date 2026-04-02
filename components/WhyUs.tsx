'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Clock, BadgeCheck, MapPin, ShieldCheck } from 'lucide-react'

const arguments_ = [
  {
    icon: Clock,
    title: 'Devis gratuit sous 24h',
    description: 'Nous nous déplaçons rapidement pour évaluer vos besoins.',
  },
  {
    icon: BadgeCheck,
    title: 'Artisan certifié & assuré',
    description: 'Travail garanti par une assurance responsabilité civile professionnelle.',
  },
  {
    icon: MapPin,
    title: 'Intervention métropole lilloise',
    description: 'Nous couvrons Haubourdin, Lille et toutes les communes environnantes.',
  },
  {
    icon: ShieldCheck,
    title: 'Garantie décennale',
    description: 'Vos travaux sont couverts pendant 10 ans après la réception du chantier.',
  },
]

const stats = [
  { value: 150, suffix: '', label: 'toitures réalisées' },
  { value: 12, suffix: '', label: "ans d'expérience" },
  { value: 100, suffix: '%', label: 'de clients satisfaits' },
]

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return
    let start = 0
    const duration = 2000
    const increment = target / (duration / 16)
    const timer = setInterval(() => {
      start += increment
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [isInView, target])

  return (
    <span ref={ref}>
      +{count}{suffix}
    </span>
  )
}

export default function WhyUs() {
  return (
    <section className="py-24 bg-primary-dark relative overflow-hidden">
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-widest">
            Nos engagements
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mt-3">
            Pourquoi choisir ABF Couverture ?
          </h2>
          <div className="w-16 h-1 bg-accent mx-auto mt-4 rounded-full" />
        </motion.div>

        {/* Arguments grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {arguments_.map((arg, index) => {
            const Icon = arg.icon
            return (
              <motion.div
                key={arg.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-accent/15 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Icon size={32} className="text-accent" />
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{arg.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{arg.description}</p>
              </motion.div>
            )
          })}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="text-center"
            >
              <div className="font-heading text-4xl md:text-5xl font-bold text-accent">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-white/70 mt-2 text-sm md:text-base">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
