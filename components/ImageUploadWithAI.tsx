"use client"

import type React from "react"

import { useState, useRef } from "react"
import { X, Camera, Sparkles } from "lucide-react"

interface ImageUploadWithAIProps {
  onSubmissionComplete: (submission: {
    images: string[]
    quantity: number
    description: string
    status: "pending"
    suggestedProducts: string[]
  }) => void
}

export default function ImageUploadWithAI({ onSubmissionComplete }: ImageUploadWithAIProps) {
  const [images, setImages] = useState<string[]>([])
  const [quantity, setQuantity] = useState("")
  const [description, setDescription] = useState("")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [suggestedProducts, setSuggestedProducts] = useState<string[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])

    files.forEach((file) => {
      const reader = new FileReader()
      reader.onload = (event) => {
        if (event.target?.result) {
          setImages((prev) => [...prev, event.target!.result as string])
        }
      }
      reader.readAsDataURL(file)
    })
  }

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index))
  }

  const runAIAnalysis = () => {
    setIsAnalyzing(true)

    // Mock AI analysis with realistic delay
    setTimeout(() => {
      const mockSuggestions = [
        "Agarbattis (Incense Sticks)",
        "Organic Soaps",
        "Compost",
        "Potpourri",
        "Natural Dyes",
        "Herbal Tea Blends",
        "Flower Candles",
        "Rose Water",
      ]

      // Randomly select 3-5 suggestions
      const selectedSuggestions = mockSuggestions
        .sort(() => 0.5 - Math.random())
        .slice(0, Math.floor(Math.random() * 3) + 3)

      setSuggestedProducts(selectedSuggestions)
      setIsAnalyzing(false)
    }, 2000)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (images.length === 0 || !quantity || !description) {
      alert("Please fill all fields and upload at least one image")
      return
    }

    onSubmissionComplete({
      images,
      quantity: Number.parseFloat(quantity),
      description,
      status: "pending",
      suggestedProducts,
    })

    // Reset form
    setImages([])
    setQuantity("")
    setDescription("")
    setSuggestedProducts([])
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Image Upload */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Upload Flower Images</label>

        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-purple-400 transition-colors">
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"
          />

          {images.length === 0 ? (
            <div>
              <Camera className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-2">Click to upload flower images</p>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors"
              >
                Choose Files
              </button>
            </div>
          ) : (
            <div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
                {images.map((image, index) => (
                  <div key={index} className="relative">
                    <img
                      src={image || "/placeholder.svg"}
                      alt={`Upload ${index + 1}`}
                      className="w-full h-32 object-cover rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="text-purple-600 hover:text-purple-700 underline"
              >
                Add more images
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Quantity */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Quantity (in KG)</label>
        <input
          type="number"
          step="0.1"
          min="0.1"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          placeholder="Enter quantity in kg"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          required
        />
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe the flowers (type, condition, source, etc.)"
          rows={4}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          required
        />
      </div>

      {/* AI Analysis Button */}
      {images.length > 0 && (
        <div>
          <button
            type="button"
            onClick={runAIAnalysis}
            disabled={isAnalyzing}
            className="flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-4 py-2 rounded-lg transition-colors disabled:opacity-50"
          >
            <Sparkles className={`h-4 w-4 ${isAnalyzing ? "animate-spin" : ""}`} />
            <span>{isAnalyzing ? "Analyzing..." : "Run AI Analysis"}</span>
          </button>
        </div>
      )}

      {/* AI Suggestions */}
      {suggestedProducts.length > 0 && (
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
          <h3 className="font-medium text-gray-900 mb-2 flex items-center">
            <Sparkles className="h-4 w-4 text-purple-600 mr-2" />
            AI Suggested Products
          </h3>
          <div className="flex flex-wrap gap-2">
            {suggestedProducts.map((product, index) => (
              <span
                key={index}
                className="bg-white text-purple-800 px-3 py-1 rounded-full text-sm border border-purple-200"
              >
                {product}
              </span>
            ))}
          </div>
          <p className="text-sm text-gray-600 mt-2">These are potential products that can be made from your flowers!</p>
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 px-4 rounded-lg font-medium transition-colors"
      >
        Submit for Admin Review
      </button>
    </form>
  )
}
