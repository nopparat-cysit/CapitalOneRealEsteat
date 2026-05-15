'use client'

import { useCallback, useState } from 'react'
import { Upload, X, Image as ImageIcon, GripVertical, Star } from 'lucide-react'
import { Button } from '../ui/button'
import { cn } from '@/lib/utils'

interface ImageUploadProps {
  images: string[]
  heroImage: string
  onImagesChange: (images: string[]) => void
  onHeroImageChange: (heroImage: string) => void
  className?: string
}

export function ImageUpload({
  images,
  heroImage,
  onImagesChange,
  onHeroImageChange,
  className,
}: ImageUploadProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null)

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragging(false)

      const files = Array.from(e.dataTransfer.files).filter((file) =>
        file.type.startsWith('image/')
      )

      if (files.length > 0) {
        // In a real app, you'd upload to Vercel Blob here
        // For demo, we'll use placeholder URLs
        const newImages = files.map(
          (_, index) => `/images/uploads/property-${Date.now()}-${index}.jpg`
        )
        onImagesChange([...images, ...newImages])

        // Set first image as hero if none set
        if (!heroImage && newImages.length > 0) {
          onHeroImageChange(newImages[0])
        }
      }
    },
    [images, heroImage, onImagesChange, onHeroImageChange]
  )

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []).filter((file) =>
      file.type.startsWith('image/')
    )

    if (files.length > 0) {
      const newImages = files.map(
        (_, index) => `/images/uploads/property-${Date.now()}-${index}.jpg`
      )
      onImagesChange([...images, ...newImages])

      if (!heroImage && newImages.length > 0) {
        onHeroImageChange(newImages[0])
      }
    }
  }

  const removeImage = (index: number) => {
    const imageToRemove = images[index]
    const newImages = images.filter((_, i) => i !== index)
    onImagesChange(newImages)

    // If removing hero image, set first remaining as hero
    if (heroImage === imageToRemove && newImages.length > 0) {
      onHeroImageChange(newImages[0])
    } else if (newImages.length === 0) {
      onHeroImageChange('')
    }
  }

  const setAsHero = (image: string) => {
    onHeroImageChange(image)
  }

  const handleDragStart = (index: number) => {
    setDraggedIndex(index)
  }

  const handleDragEnd = () => {
    setDraggedIndex(null)
  }

  const handleDragOverImage = (e: React.DragEvent, targetIndex: number) => {
    e.preventDefault()
    if (draggedIndex === null || draggedIndex === targetIndex) return

    const newImages = [...images]
    const [draggedImage] = newImages.splice(draggedIndex, 1)
    newImages.splice(targetIndex, 0, draggedImage)
    onImagesChange(newImages)
    setDraggedIndex(targetIndex)
  }

  return (
    <div className={cn('space-y-4', className)}>
      {/* Drop Zone */}
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={cn(
          'flex flex-col items-center justify-center rounded-lg border-2 border-dashed p-8 transition-colors',
          isDragging
            ? 'border-secondary bg-secondary/5'
            : 'border-muted-foreground/25 hover:border-muted-foreground/50'
        )}
      >
        <Upload className="h-10 w-10 text-muted-foreground" />
        <p className="mt-4 text-center text-sm font-medium">
          Drag and drop images here, or click to browse
        </p>
        <p className="mt-1 text-center text-xs text-muted-foreground">
          Supports JPG, PNG, WebP. Max 10MB per file.
        </p>
        <label htmlFor="image-upload">
          <Button type="button" variant="outline" className="mt-4" asChild>
            <span>Browse Files</span>
          </Button>
        </label>
        <input
          id="image-upload"
          type="file"
          accept="image/*"
          multiple
          onChange={handleFileSelect}
          className="hidden"
        />
      </div>

      {/* Image Grid */}
      {images.length > 0 && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {images.map((image, index) => (
            <div
              key={image}
              draggable
              onDragStart={() => handleDragStart(index)}
              onDragEnd={handleDragEnd}
              onDragOver={(e) => handleDragOverImage(e, index)}
              className={cn(
                'group relative aspect-[4/3] cursor-move overflow-hidden rounded-lg border bg-muted transition-all',
                draggedIndex === index && 'opacity-50',
                heroImage === image && 'ring-2 ring-secondary ring-offset-2'
              )}
            >
              {image.startsWith('http') || image.startsWith('/images') ? (
                <img 
                  src={image} 
                  alt={`Property ${index + 1}`}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/20 to-primary/40">
                  <ImageIcon className="h-8 w-8 text-primary/30" />
                </div>
              )}

              {/* Hero Badge */}
              {heroImage === image && (
                <div className="absolute left-2 top-2 flex items-center gap-1 rounded bg-secondary px-2 py-1 text-xs font-medium text-secondary-foreground">
                  <Star className="h-3 w-3 fill-current" />
                  Hero
                </div>
              )}

              {/* Drag Handle */}
              <div className="absolute left-2 top-1/2 -translate-y-1/2 rounded bg-black/50 p-1 opacity-0 transition-opacity group-hover:opacity-100">
                <GripVertical className="h-4 w-4 text-white" />
              </div>

              {/* Actions */}
              <div className="absolute inset-x-0 bottom-0 flex justify-between bg-gradient-to-t from-black/80 to-transparent p-2 opacity-0 transition-opacity group-hover:opacity-100">
                {heroImage !== image && (
                  <Button
                    type="button"
                    size="sm"
                    variant="secondary"
                    className="h-7 text-xs"
                    onClick={() => setAsHero(image)}
                  >
                    Set as Hero
                  </Button>
                )}
                <Button
                  type="button"
                  size="icon"
                  variant="destructive"
                  className="ml-auto h-7 w-7"
                  onClick={() => removeImage(index)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {images.length > 0 && (
        <p className="text-xs text-muted-foreground">
          Drag images to reorder. The hero image will be displayed prominently in property cards and previews.
        </p>
      )}
    </div>
  )
}
