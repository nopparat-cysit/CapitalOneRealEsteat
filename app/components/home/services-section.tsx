import { Building, Key, BarChart3, Settings, Shield } from 'lucide-react'
import { Card, CardContent } from '../ui/card'
import { SERVICE_PILLARS } from '@/lib/constants'

const iconMap: Record<string, React.ElementType> = {
  building: Building,
  key: Key,
  chart: BarChart3,
  settings: Settings,
  shield: Shield,
}

export function ServicesSection() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Our Five Pillars of Service
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Comprehensive real estate solutions tailored to meet your every need, from purchase to property management.
          </p>
        </div>

        {/* Services Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {SERVICE_PILLARS.map((service, index) => {
            const Icon = iconMap[service.icon] || Building
            return (
              <Card
                key={service.id}
                className="group relative overflow-hidden border-border/50 bg-card transition-all duration-300 hover:-translate-y-1 hover:border-secondary hover:shadow-lg"
              >
                <CardContent className="flex flex-col items-center p-6 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/5 transition-colors group-hover:bg-secondary/10">
                    <Icon className="h-7 w-7 text-primary transition-colors group-hover:text-secondary" />
                  </div>
                  <h3 className="mt-4 font-serif text-lg font-semibold text-foreground">
                    {service.title}
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {service.titleTh}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                </CardContent>
                {/* Accent line on hover */}
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-secondary transition-all duration-300 group-hover:w-full" />
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
