"use client"

import { useState } from "react"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { Eye, Check, X, Clock } from "lucide-react"

interface Submission {
  id: string
  sellerName: string
  images: string[]
  quantity: number
  description: string
  status: "pending" | "approved" | "rejected"
  submittedAt: Date
  pricePerKg?: number
}

export default function AdminDashboard() {
  const [submissions, setSubmissions] = useState<Submission[]>([
    {
      id: "1",
      sellerName: "Priya Sharma",
      images: ["/placeholder.svg?height=200&width=200", "/placeholder.svg?height=200&width=200"],
      quantity: 2.5,
      description:
        "Fresh rose petals and marigold flowers from wedding decorations. Good condition, collected same day.",
      status: "pending",
      submittedAt: new Date("2024-01-15"),
    },
    {
      id: "2",
      sellerName: "Rajesh Kumar",
      images: ["/placeholder.svg?height=200&width=200", "/placeholder.svg?height=200&width=200"],
      quantity: 1.8,
      description: "Temple flowers including jasmine and lotus petals. Collected from morning prayers.",
      status: "pending",
      submittedAt: new Date("2024-01-14"),
    },
    {
      id: "3",
      sellerName: "Meera Patel",
      images: ["/placeholder.svg?height=200&width=200"],
      quantity: 3.2,
      description:
        "Mixed flower petals from event decorations. Various types including roses, carnations, and chrysanthemums.",
      status: "approved",
      submittedAt: new Date("2024-01-13"),
      pricePerKg: 150,
    },
  ])

  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null)
  const [priceInput, setPriceInput] = useState("")

  const updateSubmissionStatus = (id: string, status: "approved" | "rejected", pricePerKg?: number) => {
    setSubmissions((prev) =>
      prev.map((sub) =>
        sub.id === id ? { ...sub, status, pricePerKg: status === "approved" ? pricePerKg : undefined } : sub,
      ),
    )
    setSelectedSubmission(null)
    setPriceInput("")
  }

  const handleApprove = (submission: Submission) => {
    const price = Number.parseFloat(priceInput)
    if (price > 0) {
      updateSubmissionStatus(submission.id, "approved", price)
    } else {
      alert("Please enter a valid price per kg")
    }
  }

  const pendingCount = submissions.filter((s) => s.status === "pending").length
  const approvedCount = submissions.filter((s) => s.status === "approved").length
  const rejectedCount = submissions.filter((s) => s.status === "rejected").length

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Review and manage flower submissions</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center">
              <Clock className="h-8 w-8 text-yellow-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Pending Review</p>
                <p className="text-2xl font-bold text-gray-900">{pendingCount}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center">
              <Check className="h-8 w-8 text-green-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Approved</p>
                <p className="text-2xl font-bold text-gray-900">{approvedCount}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center">
              <X className="h-8 w-8 text-red-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Rejected</p>
                <p className="text-2xl font-bold text-gray-900">{rejectedCount}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Submissions List */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Flower Submissions</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Seller
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Images
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Quantity
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Price/kg
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {submissions.map((submission) => (
                  <tr key={submission.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{submission.sellerName}</div>
                        <div className="text-sm text-gray-500">{submission.submittedAt.toLocaleDateString()}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex space-x-2">
                        {submission.images.slice(0, 2).map((image, index) => (
                          <img
                            key={index}
                            src={image || "/placeholder.svg"}
                            alt={`Flower ${index + 1}`}
                            className="h-12 w-12 object-cover rounded-lg"
                          />
                        ))}
                        {submission.images.length > 2 && (
                          <div className="h-12 w-12 bg-gray-200 rounded-lg flex items-center justify-center text-xs text-gray-600">
                            +{submission.images.length - 2}
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{submission.quantity} kg</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          submission.status === "pending"
                            ? "bg-yellow-100 text-yellow-800"
                            : submission.status === "approved"
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                        }`}
                      >
                        {submission.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {submission.pricePerKg ? `₹${submission.pricePerKg}` : "-"}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={() => setSelectedSubmission(submission)}
                        className="text-blue-600 hover:text-blue-900 mr-3"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      {submission.status === "pending" && (
                        <>
                          <button
                            onClick={() => {
                              setSelectedSubmission(submission)
                              setPriceInput("")
                            }}
                            className="text-green-600 hover:text-green-900 mr-3"
                          >
                            <Check className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => updateSubmissionStatus(submission.id, "rejected")}
                            className="text-red-600 hover:text-red-900"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Submission Detail Modal */}
        {selectedSubmission && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">Submission Details</h2>
                  <button
                    onClick={() => {
                      setSelectedSubmission(null)
                      setPriceInput("")
                    }}
                    className="text-gray-500 hover:text-gray-700 text-2xl"
                  >
                    ×
                  </button>
                </div>

                {/* Images */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold mb-3">Images</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {selectedSubmission.images.map((image, index) => (
                      <img
                        key={index}
                        src={image || "/placeholder.svg"}
                        alt={`Flower ${index + 1}`}
                        className="w-full h-48 object-cover rounded-lg"
                      />
                    ))}
                  </div>
                </div>

                {/* Details */}
                <div className="space-y-4 mb-6">
                  <div>
                    <span className="font-semibold text-gray-700">Seller:</span>
                    <span className="ml-2">{selectedSubmission.sellerName}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-700">Quantity:</span>
                    <span className="ml-2">{selectedSubmission.quantity} kg</span>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-700">Description:</span>
                    <p className="mt-1 text-gray-900">{selectedSubmission.description}</p>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-700">Submitted:</span>
                    <span className="ml-2">{selectedSubmission.submittedAt.toLocaleDateString()}</span>
                  </div>
                </div>

                {/* Action Panel */}
                {selectedSubmission.status === "pending" && (
                  <div className="border-t pt-6">
                    <h3 className="text-lg font-semibold mb-4">Review Actions</h3>

                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Set Price per KG (₹)</label>
                      <input
                        type="number"
                        value={priceInput}
                        onChange={(e) => setPriceInput(e.target.value)}
                        placeholder="Enter price per kg"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div className="flex space-x-4">
                      <button
                        onClick={() => handleApprove(selectedSubmission)}
                        className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg font-medium transition-colors"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => updateSubmissionStatus(selectedSubmission.id, "rejected")}
                        className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-lg font-medium transition-colors"
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  )
}
