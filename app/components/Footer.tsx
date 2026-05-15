'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { MapPin, Phone, Mail } from 'lucide-react'
import { NAV_ITEMS, COMPANY_INFO, SERVICE_PILLARS } from '@/lib/constants'

export function Footer() {
  const pathname = usePathname()
  
  if (pathname?.startsWith('/admin')) {
    return null
  }

  return (
    <footer className="border-t bg-gray-900 text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block">
              <p className='text-white font-bold text-xl'>Capital One Real Estate</p>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-primary-foreground/80">
              {COMPANY_INFO.tagline}. Your trusted partner for premium property investment in Thailand since {COMPANY_INFO.founded}.
            </p>
            <div className="mt-6 flex gap-4">
              <a
                href={COMPANY_INFO.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-foreground/70 transition-colors hover:text-secondary"
                aria-label="Facebook"
              >
                {/* <Facebook className="h-5 w-5" /> */}
              </a>
              <a
                href={COMPANY_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-foreground/70 transition-colors hover:text-secondary"
                aria-label="Instagram"
              >
                {/* <Instagram className="h-5 w-5" /> */}
              </a>
              <a
                href={COMPANY_INFO.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-foreground/70 transition-colors hover:text-secondary"
                aria-label="LinkedIn"
              >
                {/* <Linkedin className="h-5 w-5" /> */}
              </a>
              <a
                href={COMPANY_INFO.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-foreground/70 transition-colors hover:text-secondary"
                aria-label="YouTube"
              >
                {/* <Youtube className="h-5 w-5" /> */}
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-sans text-lg font-semibold text-secondary">Quick Links</h3>
            <ul className="mt-4 space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-primary-foreground/80 transition-colors hover:text-secondary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-sans text-lg font-semibold text-secondary">Our Services</h3>
            <ul className="mt-4 space-y-3">
              {SERVICE_PILLARS.map((service) => (
                <li key={service.id}>
                  <span className="text-sm text-primary-foreground/80">
                    {service.title}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-sans text-lg font-semibold text-secondary">Contact Us</h3>
            <ul className="mt-4 space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />
                <span className="text-sm text-primary-foreground/80">
                  {COMPANY_INFO.address.street}<br />
                  {COMPANY_INFO.address.city}<br />
                  {COMPANY_INFO.address.postal} {COMPANY_INFO.address.country}
                </span>
              </li>
              <li>
                <a
                  href={`tel:${COMPANY_INFO.phone}`}
                  className="flex items-center gap-3 text-sm text-primary-foreground/80 transition-colors hover:text-secondary"
                >
                  <Phone className="h-5 w-5 shrink-0 text-secondary" />
                  {COMPANY_INFO.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="flex items-center gap-3 text-sm text-primary-foreground/80 transition-colors hover:text-secondary"
                >
                  <Mail className="h-5 w-5 shrink-0 text-secondary" />
                  {COMPANY_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-primary-foreground/10 pt-8 sm:flex-row">
          <p className="text-sm text-primary-foreground/60">
            &copy; {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-primary-foreground/60">
            <Link href="/privacy" className="hover:text-secondary">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-secondary">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
