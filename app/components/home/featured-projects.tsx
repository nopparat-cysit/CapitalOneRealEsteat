'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { MapPin, ArrowRight, Building, Sparkles, TrendingUp } from 'lucide-react'
import { Button } from '../ui/button'
import { Badge } from '../ui/badge'
import { Card, CardContent } from '../ui/card'
import { cn } from '@/lib/utils'
import { MOCK_PROPERTIES } from '@/lib/constants'
import type { Property } from '@/lib/types'
import { QuickPreviewDrawer } from '../projects/quick-preview-drawer'

const CATEGORIES = [
  { id: 'all', label: 'All Projects', icon: Building },
  { id: 'featured', label: 'Featured', icon: Sparkles },
  { id: 'new_launch', label: 'New Launch', icon: TrendingUp },
]

function formatPrice(price: number): string {
  if (price >= 1000000) {
    return `${(price / 1000000).toFixed(1)}M`
  }
  return `${(price / 1000).toFixed(0)}K`
}

function getBadgeVariant(badge: string | undefined) {
  switch (badge) {
    case 'new_launch':
      return 'bg-green-500/10 text-green-700 border-green-500/20'
    case 'best_investment':
      return 'bg-secondary/10 text-secondary border-secondary/20'
    case 'featured':
      return 'bg-primary/10 text-primary border-primary/20'
    default:
      return 'bg-muted text-muted-foreground'
  }
}

function getBadgeLabel(badge: string | undefined) {
  switch (badge) {
    case 'new_launch':
      return 'New Launch'
    case 'best_investment':
      return 'Best Investment'
    case 'featured':
      return 'Featured'
    default:
      return ''
  }
}




function PropertyCard({ property, onClick }: { property: Property; onClick: () => void }) {
  // Extract the first URL from heroImage if it contains srcset format
  const imageUrl = property.heroImage.split(' ')[0]

  return (
    <Card 
      className="group overflow-hidden border-border/50 cursor-pointer transition-all duration-300 ease-out hover:-translate-y-1 hover:border-secondary/50 hover:shadow-xl active:scale-[0.98]"
      onClick={onClick}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <Image
          src={imageUrl}
          alt={property.name}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/40 mix-blend-screen" />

        {/* Badge */}
        {property.badge && (
          <Badge
            variant="outline"
            className={cn(
              'absolute left-3 top-3 border font-medium',
              getBadgeVariant(property.badge)
            )}
          >
            {getBadgeLabel(property.badge)}
          </Badge>
        )}

        {/* Price */}
        <div className="absolute bottom-3 left-3">
          <span className="font-serif text-xl font-bold text-white">
            {formatPrice(property.priceFrom)} THB
          </span>
          {property.priceTo && (
            <span className="text-sm text-white/80"> - {formatPrice(property.priceTo)} THB</span>
          )}
        </div>
      </div>

      {/* Content */}
      <CardContent className="p-4">
        <h3 className="font-serif text-lg font-semibold text-foreground line-clamp-1 group-hover:text-primary">
          {property.name}
        </h3>
        <div className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
          <MapPin className="h-3.5 w-3.5" />
          <span className="line-clamp-1">{property.locationName}</span>
          {property.locationBts && (
            <>
              <span className="mx-1">·</span>
              <span>BTS {property.locationBts}</span>
            </>
          )}
        </div>
        <div className="mt-2 flex items-center gap-2">
          <Badge variant="secondary" className="text-xs capitalize">
            {property.propertyType}
          </Badge>
          <Badge variant="outline" className="text-xs capitalize">
            {property.status.replace(/_/g, ' ')}
          </Badge>
        </div>
        <p className="mt-3 text-sm text-muted-foreground line-clamp-2">
          {property.capitalOneInsight || property.description}
        </p>
      </CardContent>
    </Card>
  )
}

export function FeaturedProjects() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [selectedPropertyId, setSelectedPropertyId] = useState<string | null>(null)
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)

  const filteredProperties = MOCK_PROPERTIES.filter((property) => {
    if (activeCategory === 'all') return property.isFeatured
    if (activeCategory === 'featured') return property.badge === 'featured'
    if (activeCategory === 'new_launch') return property.badge === 'new_launch' || property.status === 'new_launch'
    return true
  }).slice(0, 6)

  const selectedProperty = selectedPropertyId 
    ? MOCK_PROPERTIES.find(p => p.id === selectedPropertyId) || null 
    : null

  const handleCardClick = (propertyId: string) => {
    setSelectedPropertyId(propertyId)
    setIsPreviewOpen(true)
  }

  const handleClosePreview = () => {
    setIsPreviewOpen(false)
  }

  const handleSelectProperty = (propertyId: string) => {
    setSelectedPropertyId(propertyId)
  }

  return (
    <section className="bg-muted/30 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div>
            <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Featured Projects
            </h2>
            <p className="mt-2 text-lg text-muted-foreground">
              Handpicked properties from our exclusive portfolio
            </p>
          </div>
          <Button asChild variant="outline" className="group">
            <Link href="/projects">
              View All Projects
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>

        {/* Category Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {CATEGORIES.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={cn(
                'inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors',
                activeCategory === category.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-background text-muted-foreground hover:bg-muted hover:text-foreground'
              )}
            >
              <category.icon className="h-4 w-4" />
              {category.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProperties.map((property) => (
            <PropertyCard 
              key={property.id} 
              property={property} 
              onClick={() => handleCardClick(property.id)}
            />
          ))}
        </div>

        <QuickPreviewDrawer
          property={selectedProperty}
          isOpen={isPreviewOpen}
          onClose={handleClosePreview}
          onSelectProperty={handleSelectProperty}
        />
      </div>
    </section>
  )
}
