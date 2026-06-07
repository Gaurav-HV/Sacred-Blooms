"use client"

import { useState, useEffect } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import Navbar from "@/components/Navbar"
import LoginForm from "@/components/LoginForm"
import SignupForm from "@/components/SignupForm"
import OtpVerification from "@/components/OtpVerification"

export default function LoginPage() {
  const [activeTab, setActiveTab] = useState<"login" | "signup">("login")
  const [showOtp, setShowOtp] = useState(false)
  const [userType, setUserType] = useState<"buyer" | "seller" | "admin">("buyer")
  const [contactInfo, setContactInfo] = useState("")

  const searchParams = useSearchParams()
  const router = useRouter()

  useEffect(() => {
    const type = searchParams.get("type") as "buyer" | "seller" | "admin"
    if (type) {
      setUserType(type)
    }
  }, [searchParams])

  const handleAuthSubmit = (contact: string) => {
    setContactInfo(contact)
    setShowOtp(true)
  }

  const handleOtpSuccess = () => {
    // Redirect based on user type
    switch (userType) {
      case "buyer":
        router.push("/buyer")
        break
      case "seller":
        router.push("/seller")
        break
      case "admin":
        router.push("/admin")
        break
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

  if (showOtp) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-purple-50">
        <Navbar />
        <OtpVerification
          contactInfo={contactInfo}
          userType={userType}
          onSuccess={handleOtpSuccess}
          onBack={() => setShowOtp(false)}
        />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-purple-50">
      <Navbar />
      <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900">
              {userType.charAt(0).toUpperCase() + userType.slice(1)} Access
            </h2>
            <p className="mt-2 text-gray-600">Welcome to Sacred Blooms</p>
          </div>

          <div className="bg-white rounded-lg shadow-xl p-8">
            {/* Tabs */}
            <div className="flex mb-6">
              <button
                onClick={() => setActiveTab("login")}
                className={`flex-1 py-2 px-4 text-center font-medium rounded-l-lg transition-colors ${
                  activeTab === "login"
                    ? color === "green"
                      ? "bg-green-600 text-white"
                      : color === "purple"
                        ? "bg-purple-600 text-white"
                        : "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Login
              </button>
              <button
                onClick={() => setActiveTab("signup")}
                className={`flex-1 py-2 px-4 text-center font-medium rounded-r-lg transition-colors ${
                  activeTab === "signup"
                    ? color === "green"
                      ? "bg-green-600 text-white"
                      : color === "purple"
                        ? "bg-purple-600 text-white"
                        : "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Sign Up
              </button>
            </div>

            {/* Forms */}
            {activeTab === "login" ? (
              <LoginForm userType={userType} onSubmit={handleAuthSubmit} />
            ) : (
              <SignupForm userType={userType} onSubmit={handleAuthSubmit} />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
