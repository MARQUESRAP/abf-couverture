'use client'

import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

const reviews = [
  {
    name: 'Jean-Pierre M.',
    rating: 5,
    text: 'Équipe très sérieuse et ponctuelle. Le chantier a été mené proprement, les tuiles remplacées sont impeccables. Je recommande ABF Couverture sans hésitation.',
    work: 'Rénovation complète de toiture',
    city: 'Haubourdin',
  },
  {
    name: 'Nathalie D.',
    rating: 5,
    text: 'Intervention rapide pour une fuite d\'eau en plein hiver. Le devis a été respecté à l\'euro près. Très professionnel, on sent que c\'est du travail soigné.',
    work: 'Réparation de fuite',
    city: 'Loos',
  },
  {
    name: 'François B.',
    rating: 5,
    text: 'Nous avions besoin de remplacer toutes les gouttières de notre immeuble. Le travail est remarquable, les finitions sont propres. Bon rapport qualité-prix.',
    work: 'Remplacement de gouttières',
    city: 'Lambersart',
  },
  {
    name: 'Sophie L.',
    rating: 4.5,
    text: 'Bonne prestation pour la réfection de notre toiture. L\'équipe est agréable et le résultat conforme au devis. Seul petit bémol : un léger retard de deux jours.',
    work: 'Réfection de toiture',
    city: 'Santes',
  },
]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={16}
          className={
            star <= Math.floor(rating)
              ? 'text-accent fill-accent'
              : star - 0.5 <= rating
              ? 'text-accent fill-accent/50'
              : 'text-gray-300'
          }
        />
      ))}
    </div>
  )
}

export default function Reviews() {
  return (
    <section className="py-24 bg-white">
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
            Témoignages
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-neutral-dark mt-3">
            Ce que disent nos clients
          </h2>
          <p className="text-gray-600 mt-4 text-lg">
            4.9/5 — basé sur nos derniers avis
          </p>
          <div className="w-16 h-1 bg-accent mx-auto mt-4 rounded-full" />
        </motion.div>

        {/* Reviews grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {reviews.map((review, index) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-neutral-light rounded-2xl p-8 border border-gray-100"
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-bold text-neutral-dark">{review.name}</h3>
                  <p className="text-sm text-gray-500">{review.city}</p>
                </div>
                <StarRating rating={review.rating} />
              </div>
              <p className="text-gray-700 leading-relaxed mb-4 italic">
                &ldquo;{review.text}&rdquo;
              </p>
              <span className="inline-block bg-primary/10 text-primary text-xs font-semibold px-3 py-1 rounded-full">
                {review.work}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
