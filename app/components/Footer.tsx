'use client'

import { usePathname } from 'next/navigation'

export default function Footer() {
  const pathname = usePathname()
  
  if (pathname.startsWith('/admin')) {
    return null
  }

  return (
    <footer className="bg-gray-800 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <p>&copy; {new Date().getFullYear()} CapitalOne Real Estate. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}