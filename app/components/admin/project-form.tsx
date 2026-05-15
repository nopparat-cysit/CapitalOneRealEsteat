'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Save, Eye, Sparkles, X, ArrowLeft } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Label } from '../ui/label'
import { Textarea } from '../ui/textarea'
import { Switch } from '../ui/switch'
import { Badge } from '../ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select'
import { Separator } from '../ui/separator'
import { ImageUpload } from './image-upload'
import { PROPERTY_TYPES, PROPERTY_STATUS, DISTRICTS, BTS_LINES, MRT_LINES, FACILITIES } from '@/lib/constants'
import type { Property } from '@/lib/types'

interface ProjectFormProps {
  initialData?: Partial<Property>
  isEditing?: boolean
}

const BADGE_OPTIONS = [
  { value: '', label: 'None' },
  { value: 'new_launch', label: 'New Launch' },
  { value: 'best_investment', label: 'Best Investment' },
  { value: 'featured', label: 'Featured' },
]

export function ProjectForm({ initialData, isEditing = false }: ProjectFormProps) {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Form state
  const [formData, setFormData] = useState<Partial<Property>>({
    name: '',
    nameTh: '',
    developer: '',
    propertyType: 'condo',
    status: 'new_launch',
    priceFrom: 0 as number,
    priceTo: undefined,
    locationName: '',
    locationDistrict: '',
    locationBts: '',
    locationMrt: '',
    latitude: 13.7563,
    longitude: 100.5018,
    unitsTotal: undefined,
    facilities: [],
    description: '',
    capitalOneInsight: '',
    externalUrl: '',
    contactPhone: '',
    contactLink: '',
    images: [],
    heroImage: '',
    badge: undefined,
    seoKeywords: [],
    seoDescription: '',
    isFeatured: false,
    ...initialData,
  })

  const [newKeyword, setNewKeyword] = useState('')

  const updateField = <K extends keyof Property>(field: K, value: Property[K]) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const toggleFacility = (facility: string) => {
    const current = formData.facilities || []
    if (current.includes(facility)) {
      updateField('facilities', current.filter((f) => f !== facility))
    } else {
      updateField('facilities', [...current, facility])
    }
  }

  const addKeyword = () => {
    if (newKeyword.trim()) {
      const current = formData.seoKeywords || []
      if (!current.includes(newKeyword.trim())) {
        updateField('seoKeywords', [...current, newKeyword.trim()])
      }
      setNewKeyword('')
    }
  }

  const removeKeyword = (keyword: string) => {
    const current = formData.seoKeywords || []
    updateField('seoKeywords', current.filter((k) => k !== keyword))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // In a real app, this would save to Supabase
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      router.push('/admin/projects')
    } catch (error) {
      console.error('Failed to save project:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
    
          <div>
            <h1 className="font-serif text-3xl font-bold text-foreground">
              {isEditing ? 'Edit Project' : 'Add New Project'}
            </h1>
            <p className="mt-1 text-muted-foreground">
              {isEditing ? 'Update property details' : 'Create a new property listing'}
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          
          <Button
            type="submit"
            disabled={isSubmitting}
            className="bg-secondary text-secondary-foreground hover:bg-secondary/90 shadow-sm"
          >
            <Save className="mr-2 h-4 w-4" />
            {isSubmitting ? 'Saving...' : 'Save Project'}
          </Button>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-4">
        <div className="space-y-6 xl:col-span-3">
          <Card className="overflow-hidden">
            <CardHeader className="bg-gradient-to-r pt-6 from-blue-500/5 to-blue-500/10 border-b">
              <CardTitle className="flex items-center gap-2 text-lg">
                <div className="rounded-lg bg-blue-500/10 p-1.5">
                  <svg className="h-4 w-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                Basic Information
              </CardTitle>
              <CardDescription>Core details about the property</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 pt-6">
              <div className=" gap-5 w-full ">
                <div className="space-y-2 w-full ">
                  <Label htmlFor="name" className="text-sm font-medium">Property Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    placeholder="e.g., The Residences at Mandarin Oriental"
                    required
                    className="bg-background w-full"
                  />
                </div>
                
              </div>

              <div className="space-y-2">
                <Label htmlFor="developer" className="text-sm font-medium">Developer *</Label>
                <Input
                  id="developer"
                  value={formData.developer}
                  onChange={(e) => updateField('developer', e.target.value)}
                  placeholder="e.g., MQDC, Sansiri, AP Thailand"
                  required
                  className="bg-background"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description" className="text-sm font-medium">Description *</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => updateField('description', e.target.value)}
                  placeholder="Describe the property, its unique features, and target audience..."
                  rows={4}
                  required
                  className="bg-background resize-none"
                />
              </div>

              <div className="grid gap-5 md:grid-cols-3">
                <div className="space-y-2 w-full">
                  <Label className="text-sm font-medium">Property Type *</Label>
                  <Select
                    value={formData.propertyType}
                    onValueChange={(value) => updateField('propertyType', value as Property['propertyType'])}
                  >
                    <SelectTrigger className="bg-background w-full">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      {PROPERTY_TYPES.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          {type.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-medium">Status *</Label>
                  <Select
                    value={formData.status}
                    onValueChange={(value) => updateField('status', value as Property['status'])}
                  >
                    <SelectTrigger className="bg-background w-full">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      {PROPERTY_STATUS.map((status) => (
                        <SelectItem key={status.value} value={status.value}>
                          {status.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-medium">Total Units</Label>
                  <Input
                    type="number"
                    value={formData.unitsTotal || ''}
                    onChange={(e) => updateField('unitsTotal', e.target.value ? parseInt(e.target.value) : undefined)}
                    placeholder="e.g., 250"
                    className="bg-background"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-green-500/5 to-green-500/10 border-b">
              <CardTitle className="flex items-center pt-6 gap-2 text-lg">
                <div className="rounded-lg bg-green-500/10 p-1.5">
                  <svg className="h-4 w-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                Pricing
              </CardTitle>
              <CardDescription>Set the price range for this property</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid gap-5 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="priceFrom" className="text-sm font-medium">Starting Price (THB) *</Label>
                  <Input
                    id="priceFrom"
                    type="number"
                    value={formData.priceFrom || ''}
                    onChange={(e) => updateField('priceFrom', parseInt(e.target.value) || 0)}
                    placeholder="e.g., 5000000"
                    required
                    className="bg-background"
                  />
                  {formData.priceFrom > 0 && (
                    <p className="text-sm font-medium text-green-600">
                      {(formData.priceFrom / 1000000).toFixed(1)}M THB
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="priceTo" className="text-sm font-medium">Maximum Price (THB)</Label>
                  <Input
                    id="priceTo"
                    type="number"
                    value={formData.priceTo || ''}
                    onChange={(e) => updateField('priceTo', e.target.value ? parseInt(e.target.value) : undefined)}
                    placeholder="e.g., 25000000"
                    className="bg-background"
                  />
                  {formData.priceTo && formData.priceTo > 0 && (
                    <p className="text-sm font-medium text-green-600">
                      {(formData.priceTo / 1000000).toFixed(1)}M THB
                    </p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-purple-500/5 to-purple-500/10 border-b">
              <CardTitle className="flex pt-6 items-center gap-2 text-lg">
                <div className="rounded-lg bg-purple-500/10 p-1.5">
                  <svg className="h-4 w-4 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                Location
              </CardTitle>
              <CardDescription>Property location and nearby transit options</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 pt-6">
              <div className="grid gap-5 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="locationName" className="text-sm font-medium">Location / Address *</Label>
                  <Input
                    id="locationName"
                    value={formData.locationName}
                    onChange={(e) => updateField('locationName', e.target.value)}
                    placeholder="e.g., Sukhumvit Soi 24"
                    required
                    className="bg-background"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-medium">District</Label>
                  <Select
                    value={formData.locationDistrict || ''}
                    onValueChange={(value) => updateField('locationDistrict', value)}
                  >
                    <SelectTrigger className="bg-background w-full">
                      <SelectValue placeholder="Select district" />
                    </SelectTrigger>
                    <SelectContent>
                      {DISTRICTS.map((district) => (
                        <SelectItem key={district.value} value={district.value}>
                          {district.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="locationBts" className="text-sm font-medium">Nearest BTS Station</Label>
                  <Input
                    id="locationBts"
                    value={formData.locationBts || ''}
                    onChange={(e) => updateField('locationBts', e.target.value)}
                    placeholder="e.g., Phrom Phong"
                    className="bg-background"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="locationMrt" className="text-sm font-medium">Nearest MRT Station</Label>
                  <Input
                    id="locationMrt"
                    value={formData.locationMrt || ''}
                    onChange={(e) => updateField('locationMrt', e.target.value)}
                    placeholder="e.g., Sukhumvit"
                    className="bg-background"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-orange-500/5 to-orange-500/10 border-b">
              <CardTitle className="flex pt-6 items-center gap-2 text-lg">
                <div className="rounded-lg bg-orange-500/10 p-1.5">
                  <svg className="h-4 w-4 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                  </svg>
                </div>
                Facilities
              </CardTitle>
              <CardDescription>Select all available facilities at this property</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="flex flex-wrap gap-2">
                {FACILITIES.map((facility) => {
                  const isSelected = formData.facilities?.includes(facility)
                  return (
                    <button
                      key={facility}
                      type="button"
                      onClick={() => toggleFacility(facility)}
                      className={`rounded-full border px-4 py-2 text-sm font-medium transition-all ${
                        isSelected
                          ? 'border-secondary bg-secondary text-secondary-foreground shadow-sm'
                          : 'border-input bg-background hover:bg-muted'
                      }`}
                    >
                      {facility}
                    </button>
                  )
                })}
              </div>
              {formData.facilities && formData.facilities.length > 0 && (
                <p className="mt-4 text-sm font-medium text-muted-foreground">
                  {formData.facilities.length} facilities selected
                </p>
              )}
            </CardContent>
          </Card>

          <Card className="overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-rose-500/5 to-rose-500/10 border-b">
              <CardTitle className="flex items-center pt-6 gap-2 text-lg">
                <div className="rounded-lg bg-rose-500/10 p-1.5">
                  <svg className="h-4 w-4 text-rose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                Media
              </CardTitle>
              <CardDescription>Upload property images. The hero image will be displayed prominently.</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <ImageUpload
                images={formData.images || []}
                heroImage={formData.heroImage || ''}
                onImagesChange={(images) => updateField('images', images)}
                onHeroImageChange={(heroImage) => updateField('heroImage', heroImage)}
              />
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-amber-500/5 to-amber-500/10 border-b">
              <CardTitle className="flex pt-6 items-center gap-2 text-lg">
                <div className="rounded-lg bg-amber-500/10 p-1.5">
                  <Sparkles className="h-4 w-4 text-amber-600" />
                </div>
                Capital One Insight
              </CardTitle>
              <CardDescription>Expert analysis to help buyers make decisions</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <Textarea
                value={formData.capitalOneInsight || ''}
                onChange={(e) => updateField('capitalOneInsight', e.target.value)}
                placeholder="Share your professional insight about this property's investment potential, location advantages, or unique selling points..."
                rows={5}
                className="bg-background resize-none"
              />
            </CardContent>
          </Card>

          <Card className="overflow-hidden">
            <CardHeader className="bg-gradient-to-r pt-6 from-cyan-500/5 to-cyan-500/10 border-b">
              <CardTitle className="text-lg">Display Options</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 p-6">
              <div className="space-y-2">
                <Label className="text-sm font-medium">Badge</Label>
                <Select
                  value={formData.badge || ''}
                  onValueChange={(value) => updateField('badge', value as Property['badge'] || undefined)}
                >
                  <SelectTrigger className="bg-background">
                    <SelectValue placeholder="No badge" />
                  </SelectTrigger>
                  <SelectContent>
                    {BADGE_OPTIONS.map((option) => (
                      <SelectItem key={option.value} value={option.value || 'none'}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between rounded-lg bg-muted/50 p-4">
                <div className="space-y-1">
                  <Label className="text-sm font-medium">Featured on Homepage</Label>
                  <p className="text-xs text-muted-foreground">
                    Display in the featured projects section
                  </p>
                </div>
                <Switch
                  checked={formData.isFeatured}
                  onCheckedChange={(checked: boolean) => updateField('isFeatured', checked)}
                />
              </div>
            </CardContent>
          </Card>

          <Card className="overflow-hidden">
            <CardHeader className="bg-gradient-to-r pt-6 from-teal-500/5 to-teal-500/10 border-b">
              <CardTitle className="text-lg">External Link</CardTitle>
              <CardDescription>Link to the developer&apos;s official project page</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <Input
                type="url"
                value={formData.externalUrl || ''}
                onChange={(e) => updateField('externalUrl', e.target.value)}
                placeholder="https://developer.com/project"
                className="bg-background"
              />
            </CardContent>
          </Card>

          <Card className="overflow-hidden">
            <CardHeader className="bg-gradient-to-r pt-6 from-rose-500/5 to-rose-500/10 border-b">
              <CardTitle className="flex items-center gap-2 text-lg">
                <div className="rounded-lg bg-rose-500/10 p-1.5">
                  <svg className="h-4 w-4 text-rose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                Contact
              </CardTitle>
              <CardDescription>Contact information for this property</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5 pt-6">
              <div className="space-y-2">
                <Label htmlFor="contactPhone" className="text-sm font-medium">Phone Number</Label>
                <Input
                  id="contactPhone"
                  value={formData.contactPhone || ''}
                  onChange={(e) => updateField('contactPhone', e.target.value)}
                  placeholder="e.g., 089-123-4567"
                  className="bg-background"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contactLink" className="text-sm font-medium">Contact Link</Label>
                <Input
                  id="contactLink"
                  type="url"
                  value={formData.contactLink || ''}
                  onChange={(e) => updateField('contactLink', e.target.value)}
                  placeholder="e.g., https://line.me/th/xxxxx or https://wa.me/xxxxx"
                  className="bg-background"
                />
              </div>
            </CardContent>
          </Card>

          <Card className="overflow-hidden">
            <CardHeader className="bg-gradient-to-r pt-6 from-indigo-500/5 to-indigo-500/10 border-b">
              <CardTitle className="text-lg">SEO Settings</CardTitle>
              <CardDescription>Optimize for search engines</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 pt-6">
              <div className="space-y-2">
                <Label className="text-sm font-medium">SEO Description</Label>
                <Textarea
                  value={formData.seoDescription || ''}
                  onChange={(e) => updateField('seoDescription', e.target.value)}
                  placeholder="Brief description for search results..."
                  rows={3}
                  className="bg-background resize-none"
                />
                <p className="text-xs text-muted-foreground">
                  {formData.seoDescription?.length || 0}/160 characters
                </p>
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium">Keywords</Label>
                <div className="flex gap-2">
                  <Input
                    value={newKeyword}
                    onChange={(e) => setNewKeyword(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addKeyword())}
                    placeholder="Add keyword..."
                    className="bg-background"
                  />
                  <Button type="button" variant="outline" onClick={addKeyword} className="shrink-0">
                    Add
                  </Button>
                </div>
                {formData.seoKeywords && formData.seoKeywords.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-3">
                    {formData.seoKeywords.map((keyword) => (
                      <Badge key={keyword} variant="secondary" className="gap-1.5 px-3 py-1">
                        {keyword}
                        <button
                          type="button"
                          onClick={() => removeKeyword(keyword)}
                          className="ml-0.5 hover:text-destructive"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </form>
  )
}
