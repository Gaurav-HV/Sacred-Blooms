"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { ArrowLeft, CheckCircle, XCircle } from "lucide-react"

interface OtpVerificationProps {
  contactInfo: string
  userType: "buyer" | "seller" | "admin"
  onSuccess: () => void
  onBack: () => void
}

export default function OtpVerification({ contactInfo, userType, onSuccess, onBack }: OtpVerificationProps) {
  const [otp, setOtp] = useState(["", "", "", "", "", ""])
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle")
  const [message, setMessage] = useState("")
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])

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

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return

    const newOtp = [...otp]
    newOtp[index] = value
    setOtp(newOtp)

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const otpString = otp.join("")

    if (otpString.length !== 6) {
      setStatus("error")
      setMessage("Please enter all 6 digits")
      return
    }

    // Mock OTP verification (accept any 6-digit code)
    if (otpString.length === 6) {
      setStatus("success")
      setMessage("OTP verified successfully!")
      setTimeout(() => {
        onSuccess()
      }, 1500)
    } else {
      setStatus("error")
      setMessage("Invalid OTP. Please try again.")
    }
  }

  const resendOtp = () => {
    setOtp(["", "", "", "", "", ""])
    setStatus("idle")
    setMessage("OTP resent successfully!")
    setTimeout(() => setMessage(""), 3000)
  }

  useEffect(() => {
    inputRefs.current[0]?.focus()
  }, [])

  return (
    <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <button onClick={onBack} className="flex items-center text-gray-600 hover:text-gray-800 mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </button>
          <h2 className="text-3xl font-bold text-gray-900">Verify OTP</h2>
          <p className="mt-2 text-gray-600">We've sent a 6-digit code to {contactInfo}</p>
        </div>

        <div className="bg-white rounded-lg shadow-xl p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* OTP Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-4 text-center">Enter 6-digit OTP</label>
              <div className="flex justify-center space-x-2">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    ref={(el) => (inputRefs.current[index] = el)}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    className={`w-12 h-12 text-center text-xl font-bold border-2 rounded-lg focus:outline-none transition-colors ${
                      status === "error"
                        ? "border-red-300 focus:border-red-500"
                        : status === "success"
                          ? "border-green-300 focus:border-green-500"
                          : color === "green"
                            ? "border-gray-300 focus:border-green-500"
                            : color === "purple"
                              ? "border-gray-300 focus:border-purple-500"
                              : "border-gray-300 focus:border-blue-500"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Status Message */}
            {message && (
              <div
                className={`flex items-center justify-center space-x-2 p-3 rounded-lg ${
                  status === "success"
                    ? "bg-green-100 text-green-700"
                    : status === "error"
                      ? "bg-red-100 text-red-700"
                      : "bg-blue-100 text-blue-700"
                }`}
              >
                {status === "success" && <CheckCircle className="h-4 w-4" />}
                {status === "error" && <XCircle className="h-4 w-4" />}
                <span className="text-sm font-medium">{message}</span>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={status === "success"}
              className={`w-full py-3 px-4 rounded-lg font-medium transition-colors ${
                status === "success"
                  ? "bg-green-600 text-white cursor-not-allowed"
                  : color === "green"
                    ? "bg-green-600 hover:bg-green-700 text-white"
                    : color === "purple"
                      ? "bg-purple-600 hover:bg-purple-700 text-white"
                      : "bg-blue-600 hover:bg-blue-700 text-white"
              }`}
            >
              {status === "success" ? "Verified!" : "Verify OTP"}
            </button>

            {/* Resend OTP */}
            <div className="text-center">
              <button type="button" onClick={resendOtp} className="text-gray-600 hover:text-gray-800 underline text-sm">
                Didn't receive the code? Resend OTP
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
