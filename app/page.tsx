export default function Home() {
  return (
    <div className="container mx-auto px-4 py-16">
      <section className="text-center py-20">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Welcome to CapitalOne Real Estate
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Find your dream property with us
        </p>
        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
          Browse Properties
        </button>
      </section>

      <section className="py-16">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
          Featured Properties
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-semibold mb-2">Property 1</h3>
            <p className="text-gray-600">Beautiful home in the city</p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-semibold mb-2">Property 2</h3>
            <p className="text-gray-600">Modern apartment with view</p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-semibold mb-2">Property 3</h3>
            <p className="text-gray-600">Cozy villa with garden</p>
          </div>
        </div>
      </section>
    </div>
  );
}