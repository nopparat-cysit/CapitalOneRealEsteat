'use client'

import { useState, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { MapPin, ArrowRight, ArrowLeft, Building, Sparkles, TrendingUp, Grid3X3 } from 'lucide-react'
import { Button } from '../ui/button'
import { Badge } from '../ui/badge'
import { Card, CardContent } from '../ui/card'
import { cn } from '@/lib/utils'
import { MOCK_PROPERTIES } from '@/lib/constants'
import type { Property } from '@/lib/types'
import { QuickPreviewDrawer } from '../projects/quick-preview-drawer'

const CATEGORIES = [
  { id: 'all', label: 'All Projects', icon: Building },
  { id: 'new_launch', label: 'New Launch', icon: TrendingUp },
  { id: 'featured', label: 'Featured', icon: Sparkles },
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
  const imageUrl = property.heroImage.split(' ')[0]

  return (
    <Card 
      className="group overflow-hidden border-border/50 cursor-pointer transition-all duration-300 ease-out hover:-translate-y-1 hover:border-secondary/50 hover:shadow-xl"
      onClick={onClick}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <Image
          src={imageUrl}
          alt={property.name}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/40 mix-blend-screen" />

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

        <div className="absolute bottom-3 left-3">
          <span className="font-serif text-xl font-bold text-white">
            {formatPrice(property.priceFrom)} THB
          </span>
          {property.priceTo && (
            <span className="text-sm text-white/80"> - {formatPrice(property.priceTo)} THB</span>
          )}
        </div>
      </div>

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
      </CardContent>
    </Card>
  )
}

function ViewAllCard({ category }: { category: string }) {
  return (
    <Card className="group flex h-full min-h-[320px] cursor-pointer overflow-hidden border-2 border-dashed border-border/50 bg-muted/30 transition-all duration-300 hover:border-secondary hover:bg-secondary/5">
      <CardContent className="flex flex-col items-center justify-center p-6 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary/10 transition-transform group-hover:scale-110">
          <Grid3X3 className="h-8 w-8 text-secondary" />
        </div>
        <h3 className="mt-4 font-serif text-xl font-semibold text-foreground">
          View All Projects
        </h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Browse our complete portfolio
        </p>
        <Button asChild className="mt-6 group/btn">
          <Link href="/projects">
            Explore Now
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  )
}

export function FeaturedProjects() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [selectedPropertyId, setSelectedPropertyId] = useState<string | null>(null)
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const filteredProperties = MOCK_PROPERTIES.filter((property) => {
    if (activeCategory === 'all') return true
    if (activeCategory === 'featured') return property.isFeatured || property.badge === 'featured'
    if (activeCategory === 'new_launch') return property.badge === 'new_launch' || property.status === 'new_launch'
    return true
  })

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

  const checkScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current
      setCanScrollLeft(scrollLeft > 0)
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10)
    }
  }

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 320 * 3
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      })
    }
  }

  const displayProperties = filteredProperties.slice(0, 5)
  const hasViewAll = filteredProperties.length > 5

  return (
    <section className="bg-muted/30 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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

        <div className="relative mt-8">
          {canScrollLeft && (
            <button
              onClick={() => scroll('left')}
              className="absolute left-0 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-background/90 shadow-lg border hover:bg-background transition-all"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
          )}
          
          {canScrollRight && (
            <button
              onClick={() => scroll('right')}
              className="absolute right-0 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-background/90 shadow-lg border hover:bg-background transition-all"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          )}

          <div 
            ref={scrollContainerRef}
            onScroll={checkScroll}
            className="flex gap-6 overflow-x-auto pb-4 [&::-webkit-scrollbar]:hidden"
            style={{ scrollBehavior: 'smooth', scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {displayProperties.map((property) => (
              <div key={property.id} className="w-80 shrink-0">
                <PropertyCard 
                  property={property} 
                  onClick={() => handleCardClick(property.id)}
                />
              </div>
            ))}
            {hasViewAll && (
              <div className="w-80 shrink-0">
                <ViewAllCard category={activeCategory} />
              </div>
            )}
          </div>
        </div>

        {filteredProperties.length > 6 && (
          <div className="mt-8 text-center">
            <Button asChild variant="outline" size="lg">
              <Link href="/projects">
                View All {filteredProperties.length} Projects
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        )}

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