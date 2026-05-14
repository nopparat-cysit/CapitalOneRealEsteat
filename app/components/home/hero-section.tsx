'use client'

import { useState } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { Search, MapPin, Building, TrendingUp } from 'lucide-react'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { COMPANY_INFO } from '@/lib/constants'

export function HeroSection() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/projects?search=${encodeURIComponent(searchQuery.trim())}`)
    } else {
      router.push('/projects')
    }
  }

  return (
    <section className="relative overflow-hidden bg-primary">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/image/cityscape-view-building-bangkok-thailand.jpg"
          alt="Bangkok cityscape background"
          aria-hidden="true"
          fill
          priority
          className="object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-black/70" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
        <div className="flex flex-col items-center text-center">
         
          {/* Main Headline */}
          <h1 className="max-w-4xl text-balance font-serif text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl lg:text-6xl">
            <span className="text-secondary">{COMPANY_INFO.tagline.split(',')[0]},</span>
            <br />
            {COMPANY_INFO.tagline.split(',')[1]}
          </h1>

          {/* Subheadline */}
          <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-primary-foreground/80 sm:text-xl">
            Your trusted partner for premium property investment in Thailand. We connect global investors with exceptional real estate opportunities.
          </p>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="mt-10 w-full max-w-2xl">
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <MapPin className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search by location, project name, or developer..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-14 rounded-xl border-0 bg-background pl-12 pr-4 text-base shadow-lg placeholder:text-muted-foreground"
                />
              </div>
              <Button
                type="submit"
                size="lg"
                className="h-14 rounded-xl bg-secondary px-8 text-base font-semibold text-secondary-foreground shadow-lg hover:bg-secondary/90"
              >
                <Search className="mr-2 h-5 w-5" />
                Search
              </Button>
            </div>
          </form>

          {/* Quick Filter Tags */}
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {['Sukhumvit', 'Thonglor', 'Riverside', 'New Launch', 'Ready to Move'].map((tag) => (
              <button
                key={tag}
                onClick={() => router.push(`/projects?search=${encodeURIComponent(tag)}`)}
                className="rounded-full border border-primary-foreground/20 px-4 py-1.5 text-sm text-primary-foreground/80 transition-colors hover:border-secondary hover:bg-secondary/10 hover:text-secondary"
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Stats Row */}
          <div className="mt-16 grid grid-cols-2 gap-8 sm:grid-cols-4 sm:gap-12">
            {[
              { icon: Building, value: '1000+', label: 'Properties Sold' },
              { icon: MapPin, value: '50+', label: 'Prime Locations' },
              { icon: TrendingUp, value: '20+', label: 'Years Experience' },
              { icon: Search, value: '500+', label: 'Active Listings' },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col items-center">
                <stat.icon className="mb-2 h-6 w-6 text-secondary" />
                <span className="font-serif text-3xl font-bold text-primary-foreground">{stat.value}</span>
                <span className="text-sm text-primary-foreground/70">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path
            d="M0 60L60 55C120 50 240 40 360 35C480 30 600 30 720 32.5C840 35 960 40 1080 42.5C1200 45 1320 45 1380 45L1440 45V60H1380C1320 60 1200 60 1080 60C960 60 840 60 720 60C600 60 480 60 360 60C240 60 120 60 60 60H0Z"
            className="fill-background"
          />
        </svg>
      </div>
    </section>
  )
}
