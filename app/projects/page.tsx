'use client'

import { useState, useMemo, useEffect } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { ProjectFilters } from '../components/projects/project-filters'
import { ProjectCard } from '../components/projects/project-card'
import { QuickPreviewDrawer } from '../components/projects/quick-preview-drawer'
import { MOCK_PROPERTIES } from '@/lib/constants'
import type { PropertyFilters, Property } from '@/lib/types'

export default function ProjectsPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  
  const [filters, setFilters] = useState<PropertyFilters>({
    search: searchParams.get('search') || '',
  })
  
  const [selectedPropertyId, setSelectedPropertyId] = useState<string | null>(
    searchParams.get('preview') || null
  )

  // Update URL when preview changes
  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString())
    if (selectedPropertyId) {
      params.set('preview', selectedPropertyId)
    } else {
      params.delete('preview')
    }
    const newUrl = params.toString() ? `?${params.toString()}` : '/projects'
    router.replace(newUrl, { scroll: false })
  }, [selectedPropertyId, searchParams, router])

  // Filter properties based on current filters
  const filteredProperties = useMemo(() => {
    return MOCK_PROPERTIES.filter((property) => {
      // Search filter
      if (filters.search) {
        const searchLower = filters.search.toLowerCase()
        const matchesSearch =
          property.name.toLowerCase().includes(searchLower) ||
          property.locationName.toLowerCase().includes(searchLower) ||
          property.developer.toLowerCase().includes(searchLower) ||
          property.locationDistrict?.toLowerCase().includes(searchLower) ||
          property.locationStation?.toLowerCase().includes(searchLower)
        if (!matchesSearch) return false
      }

      // Property type filter
      if (filters.propertyType?.length && !filters.propertyType.includes(property.propertyType)) {
        return false
      }

      // Status filter
      if (filters.status?.length && !filters.status.includes(property.status)) {
        return false
      }

      // Location/District filter
      if (filters.location?.length) {
        const propertyDistrict = property.locationDistrict?.toLowerCase() || ''
        const matchesLocation = filters.location.some(
          (loc) =>
            propertyDistrict.includes(loc.toLowerCase()) ||
            property.locationName.toLowerCase().includes(loc.toLowerCase())
        )
        if (!matchesLocation) return false
      }

      // Price filter
      if (filters.priceMin && property.priceFrom < filters.priceMin) {
        return false
      }
      if (filters.priceMax && property.priceFrom > filters.priceMax) {
        return false
      }

      return true
    })
  }, [filters])

  const selectedProperty = useMemo(
    () => MOCK_PROPERTIES.find((p) => p.id === selectedPropertyId) || null,
    [selectedPropertyId]
  )

  const handleQuickView = (propertyId: string) => {
    setSelectedPropertyId(propertyId)
  }

  const handleCloseDrawer = () => {
    setSelectedPropertyId(null)
  }

  return (
    <div className="flex min-h-screen flex-col">
      
      {/* Page Header */}
      <div className="bg-primary py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-center font-sans text-3xl font-bold text-primary-foreground sm:text-4xl">
            Explore Our Projects
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-primary-foreground/80">
            Discover premium properties in Thailand&apos;s most sought-after locations
          </p>
        </div>
      </div>

      {/* Filters */}
      <ProjectFilters
        filters={filters}
        onFiltersChange={setFilters}
        totalResults={filteredProperties.length}
      />

      {/* Main Content */}
      <main className="flex-1 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          {filteredProperties.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProperties.map((property) => (
                <ProjectCard
                  key={property.id}
                  property={property}
                  onQuickView={() => handleQuickView(property.id)}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-muted">
                <svg
                  className="h-12 w-12 text-muted-foreground"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m5.231 13.481L15 17.25m-4.5-15H5.625c-.621 0-1.125.504-1.125 1.125v16.5c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9zm3.75 11.625a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z"
                  />
                </svg>
              </div>
              <h3 className="mt-4 font-sans text-xl font-semibold text-foreground">
                No properties found
              </h3>
              <p className="mt-2 max-w-md text-muted-foreground">
                Try adjusting your filters or search terms to find more properties.
              </p>
            </div>
          )}
        </div>
      </main>

      {/* Quick Preview Drawer */}
      <QuickPreviewDrawer
        property={selectedProperty}
        isOpen={!!selectedPropertyId}
        onClose={handleCloseDrawer}
        onSelectProperty={handleQuickView}
      />

    </div>
  )
}
