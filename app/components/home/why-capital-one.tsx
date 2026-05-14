import { Globe, Users, Award, Handshake } from 'lucide-react'
import { COMPANY_INFO, MILESTONES } from '@/lib/constants'

const FEATURES = [
  {
    icon: Globe,
    title: 'Global Network',
    description: 'Strategic partnerships with leading real estate agencies worldwide, connecting you to international opportunities.',
  },
  {
    icon: Users,
    title: 'Expert Team',
    description: 'Multilingual professionals with deep local knowledge and international experience.',
  },
  {
    icon: Award,
    title: 'Proven Track Record',
    description: 'Over 1000 successful transactions and counting, with satisfied clients from over 40 countries.',
  },
  {
    icon: Handshake,
    title: 'End-to-End Service',
    description: 'From property search to legal completion and property management, we handle everything.',
  },
]

export function WhyCapitalOne() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left Column - Content */}
          <div>
            <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Why Choose <span className="text-secondary">Capital One</span>?
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Since {COMPANY_INFO.founded}, we have been the bridge between global investors and Thailand&apos;s premium real estate market. Our commitment to excellence and client-first approach has made us a trusted name in the industry.
            </p>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {FEATURES.map((feature) => (
                <div key={feature.title} className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-secondary/10">
                    <feature.icon className="h-6 w-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{feature.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Timeline */}
          <div className="relative">
            <div className="rounded-2xl border border-border/50 bg-card p-6 sm:p-8">
              <h3 className="font-serif text-xl font-semibold text-foreground">Our Journey</h3>
              <div className="mt-6 space-y-0">
                {MILESTONES.map((milestone, index) => (
                  <div key={milestone.year} className="relative flex gap-4 pb-6 last:pb-0">
                    {/* Timeline line */}
                    {index < MILESTONES.length - 1 && (
                      <div className="absolute left-[19px] top-10 h-full w-px bg-border" />
                    )}
                    {/* Year badge */}
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                      {String(milestone.year).slice(-2)}
                    </div>
                    {/* Content */}
                    <div className="pt-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-secondary">{milestone.year}</span>
                        <span className="h-1 w-1 rounded-full bg-muted-foreground" />
                        <span className="font-medium text-foreground">{milestone.title}</span>
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">{milestone.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
