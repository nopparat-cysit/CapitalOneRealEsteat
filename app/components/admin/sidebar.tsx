'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Building, MessageCircle, LogOut } from 'lucide-react'
import { cn } from '@/lib/utils'

const sidebarLinks = [
  { href: '/admin/projects', label: 'All Projects', icon: Building },
  { href: '/admin/contact', label: 'Contact', icon: MessageCircle },
]

export function AdminSidebar() {
  const pathname = usePathname()

  return (
    <div className="flex h-screen flex-col">
      <div className="flex justify-center border-b border-primary-foreground/10 p-6">
        <Link href="/admin/projects" className="flex flex-col gap-2">
          <span className="text-4xl font-bold text-primary-foreground">
            <span className="text-white">Capital</span>One
          </span>
          <span className="text-xl flex justify-center font-medium uppercase tracking-wider text-white">Admin Panel</span>
        </Link>
      </div>

      <nav className="flex-1 space-y-1 p-4">
        {sidebarLinks.map((link) => {
          const Icon = link.icon
          const isActive = pathname === link.href || 
            (link.href !== '/admin' && pathname.startsWith(link.href))
          
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-secondary text-secondary-foreground'
                  : 'text-primary-foreground/70 hover:bg-primary-foreground/10 hover:text-primary-foreground'
              )}
            >
              <Icon className="h-5 w-5" />
              {link.label}
            </Link>
          )
        })}
      </nav>

      <div className="border-t border-primary-foreground/10 p-4">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-primary-foreground/70 transition-colors hover:bg-primary-foreground/10 hover:text-primary-foreground"
        >
          <LogOut className="h-5 w-5" />
          Back to Website
        </Link>
      </div>
    </div>
  )
}