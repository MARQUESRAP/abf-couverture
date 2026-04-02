'use client'

import Image from 'next/image'

export default function Footer() {
  return (
    <footer className="bg-primary-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 items-start">
          {/* Logo + name */}
          <div className="flex items-center gap-3">
            <Image
              src="/images/logo.png"
              alt="ABF Couverture"
              width={40}
              height={40}
              className="rounded-md"
            />
            <span className="font-heading text-xl font-bold">
              ABF Couverture
            </span>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-white/60 mb-4">
              Liens rapides
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="#services" className="text-white/70 hover:text-accent transition-colors text-sm">
                  Services
                </a>
              </li>
              <li>
                <a href="#realisations" className="text-white/70 hover:text-accent transition-colors text-sm">
                  Réalisations
                </a>
              </li>
              <li>
                <a href="#contact" className="text-white/70 hover:text-accent transition-colors text-sm">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-white/60 mb-4">
              Contact
            </h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <a href="tel:0669005969" className="hover:text-accent transition-colors">
                  06 69 00 59 69
                </a>
              </li>
              <li>
                <a href="mailto:jcluppel@laposte.net" className="hover:text-accent transition-colors">
                  jcluppel@laposte.net
                </a>
              </li>
              <li>Rue Léo Lagrange, 59320 Haubourdin</li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/40">
          <p>ABF Couverture — Tous droits réservés 2026</p>
          <a
            href="https://couvreurs-nord.fr"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent transition-colors"
          >
            Site réalisé par couvreurs-nord.fr
          </a>
        </div>
      </div>
    </footer>
  )
}
