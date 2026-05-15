'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Building, Plus, Search, Edit, Trash2, Eye, Star, MoreHorizontal } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui//card'
import { Button } from '@/app/components/ui/button'
import { Input } from '@/app/components/ui/input'
import { Badge } from '@/app/components/ui/badge'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/app/components/ui/dropdown-menu'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/app/components/ui/table'
import { QuickPreviewDrawer } from '@/app/components/projects/quick-preview-drawer'
import { MOCK_PROPERTIES } from '@/lib/constants'
import type { Property } from '@/lib/types'

function formatPrice(price: number): string {
  if (price >= 1000000) {
    return `${(price / 1000000).toFixed(1)}M`
  }
  return `${(price / 1000).toFixed(0)}K`
}

function getStatusBadge(status: string) {
  switch (status) {
    case 'new_launch':
      return <Badge variant="default" className="bg-green-500">New Launch</Badge>
    case 'under_construction':
      return <Badge variant="secondary">Under Construction</Badge>
    case 'ready_to_move':
      return <Badge variant="outline">Ready to Move</Badge>
    default:
      return null
  }
}

export default function ProjectsListPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null)
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)

  const filteredProperties = MOCK_PROPERTIES.filter(
    (property) =>
      property.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      property.locationName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      property.developer.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="w-full space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-sans text-3xl font-bold text-foreground">All Projects</h1>
          <p className="mt-1 text-muted-foreground">
            Manage your property listings ({MOCK_PROPERTIES.length} total)
          </p>
        </div>
        <Button asChild className="bg-secondary text-secondary-foreground hover:bg-secondary/90 shadow-sm">
          <Link href="/admin/projects/new">
            <Plus className="mr-2 h-4 w-4" />
            Add New Project
          </Link>
        </Button>
      </div>

      {/* Search and Filters */}
      <Card className="w-full border-dashed">
        <CardContent className="pt-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by name, location, or developer..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-background"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Projects Table */}
      <Card className="w-full overflow-hidden">
        <CardContent className="p-0">
          <div className="w-full overflow-x-auto">
            <Table className="w-full">
              <TableHeader>
                <TableRow className="bg-muted/50 hover:bg-muted/50">
                  <TableHead className="w-[300px] font-semibold">Property</TableHead>
                  <TableHead className="font-semibold">Location</TableHead>
                  <TableHead className="font-semibold">Price</TableHead>
                  <TableHead className="font-semibold">Status</TableHead>
                  <TableHead className="font-semibold">Type</TableHead>
                  <TableHead className="text-center font-semibold">Featured</TableHead>
                  <TableHead className="w-[100px] font-semibold">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredProperties.map((property) => (
                  <TableRow key={property.id} className="hover:bg-muted/30">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        {property.heroImage ? (
                          <img 
                            src={property.heroImage} 
                            alt={property.name}
                            className="h-16 w-24 shrink-0 rounded-lg object-cover"
                          />
                        ) : (
                          <div className="flex h-16 w-24 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-primary/20 to-primary/40 shadow-sm">
                            <Building className="h-6 w-6 text-primary" />
                          </div>
                        )}
                        <div>
                          <div className="font-medium">{property.name}</div>
                          <div className="text-xs text-muted-foreground">{property.developer}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm font-medium">{property.locationName}</div>
                      {property.locationStation && (
                        <div className="text-xs text-muted-foreground">{property.locationStation}</div>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="font-semibold">{formatPrice(property.priceFrom)} THB</div>
                      {property.priceTo && (
                        <div className="text-xs text-muted-foreground">
                          up to {formatPrice(property.priceTo)}
                        </div>
                      )}
                    </TableCell>
                    <TableCell>{getStatusBadge(property.status)}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="capitalize font-medium">
                        {property.propertyType}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      {property.isFeatured ? (
                        <div className="inline-flex items-center justify-center rounded-full bg-amber-100 px-2 py-1">
                          <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                        </div>
                      ) : (
                        <span className="text-xs text-muted-foreground">-</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="hover:bg-primary/10">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-40">
                          <DropdownMenuItem 
                            className="cursor-pointer"
                            onClick={() => {
                              setSelectedProperty(property)
                              setIsPreviewOpen(true)
                            }}
                          >
                            <Eye className="mr-2 h-4 w-4" />
                            Preview
                          </DropdownMenuItem>
                          <DropdownMenuItem asChild className="cursor-pointer">
                            <Link href={`/admin/projects/${property.id}`}>
                              <Edit className="mr-2 h-4 w-4" />
                              Edit
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-destructive cursor-pointer">
                            <Trash2 className="text-red-600 mr-2 h-4 w-4 hover:text-white" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {filteredProperties.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="rounded-full bg-muted p-4">
                <Building className="h-10 w-10 text-muted-foreground" />
              </div>
              <h3 className="mt-4 font-semibold text-lg">No properties found</h3>
              <p className="mt-1 text-sm text-muted-foreground max-w-sm">
                Try adjusting your search or add a new project
              </p>
              <Button asChild className="mt-6" variant="outline">
                <Link href="/admin/projects/new">
                  <Plus className="mr-2 h-4 w-4" />
                  Add New Project
                </Link>
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {selectedProperty && (
        <QuickPreviewDrawer
          property={selectedProperty}
          isOpen={isPreviewOpen}
          onClose={() => setIsPreviewOpen(false)}
          onSelectProperty={(id) => {
            const prop = MOCK_PROPERTIES.find(p => p.id === id)
            if (prop) {
              setSelectedProperty(prop)
            }
          }}
        />
      )}
    </div>
  )
}