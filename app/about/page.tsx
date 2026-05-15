import { ServicesSection } from '../components/home/services-section'

export default function About() {
  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
        About Us
      </h1>
      <div className="max-w-3xl mx-auto">
        <p className="text-lg text-gray-600 mb-6">
          Established in 2004, Capital One Real Estate has grown into a successful and 
          thriving full service real estate and consultant firm. Whatever your needs, 
          we are here to transform and serve you into reality.
        </p>
        <p className="text-lg text-gray-600 mb-6">
          Our line of work is comprised of sales, rent, property management, project consultation. 
          From conceptualization to design, we also provide financial consultant, helping our 
          clients to develop their project while analyzing market information and feasibility.
        </p>
        <p className="text-lg text-gray-600 mb-6">
          Today, Capital One was established through a professional partnership between 
          Thai estate firm and United States based-international partnership. 
          Capital One has become a reliable property services in Thailand and international.
        </p>
        <p className="text-lg text-gray-600 mb-6">
          From our list of satisfied clients, you will be able to gauge our dedication 
          to our work. Working together to create a total environment that is inviting 
          to clientele and employees.
        </p>
      </div>

      <ServicesSection />
    </div>
  )
}