"use client"
import { useState, useEffect } from "react"

export default function Header() {
  const [currentTime, setCurrentTime] = useState(new Date())
  const [onlineUsers, setOnlineUsers] = useState(12847)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
      setOnlineUsers((prev) => prev + Math.floor(Math.random() * 10) - 5)
    }, 5000)

    return () => clearInterval(timer)
  }, [])

  return (
    <header className="classic-header">
      <div className="max-w-full px-2 py-2">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between text-xs space-y-2 sm:space-y-0">
          <div className="flex items-center space-x-3">
            <img
              src="/placeholder.svg?height=40&width=60"
              alt="UPM Emblem"
              className="h-8 w-12 border border-gray-400"
            />
            <div>
              <h1 className="classic-logo text-base sm:text-lg">Government of UPM</h1>
              <p className="text-xs text-gray-600">Ministry of Electronics & Information Technology</p>
            </div>
          </div>
          <div className="text-right text-xs">
            <div className="font-mono text-blue-800 font-bold">{currentTime.toLocaleString()}</div>
            <div className="text-gray-600">Online Users: {onlineUsers.toLocaleString()}</div>
          </div>
        </div>
      </div>
    </header>
  )
}
