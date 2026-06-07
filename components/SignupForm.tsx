"use client"

import type React from "react"

import { useState } from "react"
import { Mail, Phone, User } from "lucide-react"

interface SignupFormProps {
  userType: "buyer" | "seller" | "admin"
  onSubmit: (contact: string) => void
}

export default function SignupForm({ userType, onSubmit }: SignupFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    contactType: "email" as "email" | "phone",
    contact: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.name.trim() && formData.contact.trim()) {
      onSubmit(formData.contact)
    }
  }

  const getUserTypeColor = () => {
    switch (userType) {
      case "buyer":
        return "green"
      case "seller":
        return "purple"
      case "admin":
        return "blue"
    }
  }

  const color = getUserTypeColor()

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Name Input */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
        <div className="relative">
          <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Enter your full name"
            className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            required
          />
        </div>
      </div>

      {/* Contact Type Toggle */}
      <div className="flex space-x-4 mb-4">
        <button
          type="button"
          onClick={() => setFormData({ ...formData, contactType: "email" })}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
            formData.contactType === "email"
              ? color === "green"
                ? "bg-green-100 text-green-700 border-2 border-green-300"
                : color === "purple"
                  ? "bg-purple-100 text-purple-700 border-2 border-purple-300"
                  : "bg-blue-100 text-blue-700 border-2 border-blue-300"
              : "bg-gray-100 text-gray-600 border-2 border-transparent"
          }`}
        >
          <Mail className="h-4 w-4" />
          <span>Email</span>
        </button>
        <button
          type="button"
          onClick={() => setFormData({ ...formData, contactType: "phone" })}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
            formData.contactType === "phone"
              ? color === "green"
                ? "bg-green-100 text-green-700 border-2 border-green-300"
                : color === "purple"
                  ? "bg-purple-100 text-purple-700 border-2 border-purple-300"
                  : "bg-blue-100 text-blue-700 border-2 border-blue-300"
              : "bg-gray-100 text-gray-600 border-2 border-transparent"
          }`}
        >
          <Phone className="h-4 w-4" />
          <span>Phone</span>
        </button>
      </div>

      {/* Contact Input */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {formData.contactType === "email" ? "Email Address" : "Phone Number"}
        </label>
        <input
          type={formData.contactType === "email" ? "email" : "tel"}
          value={formData.contact}
          onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
          placeholder={formData.contactType === "email" ? "Enter your email" : "Enter your phone number"}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
          required
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className={`w-full py-3 px-4 rounded-lg font-medium transition-colors ${
          color === "green"
            ? "bg-green-600 hover:bg-green-700 text-white"
            : color === "purple"
              ? "bg-purple-600 hover:bg-purple-700 text-white"
              : "bg-blue-600 hover:bg-blue-700 text-white"
        }`}
      >
        Create Account & Send OTP
      </button>
    </form>
  )
}
