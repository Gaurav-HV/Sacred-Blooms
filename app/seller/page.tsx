"use client"

import { useState } from "react"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import ImageUploadWithAI from "@/components/ImageUploadWithAI"
import { Package, Clock, CheckCircle } from "lucide-react"

interface Submission {
  id: string
  images: string[]
  quantity: number
  description: string
  status: "pending" | "approved" | "rejected"
  submittedAt: Date
  suggestedProducts?: string[]
}

export default function SellerDashboard() {
  const [submissions, setSubmissions] = useState<Submission[]>([])
  const [showUploadForm, setShowUploadForm] = useState(false)

  const handleSubmissionComplete = (newSubmission: Omit<Submission, "id" | "submittedAt">) => {
    const submission: Submission = {
      ...newSubmission,
      id: Date.now().toString(),
      submittedAt: new Date(),
    }
    setSubmissions([submission, ...submissions])
    setShowUploadForm(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Seller Dashboard</h1>
          <p className="text-gray-600">Upload your used flowers and track submissions</p>
        </div>

        {/* Upload Button */}
        <div className="mb-8">
          <button
            onClick={() => setShowUploadForm(true)}
            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-medium transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            + Upload New Flowers
          </button>
        </div>

        {/* Upload Form Modal */}
        {showUploadForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">Upload Flowers</h2>
                  <button
                    onClick={() => setShowUploadForm(false)}
                    className="text-gray-500 hover:text-gray-700 text-2xl"
                  >
                    ×
                  </button>
                </div>
                <ImageUploadWithAI onSubmissionComplete={handleSubmissionComplete} />
              </div>
            </div>
          </div>
        )}

        {/* Submissions List */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-900">Your Submissions</h2>

          {submissions.length === 0 ? (
            <div className="text-center py-12">
              <Package className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No submissions yet</h3>
              <p className="text-gray-600">Upload your first batch of flowers to get started!</p>
            </div>
          ) : (
            <div className="grid gap-6">
              {submissions.map((submission) => (
                <div key={submission.id} className="bg-white rounded-lg shadow-lg p-6">
                  <div className="flex flex-col lg:flex-row gap-6">
                    {/* Images */}
                    <div className="lg:w-1/3">
                      <div className="grid grid-cols-2 gap-2">
                        {submission.images.slice(0, 4).map((image, index) => (
                          <img
                            key={index}
                            src={image || "/placeholder.svg"}
                            alt={`Flower ${index + 1}`}
                            className="w-full h-24 object-cover rounded-lg"
                          />
                        ))}
                      </div>
                    </div>

                    {/* Details */}
                    <div className="lg:w-2/3">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">Flower Submission #{submission.id}</h3>
                          <p className="text-gray-600">Submitted on {submission.submittedAt.toLocaleDateString()}</p>
                        </div>
                        <div
                          className={`flex items-center space-x-2 px-3 py-1 rounded-full text-sm font-medium ${
                            submission.status === "pending"
                              ? "bg-yellow-100 text-yellow-800"
                              : submission.status === "approved"
                                ? "bg-green-100 text-green-800"
                                : "bg-red-100 text-red-800"
                          }`}
                        >
                          {submission.status === "pending" && <Clock className="h-4 w-4" />}
                          {submission.status === "approved" && <CheckCircle className="h-4 w-4" />}
                          <span className="capitalize">{submission.status}</span>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div>
                          <span className="font-medium text-gray-700">Quantity:</span>
                          <span className="ml-2 text-gray-900">{submission.quantity} kg</span>
                        </div>
                        <div>
                          <span className="font-medium text-gray-700">Description:</span>
                          <p className="mt-1 text-gray-900">{submission.description}</p>
                        </div>

                        {/* AI Suggested Products */}
                        {submission.suggestedProducts && submission.suggestedProducts.length > 0 && (
                          <div>
                            <span className="font-medium text-gray-700">AI Suggested Products:</span>
                            <div className="mt-2 flex flex-wrap gap-2">
                              {submission.suggestedProducts.map((product, index) => (
                                <span
                                  key={index}
                                  className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm"
                                >
                                  {product}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  )
}
