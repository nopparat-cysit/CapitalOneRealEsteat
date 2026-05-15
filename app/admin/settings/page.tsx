'use client'

import { useState } from 'react'
import { Save, Phone, Globe } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card'
import { Button } from '@/app/components/ui/button'
import { Input } from '@/app/components/ui/input'
import { Label } from '@/app/components/ui/label'
import { COMPANY_INFO } from '@/lib/constants'

export default function SettingsPage() {
  const [isSaving, setIsSaving] = useState(false)
  const [companyInfo, setCompanyInfo] = useState(COMPANY_INFO)

  const handleSave = async () => {
    setIsSaving(true)
    // In a real app, save to database
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsSaving(false)
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-3xl font-bold text-foreground">Settings</h1>
          <p className="mt-1 text-muted-foreground">
            Manage your contact and social media
          </p>
        </div>
        <Button
          onClick={handleSave}
          disabled={isSaving}
          className="bg-secondary text-secondary-foreground hover:bg-secondary/90 shadow-sm"
        >
          <Save className="mr-2 h-4 w-4" />
          {isSaving ? 'Saving...' : 'Save Changes'}
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="overflow-hidden">
          <CardHeader className="bg-gradient-to-r pt-6 from-green-500/5 to-green-500/10 border-b">
            <CardTitle className="flex items-center gap-2 text-lg">
              <div className="rounded-lg bg-green-500/10 p-1.5">
                <Phone className="h-4 w-4 text-green-600" />
              </div>
              Contact Information
            </CardTitle>
            <CardDescription>
              How customers can reach you
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6 space-y-5">
            <div className="space-y-2">
              <Label htmlFor="phone" className="text-sm font-medium">Phone Number</Label>
              <Input
                id="phone"
                value={companyInfo.phone}
                onChange={(e) => setCompanyInfo({ ...companyInfo, phone: e.target.value })}
                className="bg-background"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium">Email Address</Label>
              <Input
                id="email"
                type="email"
                value={companyInfo.email}
                onChange={(e) => setCompanyInfo({ ...companyInfo, email: e.target.value })}
                className="bg-background"
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="lineId" className="text-sm font-medium">Line ID</Label>
                <Input
                  id="lineId"
                  value={companyInfo.lineId}
                  onChange={(e) => setCompanyInfo({ ...companyInfo, lineId: e.target.value })}
                  className="bg-background"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="whatsapp" className="text-sm font-medium">WhatsApp</Label>
                <Input
                  id="whatsapp"
                  value={companyInfo.whatsapp}
                  onChange={(e) => setCompanyInfo({ ...companyInfo, whatsapp: e.target.value })}
                  className="bg-background"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="overflow-hidden">
          <CardHeader className="bg-gradient-to-r pt-6 from-violet-500/5 to-violet-500/10 border-b">
            <CardTitle className="flex items-center gap-2 text-lg">
              <div className="rounded-lg bg-violet-500/10 p-1.5">
                <Globe className="h-4 w-4 text-violet-600" />
              </div>
              Social Media
            </CardTitle>
            <CardDescription>
              Your social media profiles
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6 space-y-5">
            <div className="space-y-2">
              <Label htmlFor="facebook" className="text-sm font-medium">Facebook</Label>
              <Input
                id="facebook"
                type="url"
                value={companyInfo.social.facebook}
                onChange={(e) =>
                  setCompanyInfo({
                    ...companyInfo,
                    social: { ...companyInfo.social, facebook: e.target.value },
                  })
                }
                className="bg-background"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="instagram" className="text-sm font-medium">Instagram</Label>
              <Input
                id="instagram"
                type="url"
                value={companyInfo.social.instagram}
                onChange={(e) =>
                  setCompanyInfo({
                    ...companyInfo,
                    social: { ...companyInfo.social, instagram: e.target.value },
                  })
                }
                className="bg-background"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="linkedin" className="text-sm font-medium">LinkedIn</Label>
              <Input
                id="linkedin"
                type="url"
                value={companyInfo.social.linkedin}
                onChange={(e) =>
                  setCompanyInfo({
                    ...companyInfo,
                    social: { ...companyInfo.social, linkedin: e.target.value },
                  })
                }
                className="bg-background"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="youtube" className="text-sm font-medium">YouTube</Label>
              <Input
                id="youtube"
                type="url"
                value={companyInfo.social.youtube}
                onChange={(e) =>
                  setCompanyInfo({
                    ...companyInfo,
                    social: { ...companyInfo.social, youtube: e.target.value },
                  })
                }
                className="bg-background"
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
