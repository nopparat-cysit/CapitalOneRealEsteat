'use client'

import { useEffect, useRef, useState } from 'react'
import { MapPin } from 'lucide-react'
import type { Property } from '@/lib/types'

interface PropertyMapProps {
  property: Property
  className?: string
}

export function PropertyMap({ property, className }: PropertyMapProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  useEffect(() => {
    if (!isClient || !mapRef.current) return

    // Dynamically import Leaflet to avoid SSR issues
    const initMap = async () => {
      const L = (await import('leaflet')).default
      await import('leaflet/dist/leaflet.css')

      // Check if map is already initialized
      if (mapRef.current && !(mapRef.current as HTMLDivElement & { _leaflet_id?: number })._leaflet_id) {
        const map = L.map(mapRef.current).setView(
          [property.latitude, property.longitude],
          15
        )

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '&copy; OpenStreetMap contributors',
        }).addTo(map)

        // Custom marker icon
        const customIcon = L.divIcon({
          className: 'custom-marker',
          html: `<div style="
            background-color: oklch(0.72 0.12 85);
            width: 36px;
            height: 36px;
            border-radius: 50% 50% 50% 0;
            transform: rotate(-45deg);
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 2px 8px rgba(0,0,0,0.3);
          ">
            <svg style="transform: rotate(45deg); width: 18px; height: 18px; color: oklch(0.25 0.05 260);" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M3 21h18"/>
              <path d="M9 8h1"/>
              <path d="M9 12h1"/>
              <path d="M9 16h1"/>
              <path d="M14 8h1"/>
              <path d="M14 12h1"/>
              <path d="M14 16h1"/>
              <path d="M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16"/>
            </svg>
          </div>`,
          iconSize: [36, 36],
          iconAnchor: [18, 36],
          popupAnchor: [0, -36],
        })

        L.marker([property.latitude, property.longitude], { icon: customIcon })
          .addTo(map)
          .bindPopup(`
            <div style="font-family: system-ui; min-width: 150px;">
              <strong style="font-size: 14px;">${property.name}</strong>
              <p style="font-size: 12px; color: #666; margin: 4px 0 0 0;">${property.locationName}</p>
            </div>
          `)

        // Cleanup on unmount
        return () => {
          map.remove()
        }
      }
    }

    initMap()
  }, [isClient, property.latitude, property.longitude, property.name, property.locationName])

  if (!isClient) {
    return (
      <div className={`flex items-center justify-center bg-muted ${className}`}>
        <div className="flex flex-col items-center gap-2 text-muted-foreground">
          <MapPin className="h-8 w-8" />
          <span className="text-sm">Loading map...</span>
        </div>
      </div>
    )
  }

  return <div ref={mapRef} className={className} />
}
