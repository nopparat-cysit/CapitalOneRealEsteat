'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  MapPin,
  Building,
  ExternalLink,
  Phone,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Sparkles,
  X,
  ArrowRight,
} from 'lucide-react'
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '../ui/sheet'
import { Button } from '../ui/button'
import { Badge } from '../ui/badge'
import { cn } from '@/lib/utils'
import { COMPANY_INFO, MOCK_PROPERTIES } from '@/lib/constants'
import { PropertyMap } from './property-map'
import type { Property } from '@/lib/types'

interface QuickPreviewDrawerProps {
  property: Property | null
  isOpen: boolean
  onClose: () => void
  onSelectProperty: (id: string) => void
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

export function QuickPreviewDrawer({
  property,
  isOpen,
  onClose,
  onSelectProperty,
}: QuickPreviewDrawerProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const contentRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    setCurrentImageIndex(0)
    if (contentRef.current) {
      contentRef.current.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [property?.id])

  const handleSelectRecommended = (propertyId: string) => {
    onSelectProperty(propertyId)
  }

  if (!property) return null

  const nextImage = () => {
    if (property.images.length > 1) {
      setCurrentImageIndex((prev) => (prev + 1) % property.images.length)
    }
  }

  const prevImage = () => {
    if (property.images.length > 1) {
      setCurrentImageIndex(
        (prev) => (prev - 1 + property.images.length) % property.images.length
      )
    }
  }

  // Get recommended properties - same category, sorted by closest price
  const recommendedProperties = MOCK_PROPERTIES.filter((p) => {
    if (p.id === property.id) return false
    if (p.propertyType !== property.propertyType) return false
    return true
  }).sort((a, b) => {
    const priceDiffA = Math.abs(a.priceFrom - property.priceFrom)
    const priceDiffB = Math.abs(b.priceFrom - property.priceFrom)
    return priceDiffA - priceDiffB
  }).slice(0, 3)

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <SheetContent
        side="right"
        className="w-full p-0 sm:max-w-xl lg:max-w-2xl"
      >
        <div className="flex h-full flex-col overflow-hidden">
          {/* Mini Navbar - Mobile Only */}
          <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-sm border-b lg:hidden">
            <div className="flex items-center justify-between px-3 h-12">
              <Link href="/" className="text-lg font-bold text-[oklch(0.3_0.12_250)]">
                <span className="text-[oklch(0.5_0.2_25)]">Capital</span>One
              </Link>
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={onClose} 
                className="shrink-0 h-10 w-10 lg:h-12 lg:w-12"
              >
                <X className="h-5 w-5 lg:h-6 lg:w-6" />
                <span className="sr-only">Close</span>
              </Button>
            </div>
          </div>

          {/* Property Header */}
          <SheetHeader className="flex items-between flex-row justify-between bg-background p-3">
            <div className="min-w-0 flex-1">
              <SheetTitle className="font-serif text-xl">{property.name}</SheetTitle>
              <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 shrink-0" />
                <span className="truncate">{property.locationName}</span>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="hidden h-10 w-10 lg:inline-flex lg:h-12 lg:w-12"
            >
              <X className="h-5 w-5 lg:h-12 lg:w-12" />
              <span className="sr-only">Close</span>
            </Button>
          </SheetHeader>

          {/* Content */}
          <div ref={contentRef} className="flex-1 overflow-y-auto">
            {/* Image Gallery */}
            <div className="relative aspect-[16/10] bg-muted">
              {property.images.length > 0 ? (
                <Image
                  src={property.images[currentImageIndex].split(' ')[0]}
                  alt={`${property.name} - Image ${currentImageIndex + 1}`}
                  fill
                  className="object-cover"
                  priority
                />
              ) : (
                <>
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/40" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Building className="h-20 w-20 text-primary-foreground/20" />
                  </div>
                </>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

              {/* Badge */}
              {property.badge && (
                <Badge
                  variant="outline"
                  className={cn(
                    'absolute left-4 top-4 border font-medium',
                    getBadgeVariant(property.badge)
                  )}
                >
                  {getBadgeLabel(property.badge)}
                </Badge>
              )}

              {/* Navigation arrows */}
              {property.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white transition-colors hover:bg-black/70"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white transition-colors hover:bg-black/70"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </>
              )}

              {/* Image Counter */}
              {property.images.length > 1 && (
                <div className="absolute bottom-3 right-3 rounded-full bg-black/60 px-3 py-1 text-sm font-medium text-white backdrop-blur-sm">
                  {currentImageIndex + 1} / {property.images.length}
                </div>
              )}
            </div>

            {/* Price Section */}
            <div className="border-b p-4">
              <div className="flex items-baseline justify-between">
                <div>
                  <span className="text-sm text-muted-foreground">Starting from</span>
                  <div className="font-serif text-2xl font-bold text-primary">
                    {formatPrice(property.priceFrom)} THB
                  </div>
                  {property.priceTo && (
                    <span className="text-sm text-muted-foreground">
                      up to {formatPrice(property.priceTo)} THB
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="capitalize">
                    {property.propertyType}
                  </Badge>
                  <Badge variant="outline" className="capitalize">
                    {property.status.replace(/_/g, ' ')}
                  </Badge>
                </div>
              </div>
            </div>

            {/* Property Facts */}
            <div className="border-b p-4">
              <h4 className="mb-3 font-semibold text-foreground">Property Facts</h4>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                <div className="flex items-center gap-2">
                  <Building className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <div className="text-sm font-medium">{property.unitsTotal || 'N/A'}</div>
                    <div className="text-xs text-muted-foreground">Total Units</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <div className="text-sm font-medium capitalize">
                      {property.locationDistrict || property.locationName}
                    </div>
                    <div className="text-xs text-muted-foreground">District</div>
                  </div>
                </div>
                {property.locationBts && (
                  <div className="flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <div className="text-sm font-medium">BTS {property.locationBts}</div>
                      <div className="text-xs text-muted-foreground">Nearest Station</div>
                    </div>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <Building className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <div className="text-sm font-medium">{property.developer}</div>
                    <div className="text-xs text-muted-foreground">Developer</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Capital One Insight */}
            {property.capitalOneInsight && (
              <div className="border-b p-4">
                <div className="flex items-start gap-3 rounded-lg bg-secondary/5 p-4">
                  <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />
                  <div>
                    <h4 className="font-semibold text-foreground">Capital One Insight</h4>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {property.capitalOneInsight}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Facilities */}
            {property.facilities.length > 0 && (
              <div className="border-b p-4">
                <h4 className="mb-3 font-semibold text-foreground">Facilities</h4>
                <div className="flex flex-wrap gap-2">
                  {property.facilities.map((facility) => (
                    <Badge key={facility} variant="outline" className="text-xs">
                      {facility}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Map */}
            <div className="p-4">
              <h4 className="mb-3 font-semibold text-foreground">Location</h4>
              <PropertyMap property={property} className="h-[200px] w-full rounded-lg" />
              <div className="mt-2 text-sm text-muted-foreground">
                {property.locationName}
                {property.locationBts && ` · BTS ${property.locationBts}`}
                {property.locationMrt && ` · MRT ${property.locationMrt}`}
              </div>
            </div>

            {/* Recommended Properties */}
            {recommendedProperties.length > 0 && (
              <div className="border-t p-4">
                <h4 className="mb-3 font-semibold text-foreground">แนะนำสำหรับคุณ</h4>
                <div className="space-y-3">
                  {recommendedProperties.map((p) => {
                    const imgUrl = p.heroImage.split(' ')[0]
                    return (
                      <button
                        key={p.id}
                        onClick={() => handleSelectRecommended(p.id)}
                        className="group flex w-full cursor-pointer items-center gap-3 rounded-lg border p-4 text-left transition-all hover:border-primary/50 hover:bg-primary/5 hover:shadow-md"
                        type="button"
                      >
                        <div className="relative aspect-[4/3] w-20 min-w-[5rem] overflow-hidden rounded-md">
                          <Image
                            src={imgUrl}
                            alt={p.name}
                            fill
                            className="object-cover transition-transform group-hover:scale-110"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="font-medium text-foreground line-clamp-1 group-hover:text-primary transition-colors">
                            {p.name}
                          </div>
                          <div className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                            <MapPin className="h-3 w-3 shrink-0" />
                            <span className="line-clamp-1">{p.locationName}</span>
                          </div>
                          <div className="mt-1 text-sm font-semibold text-primary">
                            {formatPrice(p.priceFrom)} THB
                          </div>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                      </button>
                    )
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Footer CTAs */}
          <div className="sticky bottom-0 border-t bg-background p-4">
            <div className="flex gap-3">
              {property.externalUrl && (
                <Button size="lg" asChild className="flex-1 bg-primary text-primary-foreground h-12">
                  <a href={property.externalUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Visit Project Site
                  </a>
                </Button>
              )}
              <Button size="lg" variant="outline" asChild className="flex-1 h-12">
                <a
                  href={property.contactLink || `https://line.me/ti/p/${COMPANY_INFO.lineId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className=" h-4 w-4" />
                  
                </a>
              </Button>
              <Button size="lg" variant="outline" className="h-12 w-16">
                <a href={`tel:${property.contactPhone || COMPANY_INFO.phone}`}>
                  <Phone className="h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}