'use client'

import { useState } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { Menu, X, Home, Building, Users, Phone } from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { href: '/', label: 'หน้าหลัก', icon: Home },
  { href: '/projects', label: 'โครงการ', icon: Building },
  { href: '/about', label: 'เกี่ยวกับเรา', icon: Users },
  { href: '/contact', label: 'ติดต่อเรา', icon: Phone },
]

export default function Navbar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  // Hide navbar on admin pages
  if (pathname?.startsWith('/admin')) {
    return null
  }

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm border-b border-gray-100">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6">
        <div className="flex justify-between items-center h-12 md:h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="text-[18px] sm:text-2xl font-bold text-[oklch(0.3_0.12_250)]">
              <span className="text-[oklch(0.5_0.2_25)] ">Capital</span>One
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-gray-600 hover:text-[oklch(0.3_0.12_250)] transition-colors font-medium"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Link 
              href="/contact"
              className="bg-[oklch(0.3_0.12_250)] text-white px-5 py-2 rounded-lg hover:bg-[oklch(0.25_0.1_250)] transition-colors font-medium text-sm"
            >
              ปรึกษาฟรี
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 -mr-2 text-gray-600 hover:text-gray-900"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="md:hidden border-t bg-white">
          <div className="px-4 py-4 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 px-3 py-3 text-gray-600 hover:text-[oklch(0.3_0.12_250)] hover:bg-gray-50 rounded-lg transition-colors"
              >
                <item.icon className="h-5 w-5" />
                <span className="font-medium">{item.label}</span>
              </Link>
            ))}
            <div className="pt-2">
              <Link 
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="block w-full text-center bg-[oklch(0.3_0.12_250)] text-white px-5 py-3 rounded-lg hover:bg-[oklch(0.25_0.1_250)] transition-colors font-medium"
              >
                ปรึกษาฟรี
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}