import { notFound } from 'next/navigation'
import { ProjectForm } from '@/app/components/admin/project-form'
import { MOCK_PROPERTIES } from '@/lib/constants'

interface EditProjectPageProps {
  params: Promise<{ id: string }>
}

export default async function EditProjectPage({ params }: EditProjectPageProps) {
  const { id } = await params
  
  // Find the property by ID
  const property = MOCK_PROPERTIES.find((p) => p.id === id)

  if (!property) {
    notFound()
  }

  return <ProjectForm initialData={property} isEditing />
}
