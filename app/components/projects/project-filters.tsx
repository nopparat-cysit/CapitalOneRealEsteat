'use client'

import { useCallback } from 'react'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { Badge } from '../ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '../ui/sheet'
import { Slider } from '../ui/slider'
import { PROPERTY_TYPES, PROPERTY_STATUS, DISTRICTS, PRICE_RANGES } from '@/lib/constants'
import type { PropertyFilters } from '@/lib/types'

interface ProjectFiltersProps {
  filters: PropertyFilters
  onFiltersChange: (filters: PropertyFilters) => void
  totalResults: number
}

function formatPrice(value: number): string {
  if (value >= 1000000) {
    return `${(value / 1000000).toFixed(0)}M`
  }
  return `${(value / 1000).toFixed(0)}K`
}

interface FilterPanelContentProps {
  filters: PropertyFilters
  onFiltersChange: (filters: PropertyFilters) => void
  activeFiltersCount: number
  clearFilters: () => void
}

function FilterPanelContent({ filters, onFiltersChange, activeFiltersCount, clearFilters }: FilterPanelContentProps) {
  return (
    <div className="space-y-6">
      <div>
        <label className="mb-2 block text-sm font-medium text-foreground">Property Type</label>
        <Select
          value={filters.propertyType?.[0] || ''}
          onValueChange={(value) =>
            onFiltersChange({ ...filters, propertyType: value ? [value] : undefined })
          }
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="All types" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            {PROPERTY_TYPES.map((type) => (
              <SelectItem key={type.value} value={type.value}>
                {type.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-foreground">Status</label>
        <Select
          value={filters.status?.[0] || ''}
          onValueChange={(value) =>
            onFiltersChange({ ...filters, status: value ? [value] : undefined })
          }
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Any status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Any Status</SelectItem>
            {PROPERTY_STATUS.map((status) => (
              <SelectItem key={status.value} value={status.value}>
                {status.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-foreground">Location</label>
        <Select
          value={filters.location?.[0] || ''}
          onValueChange={(value) =>
            onFiltersChange({ ...filters, location: value ? [value] : undefined })
          }
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="All locations" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Locations</SelectItem>
            {DISTRICTS.map((district) => (
              <SelectItem key={district.value} value={district.value}>
                {district.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-foreground">Price Range</label>
        <div className="px-2">
          <Slider
            value={[filters.priceMin || 0, filters.priceMax || 100000000]}
            min={0}
            max={100000000}
            step={1000000}
            onValueChange={([min, max]) =>
              onFiltersChange({ ...filters, priceMin: min, priceMax: max })
            }
          />
          <div className="mt-2 flex items-center justify-between text-sm text-muted-foreground">
            <span>{formatPrice(filters.priceMin || 0)} THB</span>
            <span>{formatPrice(filters.priceMax || 100000000)} THB</span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {PRICE_RANGES.slice(0, 4).map((range) => (
          <button
            key={range.label}
            onClick={() =>
              onFiltersChange({
                ...filters,
                priceMin: range.min,
                priceMax: range.max ?? 100000000,
              })
            }
            className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground transition-colors hover:border-primary hover:text-primary"
          >
            {range.label}
          </button>
        ))}
      </div>

      {activeFiltersCount > 0 && (
        <Button variant="outline" onClick={clearFilters} className="w-full">
          Clear All Filters
        </Button>
      )}
    </div>
  )
}

export function ProjectFilters({ filters, onFiltersChange, totalResults }: ProjectFiltersProps) {
  const activeFiltersCount = [
    filters.propertyType?.length,
    filters.status?.length,
    filters.location?.length,
    filters.priceMin || filters.priceMax,
  ].filter(Boolean).length

  const clearFilters = useCallback(() => {
    onFiltersChange({ search: filters.search })
  }, [filters.search, onFiltersChange])

  return (
    <div className="sticky top-16 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-1 items-center gap-4">
            <div className="relative flex-1 sm:max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search projects..."
                value={filters.search || ''}
                onChange={(e) => onFiltersChange({ ...filters, search: e.target.value })}
                className="pl-9"
              />
            </div>
            <span className="hidden text-sm text-muted-foreground sm:block">
              {totalResults} {totalResults === 1 ? 'project' : 'projects'} found
            </span>
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <Select
              value={filters.propertyType?.[0] || ''}
              onValueChange={(value) =>
                onFiltersChange({ ...filters, propertyType: value && value !== 'all' ? [value] : undefined })
              }
            >
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                {PROPERTY_TYPES.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={filters.status?.[0] || ''}
              onValueChange={(value) =>
                onFiltersChange({ ...filters, status: value && value !== 'all' ? [value] : undefined })
              }
            >
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Any Status</SelectItem>
                {PROPERTY_STATUS.map((status) => (
                  <SelectItem key={status.value} value={status.value}>
                    {status.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={filters.location?.[0] || ''}
              onValueChange={(value) =>
                onFiltersChange({ ...filters, location: value && value !== 'all' ? [value] : undefined })
              }
            >
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Locations</SelectItem>
                {DISTRICTS.map((district) => (
                  <SelectItem key={district.value} value={district.value}>
                    {district.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {activeFiltersCount > 0 && (
              <Button variant="ghost" size="sm" onClick={clearFilters}>
                <X className="mr-1 h-4 w-4" />
                Clear
              </Button>
            )}
          </div>

          <Sheet>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="outline" className="relative">
                <SlidersHorizontal className="mr-2 h-4 w-4" />
                Filters
                {activeFiltersCount > 0 && (
                  <Badge
                    variant="secondary"
                    className="ml-2 h-5 w-5 rounded-full bg-primary p-0 text-xs text-primary-foreground"
                  >
                    {activeFiltersCount}
                  </Badge>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent side="bottom" className="h-[85vh] rounded-t-xl">
              <SheetHeader>
                <SheetTitle>Filter Projects</SheetTitle>
              </SheetHeader>
              <div className="mt-4 overflow-y-auto pb-8">
                <FilterPanelContent
                  filters={filters}
                  onFiltersChange={onFiltersChange}
                  activeFiltersCount={activeFiltersCount}
                  clearFilters={clearFilters}
                />
              </div>
            </SheetContent>
          </Sheet>
        </div>

        <div className="mt-2 text-sm text-muted-foreground sm:hidden">
          {totalResults} {totalResults === 1 ? 'project' : 'projects'} found
        </div>
      </div>
    </div>
  )
}