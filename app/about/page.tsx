import { ServicesSection } from '../components/home/services-section'
import { COMPANY_INFO } from '@/lib/constants'

export default function About() {
  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
        About Us
      </h1>
      <div className="max-w-3xl mx-auto">
        <p className="text-lg text-gray-600 mb-6">
          {COMPANY_INFO.name} is a leading real estate company dedicated to helping
          clients find their perfect property. With years of experience in the market,
          we provide professional and reliable services.
        </p>
        <p className="text-lg text-gray-600 mb-6">
          Our team consists of experienced professionals who are committed to delivering
          exceptional results for every client.
        </p>
      </div>

      <ServicesSection />
    </div>
  )
}