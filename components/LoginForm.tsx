"use client"

import type React from "react"

import { useState } from "react"
import { Mail, Phone } from "lucide-react"

interface LoginFormProps {
  userType: "buyer" | "seller" | "admin"
  onSubmit: (contact: string) => void
}

export default function LoginForm({ userType, onSubmit }: LoginFormProps) {
  const [contactType, setContactType] = useState<"email" | "phone">("email")
  const [contact, setContact] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (contact.trim()) {
      onSubmit(contact)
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
      {/* Contact Type Toggle */}
      <div className="flex space-x-4 mb-4">
        <button
          type="button"
          onClick={() => setContactType("email")}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
            contactType === "email"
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
          onClick={() => setContactType("phone")}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
            contactType === "phone"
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
          {contactType === "email" ? "Email Address" : "Phone Number"}
        </label>
        <input
          type={contactType === "email" ? "email" : "tel"}
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          placeholder={contactType === "email" ? "Enter your email" : "Enter your phone number"}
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
        Send OTP
      </button>
    </form>
  )
}
