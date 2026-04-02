import type { Metadata } from 'next'
import { Cormorant_Garamond, Raleway } from 'next/font/google'
import './globals.css'

const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-heading',
  display: 'swap',
})

const raleway = Raleway({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'ABF Couverture — Couvreur à Haubourdin | Devis Gratuit',
  description:
    'Couvreur professionnel à Haubourdin et dans la métropole lilloise. Toiture neuve, rénovation, réparation, zinguerie. Devis gratuit sous 24h. Artisan certifié, garantie décennale.',
  keywords:
    'couvreur haubourdin, couvreur lille, toiture, rénovation toiture, réparation toiture, zinguerie, ABF Couverture',
  robots: 'index, follow',
  openGraph: {
    title: 'ABF Couverture — Couvreur à Haubourdin | Devis Gratuit',
    description:
      'Couvreur professionnel à Haubourdin et dans la métropole lilloise. Devis gratuit sous 24h.',
    type: 'website',
    locale: 'fr_FR',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'ABF Couverture',
    description:
      'Couvreur professionnel à Haubourdin et dans la métropole lilloise. Toiture neuve, rénovation, réparation, zinguerie.',
    telephone: '+33669005969',
    email: 'jcluppel@laposte.net',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Rue Léo Lagrange',
      addressLocality: 'Haubourdin',
      postalCode: '59320',
      addressCountry: 'FR',
    },
    areaServed: {
      '@type': 'GeoCircle',
      geoMidpoint: {
        '@type': 'GeoCoordinates',
        latitude: 50.6083,
        longitude: 2.9883,
      },
      geoRadius: '30000',
    },
    priceRange: '€€',
    openingHours: ['Mo-Fr 07:00-19:00', 'Sa 08:00-12:00'],
  }

  return (
    <html
      lang="fr"
      className={`${cormorantGaramond.variable} ${raleway.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={raleway.className}>{children}</body>
    </html>
  )
}
