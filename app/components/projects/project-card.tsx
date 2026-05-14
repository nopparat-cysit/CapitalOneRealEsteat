'use client'

import { MapPin, Building, Eye, ExternalLink } from 'lucide-react'
import { Badge } from '../ui/badge'
import { Button } from '../ui/button'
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

export function ProjectCard({ property, onQuickView }: ProjectCardProps) {
  return (
    <Card className="group overflow-hidden border-border/50 transition-all duration-300 hover:-translate-y-1 hover:border-secondary/50 hover:shadow-xl">
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        {/* Placeholder with gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/40" />
        <div className="absolute inset-0 flex items-center justify-center">
          <Building className="h-16 w-16 text-primary-foreground/20" />
        </div>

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

        {/* Hover Actions */}
        <div className="absolute inset-0 flex items-center justify-center gap-3 bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
          <Button
            size="sm"
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              onQuickView()
            }}
            className="bg-white text-foreground hover:bg-white/90 md:h-10 md:px-4 md:text-sm md:gap-2"
          >
            <Eye className="mr-2 h-4 w-4" />
            Quick View
          </Button>
          {property.externalUrl && (
            <Button
              size="sm"
              variant="outline"
              asChild
              className="border-white bg-transparent text-white hover:bg-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <a href={property.externalUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-2 h-4 w-4" />
                Visit Site
              </a>
            </Button>
          )}
        </div>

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
          <MapPin className="h-3.5 w-3.5 shrink-0" />
          <span className="line-clamp-1">{property.locationName}</span>
          {property.locationBts && (
            <>
              <span className="mx-1 shrink-0">·</span>
              <span className="shrink-0">BTS {property.locationBts}</span>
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
