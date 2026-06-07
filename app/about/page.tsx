import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { Leaf, Recycle, Heart, Users, Award, Globe } from "lucide-react"

export default function AboutPage() {
  const ecoProducts = [
    {
      name: "Organic Compost",
      description: "Nutrient-rich compost made from decomposed flower petals",
      image: "/placeholder.svg?height=200&width=200",
      benefits: ["Enriches soil naturally", "Reduces chemical fertilizer use", "Supports plant growth"],
    },
    {
      name: "Natural Candles",
      description: "Handcrafted candles infused with flower essences",
      image: "/placeholder.svg?height=200&width=200",
      benefits: ["Aromatherapy benefits", "Eco-friendly wax", "Long-lasting fragrance"],
    },
    {
      name: "Herbal Dyes",
      description: "Vibrant natural dyes extracted from flower pigments",
      image: "/placeholder.svg?height=200&width=200",
      benefits: ["Chemical-free coloring", "Safe for skin", "Biodegradable"],
    },
    {
      name: "Potpourri",
      description: "Fragrant dried flower mixtures for natural air freshening",
      image: "/placeholder.svg?height=200&width=200",
      benefits: ["Natural air freshener", "Long-lasting scent", "Decorative appeal"],
    },
    {
      name: "Agarbattis",
      description: "Traditional incense sticks made from flower powders",
      image: "/placeholder.svg?height=200&width=200",
      benefits: ["Spiritual ambiance", "Natural fragrance", "Meditation aid"],
    },
    {
      name: "Organic Soaps",
      description: "Gentle soaps enriched with flower extracts and oils",
      image: "/placeholder.svg?height=200&width=200",
      benefits: ["Skin nourishment", "Natural ingredients", "Gentle cleansing"],
    },
  ]

  const stats = [
    { icon: Recycle, value: "10,000+", label: "Kg Flowers Upcycled" },
    { icon: Users, value: "500+", label: "Active Sellers" },
    { icon: Globe, value: "50+", label: "Cities Covered" },
    { icon: Award, value: "95%", label: "Customer Satisfaction" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-purple-50">
      <Navbar />

      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-green-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Our Mission</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">
              Transforming discarded flowers into valuable, eco-friendly products while creating sustainable livelihoods
              and protecting our environment.
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1200 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1200 120L0 16.48V120H1200Z" fill="white" fillOpacity="0.1" />
          </svg>
        </div>
      </div>

      {/* Mission Statement */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Why Sacred Blooms?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-green-100 p-6 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                <Recycle className="h-10 w-10 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Reduce Waste</h3>
              <p className="text-gray-600">
                Every day, tons of flowers from temples, weddings, and events end up in landfills. We give them a second
                life.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 p-6 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                <Heart className="h-10 w-10 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Create Value</h3>
              <p className="text-gray-600">
                Transform waste into beautiful, useful products while providing income opportunities for local
                communities.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-pink-100 p-6 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                <Leaf className="h-10 w-10 text-pink-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Protect Environment</h3>
              <p className="text-gray-600">
                Reduce pollution, conserve resources, and promote sustainable practices for a greener future.
              </p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Impact</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="bg-gradient-to-r from-green-500 to-purple-500 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <stat.icon className="h-8 w-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Eco Products Showcase */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Eco-Products from Flowers</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover the amazing products that can be created from upcycled flowers, each contributing to a more
              sustainable world.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ecoProducts.map((product, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{product.name}</h3>
                  <p className="text-gray-600 mb-4">{product.description}</p>
                  <div className="space-y-2">
                    <h4 className="font-medium text-gray-900">Benefits:</h4>
                    <ul className="space-y-1">
                      {product.benefits.map((benefit, benefitIndex) => (
                        <li key={benefitIndex} className="text-sm text-gray-600 flex items-center">
                          <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* How It Works */}
        <div className="bg-gradient-to-r from-green-100 to-purple-100 rounded-2xl p-8 mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">How Sacred Blooms Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-white p-6 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center shadow-lg">
                <span className="text-2xl font-bold text-green-600">1</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Collect</h3>
              <p className="text-gray-600">Sellers collect used flowers from temples, events, and ceremonies</p>
            </div>
            <div className="text-center">
              <div className="bg-white p-6 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center shadow-lg">
                <span className="text-2xl font-bold text-purple-600">2</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Upload</h3>
              <p className="text-gray-600">Upload photos and details on our platform for admin review</p>
            </div>
            <div className="text-center">
              <div className="bg-white p-6 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center shadow-lg">
                <span className="text-2xl font-bold text-pink-600">3</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Approve</h3>
              <p className="text-gray-600">Admin reviews quality and sets fair pricing for the flowers</p>
            </div>
            <div className="text-center">
              <div className="bg-white p-6 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center shadow-lg">
                <span className="text-2xl font-bold text-blue-600">4</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Transform</h3>
              <p className="text-gray-600">Buyers purchase flowers to create beautiful eco-friendly products</p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center bg-white rounded-2xl shadow-xl p-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Join the Sacred Blooms Community</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Be part of the sustainable revolution. Whether you're a seller looking to earn from flower waste or a buyer
            seeking eco-friendly materials, we welcome you to our growing community.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/login?type=seller"
              className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Start Selling Flowers
            </a>
            <a
              href="/login?type=buyer"
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Find Eco Materials
            </a>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
