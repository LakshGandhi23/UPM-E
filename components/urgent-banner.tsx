"use client"
import { useState, useEffect } from "react"

const urgentNotices = [
  "🚨 URGENT: System maintenance scheduled tonight 11 PM - 2 AM IST",
  "⚠️ ALERT: New cyber security guidelines effective immediately",
  "📢 NOTICE: Extended deadline for income tax filing - Apply now!",
  "🔔 UPDATE: Digital signature mandatory for all government transactions",
  "📋 NEW: Online passport renewal service now available 24/7",
  "💳 PAYMENT: New payment gateway supports UPI, cards, and net banking",
]

export default function UrgentBanner() {
  const [marqueeIndex, setMarqueeIndex] = useState(0)

  useEffect(() => {
    const marqueeTimer = setInterval(() => {
      setMarqueeIndex((prev) => (prev + 1) % urgentNotices.length)
    }, 4000)

    return () => clearInterval(marqueeTimer)
  }, [])

  return (
    <div className="bg-red-600 text-white py-2 overflow-hidden">
      <div className="flex items-center">
        <span className="bg-yellow-400 text-red-800 px-3 py-1 font-bold text-xs mr-4 flex-shrink-0">URGENT</span>
        <div className="marquee-container flex-1">
          <div className="marquee-text whitespace-nowrap font-medium text-sm">{urgentNotices[marqueeIndex]}</div>
        </div>
      </div>
    </div>
  )
}
