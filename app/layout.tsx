// app/layout.tsx
import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Sacred Blooms - Eco Marketplace for Flower Upcycling",
  description:
    "Transform used flowers into beautiful eco-friendly products. Join our sustainable marketplace where waste becomes wonder.",
  keywords: "flowers, upcycling, eco-friendly, sustainable, marketplace, organic, compost, natural products",
  generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
