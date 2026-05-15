'use client'

import { Menu } from 'lucide-react'
import { Button } from '../components/ui/button'
import { Sheet, SheetContent, SheetTrigger } from '../components/ui/sheet'
import { AdminSidebar } from '../components/admin/sidebar'
import { useState } from 'react'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-muted/30">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 bg-primary lg:block">
        <AdminSidebar />
      </aside>

      <div className="fixed left-0 right-0 top-0 z-50 flex h-16 items-center justify-between border-b bg-primary px-4 lg:hidden">
        <Button variant="ghost" size="icon" className="text-primary-foreground" asChild>
          <a href="/admin/projects">Admin</a>
        </Button>
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="text-primary-foreground">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-64 bg-primary p-0">
            <AdminSidebar />
          </SheetContent>
        </Sheet>
      </div>

      <main className="flex-1 pt-16 lg:pt-0">
        <div className="container mx-auto p-6 lg:p-8">
          {children}
        </div>
      </main>
    </div>
  )
}
