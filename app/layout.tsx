import type React from "react"
import type { Metadata } from "next"
import { Inter, Courier_Prime, Arima as Arial } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

const courierPrime = Courier_Prime({
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-courier",
})

const arial = Arial({
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-arial",
})

export const metadata: Metadata = {
  title: "UPM eCenter - Official Government Portal | Ministry of Electronics & IT",
  description:
    "Official digital gateway for Government of UPM services. Secure online access to 247+ government services including tax filing, passport, licenses, and more. Trusted by 45+ lakh citizens.",
  keywords: "UPM government, online services, digital india, e-governance, tax filing, passport, driving license",
  generator: "UPM Digital Initiative v2.1",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${courierPrime.variable} ${arial.variable} antialiased`}>
      <body>{children}</body>
    </html>
  )
}
