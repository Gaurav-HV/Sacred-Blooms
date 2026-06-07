"use client"

import Link from "next/link"
import { Leaf, Recycle, Heart, Flower } from "lucide-react"

export default function Hero() {
  return (
    <div className="relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-100 via-purple-50 to-pink-100 opacity-70"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center">
          {/* Hero Title */}
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Where every flower gets a{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-purple-600">
              second life
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto">
            Transform used flowers into beautiful eco-friendly products. Join our sustainable marketplace where waste
            becomes wonder.
          </p>

          {/* Feature Icons */}
          <div className="flex justify-center space-x-8 mb-12">
            <div className="flex flex-col items-center">
              <div className="bg-green-100 p-4 rounded-full mb-2">
                <Recycle className="h-8 w-8 text-green-600" />
              </div>
              <span className="text-sm text-gray-600">Upcycle</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-purple-100 p-4 rounded-full mb-2">
                <Leaf className="h-8 w-8 text-purple-600" />
              </div>
              <span className="text-sm text-gray-600">Eco-Friendly</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-pink-100 p-4 rounded-full mb-2">
                <Heart className="h-8 w-8 text-pink-600" />
              </div>
              <span className="text-sm text-gray-600">Sustainable</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/login?type=buyer"
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Login as Buyer
            </Link>
            <Link
              href="/login?type=seller"
              className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Login as Seller
            </Link>
          </div>

          {/* Admin Login */}
          <div className="mt-8">
            <Link href="/login?type=admin" className="text-gray-600 hover:text-gray-800 underline">
              Admin Login
            </Link>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 opacity-20">
        <Flower className="h-16 w-16 text-green-400 animate-pulse" />
      </div>
      <div className="absolute bottom-20 right-10 opacity-20">
        <Flower className="h-20 w-20 text-purple-400 animate-pulse" />
      </div>
    </div>
  )
}
