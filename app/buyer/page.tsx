"use client"

import { useState } from "react"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import ListingCard from "@/components/ListingCard"
import { Search, Filter } from "lucide-react"

interface Listing {
  id: string
  sellerName: string
  images: string[]
  quantity: number
  description: string
  pricePerKg: number
  totalPrice: number
  location: string
  submittedAt: Date
}

export default function BuyerDashboard() {
  const [listings, setListings] = useState<Listing[]>([
    {
      id: "1",
      sellerName: "Priya Sharma",
      images: ["/placeholder.svg?height=300&width=300", "/placeholder.svg?height=300&width=300"],
      quantity: 2.5,
      description:
        "Fresh rose petals and marigold flowers from wedding decorations. Good condition, collected same day.",
      pricePerKg: 150,
      totalPrice: 375,
      location: "Mumbai, Maharashtra",
      submittedAt: new Date("2024-01-15"),
    },
    {
      id: "2",
      sellerName: "Rajesh Kumar",
      images: ["/placeholder.svg?height=300&width=300", "/placeholder.svg?height=300&width=300"],
      quantity: 1.8,
      description: "Temple flowers including jasmine and lotus petals. Collected from morning prayers.",
      pricePerKg: 120,
      totalPrice: 216,
      location: "Delhi, India",
      submittedAt: new Date("2024-01-14"),
    },
    {
      id: "3",
      sellerName: "Meera Patel",
      images: ["/placeholder.svg?height=300&width=300"],
      quantity: 3.2,
      description:
        "Mixed flower petals from event decorations. Various types including roses, carnations, and chrysanthemums.",
      pricePerKg: 180,
      totalPrice: 576,
      location: "Bangalore, Karnataka",
      submittedAt: new Date("2024-01-13"),
    },
    {
      id: "4",
      sellerName: "Amit Singh",
      images: ["/placeholder.svg?height=300&width=300", "/placeholder.svg?height=300&width=300"],
      quantity: 1.5,
      description: "Fresh tuberose and white flowers from garland making. Perfect for making natural products.",
      pricePerKg: 200,
      totalPrice: 300,
      location: "Pune, Maharashtra",
      submittedAt: new Date("2024-01-12"),
    },
  ])

  const [searchTerm, setSearchTerm] = useState("")
  const [showFilters, setShowFilters] = useState(false)
  const [priceRange, setPriceRange] = useState({ min: "", max: "" })
  const [selectedLocation, setSelectedLocation] = useState("")

  const filteredListings = listings.filter((listing) => {
    const matchesSearch =
      listing.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      listing.sellerName.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesPrice =
      (!priceRange.min || listing.pricePerKg >= Number.parseInt(priceRange.min)) &&
      (!priceRange.max || listing.pricePerKg <= Number.parseInt(priceRange.max))

    const matchesLocation = !selectedLocation || listing.location.includes(selectedLocation)

    return matchesSearch && matchesPrice && matchesLocation
  })

  const locations = [...new Set(listings.map((listing) => listing.location.split(",")[1].trim()))]

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Find Flowers</h1>
          <p className="text-gray-600">Discover eco-friendly flower listings from verified sellers</p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search flowers, sellers, or descriptions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg transition-colors"
            >
              <Filter className="h-4 w-4" />
              <span>Filters</span>
            </button>
          </div>

          {/* Filters */}
          {showFilters && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Price Range */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Price Range (₹/kg)</label>
                  <div className="flex space-x-2">
                    <input
                      type="number"
                      placeholder="Min"
                      value={priceRange.min}
                      onChange={(e) => setPriceRange({ ...priceRange, min: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                    <input
                      type="number"
                      placeholder="Max"
                      value={priceRange.max}
                      onChange={(e) => setPriceRange({ ...priceRange, max: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                </div>

                {/* Location */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                  <select
                    value={selectedLocation}
                    onChange={(e) => setSelectedLocation(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    <option value="">All Locations</option>
                    {locations.map((location) => (
                      <option key={location} value={location}>
                        {location}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Clear Filters */}
                <div className="flex items-end">
                  <button
                    onClick={() => {
                      setSearchTerm("")
                      setPriceRange({ min: "", max: "" })
                      setSelectedLocation("")
                    }}
                    className="w-full bg-gray-600 hover:bg-gray-700 text-white py-2 px-4 rounded-lg transition-colors"
                  >
                    Clear Filters
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing {filteredListings.length} of {listings.length} listings
          </p>
        </div>

        {/* Listings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredListings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>

        {/* No Results */}
        {filteredListings.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="h-16 w-16 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No listings found</h3>
            <p className="text-gray-600">Try adjusting your search criteria or filters</p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  )
}
