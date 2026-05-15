'use client'

import Image from 'next/image'
import { MapPin, Building } from 'lucide-react'
import { Badge } from '../ui/badge'
import { Card, CardContent } from '../ui/card'
import { cn } from '@/lib/utils'
import type { Property } from '@/lib/types'

interface ProjectCardProps {
  property: Property
  onQuickView: () => void
}

function formatPrice(price: number): string {
  if (price >= 1000000) {
    return `${(price / 1000000).toFixed(1)}M`
  }
  return `${(price / 1000).toFixed(0)}K`
}

function getBadgeVariant(badge: string | undefined) {
  switch (badge) {
    case 'new_launch':
      return 'bg-green-600 text-white border-green-600'
    case 'best_investment':
      return 'bg-secondary text-white border-secondary'
    case 'featured':
      return 'bg-primary text-white border-primary'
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

export function ProjectCard({ property, onQuickView }: ProjectCardProps) {
  return (
    <Card 
      className="group cursor-pointer overflow-hidden border-border/50 transition-all duration-300 hover:-translate-y-1 hover:border-secondary/50 hover:shadow-xl"
      onClick={onQuickView}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        {property.heroImage ? (
          <Image
            src={property.heroImage.split(' ')[0]}
            alt={property.name}
            fill
            className="object-cover transition-transform group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/40" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {/* Badge */}
        {property.badge && (
          <Badge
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
          <span className="font-sans text-xl font-bold text-white">
            {formatPrice(property.priceFrom)} THB
          </span>
          {property.priceTo && (
            <span className="text-sm text-white/80"> - {formatPrice(property.priceTo)} THB</span>
          )}
        </div>
      </div>

      {/* Content */}
      <CardContent className="p-4">
        <h3 className="font-sans text-lg font-semibold text-foreground line-clamp-1 group-hover:text-primary">
          {property.name}
        </h3>
        <div className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
          <MapPin className="h-3.5 w-3.5 shrink-0" />
          <span className="line-clamp-1">{property.locationName}</span>
          {property.locationStation && (
            <>
              <span className="mx-1 shrink-0">·</span>
              <span className="shrink-0">{property.locationStation}</span>
            </>
          )}
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <Badge variant="secondary" className="text-xs capitalize">
            {property.propertyType}
          </Badge>
          <Badge variant="outline" className="text-xs capitalize">
            {property.status.replace(/_/g, ' ')}
          </Badge>
          {property.developer && (
            <span className="text-xs text-muted-foreground">by {property.developer}</span>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
