export interface Property {
  id: string
  name: string
  nameTh?: string
  developer: string
  propertyType: 'condo' | 'house' | 'villa' | 'townhouse'
  status: 'new_launch' | 'under_construction' | 'ready_to_move'
  priceFrom: number
  priceTo?: number
  locationName: string
  locationDistrict?: string
  locationBts?: string
  locationMrt?: string
  latitude: number
  longitude: number
  unitsTotal?: number
  facilities: string[]
  description: string
  capitalOneInsight?: string
  externalUrl?: string
  contactPhone?: string
  contactLink?: string
  images: string[]
  heroImage: string
  badge?: 'new_launch' | 'best_investment' | 'featured'
  seoKeywords?: string[]
  seoDescription?: string
  isFeatured: boolean
  createdAt: string
  updatedAt: string
}

export interface PropertyFilters {
  search?: string
  propertyType?: string[]
  status?: string[]
  priceMin?: number
  priceMax?: number
  location?: string[]
  btsLine?: string[]
  mrtLine?: string[]
}

export interface ContactFormData {
  name: string
  email: string
  phone?: string
  department: 'sales' | 'rental' | 'consultancy' | 'management' | 'legal' | 'general'
  message: string
  preferredContact: 'email' | 'phone' | 'line' | 'whatsapp'
}

export interface NavItem {
  label: string
  href: string
  children?: NavItem[]
}

export interface ServicePillar {
  id: string
  title: string
  titleTh: string
  description: string
  icon: string
}
