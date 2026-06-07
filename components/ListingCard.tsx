"use client"

import type React from "react"

import { useState } from "react"
import { MapPin, Calendar, ShoppingCart } from "lucide-react"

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

interface ListingCardProps {
  listing: Listing
}

export default function ListingCard({ listing }: ListingCardProps) {
  const [showPurchaseForm, setShowPurchaseForm] = useState(false)
  const [purchaseData, setPurchaseData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })
  const [showSuccess, setShowSuccess] = useState(false)

  const handlePurchaseSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Mock purchase request
    setShowSuccess(true)
    setTimeout(() => {
      setShowSuccess(false)
      setShowPurchaseForm(false)
      setPurchaseData({ name: "", email: "", phone: "", message: "" })
    }, 3000)
  }

  return (
    <>
      <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
        {/* Image */}
        <div className="relative h-48">
          <img src={listing.images[0] || "/placeholder.svg"} alt="Flowers" className="w-full h-full object-cover" />
          <div className="absolute top-2 right-2 bg-green-600 text-white px-2 py-1 rounded-full text-sm font-medium">
            ₹{listing.pricePerKg}/kg
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex justify-between items-start mb-3">
            <h3 className="text-lg font-semibold text-gray-900">{listing.quantity} kg Available</h3>
            <span className="text-xl font-bold text-green-600">₹{listing.totalPrice}</span>
          </div>

          <p className="text-gray-600 text-sm mb-4 line-clamp-3">{listing.description}</p>

          <div className="space-y-2 mb-4">
            <div className="flex items-center text-sm text-gray-500">
              <MapPin className="h-4 w-4 mr-2" />
              <span>{listing.location}</span>
            </div>
            <div className="flex items-center text-sm text-gray-500">
              <Calendar className="h-4 w-4 mr-2" />
              <span>Listed {listing.submittedAt.toLocaleDateString()}</span>
            </div>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">by {listing.sellerName}</span>
            <button
              onClick={() => setShowPurchaseForm(true)}
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center space-x-2"
            >
              <ShoppingCart className="h-4 w-4" />
              <span>Request Purchase</span>
            </button>
          </div>
        </div>
      </div>

      {/* Purchase Form Modal */}
      {showPurchaseForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900">Request Purchase</h2>
                <button
                  onClick={() => setShowPurchaseForm(false)}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  ×
                </button>
              </div>

              {showSuccess ? (
                <div className="text-center py-8">
                  <div className="bg-green-100 rounded-full p-3 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <ShoppingCart className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Request Sent Successfully!</h3>
                  <p className="text-gray-600">The seller will contact you soon with purchase details.</p>
                </div>
              ) : (
                <form onSubmit={handlePurchaseSubmit} className="space-y-4">
                  <div className="bg-gray-50 p-4 rounded-lg mb-4">
                    <h3 className="font-medium text-gray-900 mb-2">{listing.quantity} kg Flowers</h3>
                    <p className="text-sm text-gray-600 mb-2">Total Price: ₹{listing.totalPrice}</p>
                    <p className="text-sm text-gray-600">Seller: {listing.sellerName}</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Your Name *</label>
                    <input
                      type="text"
                      value={purchaseData.name}
                      onChange={(e) => setPurchaseData({ ...purchaseData, name: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
                    <input
                      type="email"
                      value={purchaseData.email}
                      onChange={(e) => setPurchaseData({ ...purchaseData, email: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      value={purchaseData.phone}
                      onChange={(e) => setPurchaseData({ ...purchaseData, phone: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Message (Optional)</label>
                    <textarea
                      value={purchaseData.message}
                      onChange={(e) => setPurchaseData({ ...purchaseData, message: e.target.value })}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      placeholder="Any specific requirements or questions..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-green-600 hover:bg-green-700 text-white py-3 px-4 rounded-lg font-medium transition-colors"
                  >
                    Send Purchase Request
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
