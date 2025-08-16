"use client"
import { useState } from "react"
import type React from "react"

import Header from "@/components/header"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"

export default function LoginPage() {
  const [loginType, setLoginType] = useState("citizen")
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [rememberMe, setRememberMe] = useState(false)

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate login functionality
    alert("Login functionality would be implemented here")
  }

  return (
    <div className="min-h-screen bg-white font-sans text-xs">
      <Header />
      <Navigation />

      <div className="max-w-4xl mx-auto p-2">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="classic-panel">
            <div className="classic-nav mb-2">
              <h1 className="font-bold text-sm">🔐 Secure Login Portal</h1>
            </div>

            <div className="p-4">
              <div className="classic-inset-panel mb-4">
                <h2 className="font-bold text-xs mb-3">Select Login Type</h2>
                <div className="space-y-2">
                  <label className="flex items-center space-x-2">
                    <input
                      type="radio"
                      name="loginType"
                      value="citizen"
                      checked={loginType === "citizen"}
                      onChange={(e) => setLoginType(e.target.value)}
                    />
                    <span className="text-xs">👤 Citizen Login</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input
                      type="radio"
                      name="loginType"
                      value="business"
                      checked={loginType === "business"}
                      onChange={(e) => setLoginType(e.target.value)}
                    />
                    <span className="text-xs">🏢 Business Login</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input
                      type="radio"
                      name="loginType"
                      value="government"
                      checked={loginType === "government"}
                      onChange={(e) => setLoginType(e.target.value)}
                    />
                    <span className="text-xs">🏛️ Government Employee</span>
                  </label>
                </div>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold mb-1">Username/Email:</label>
                  <input
                    type="text"
                    className="classic-input w-full"
                    placeholder="Enter your username or email"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1">Password:</label>
                  <input
                    type="password"
                    className="classic-input w-full"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>

                <div className="flex items-center justify-between">
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} />
                    <span className="text-xs">Remember me</span>
                  </label>
                  <a href="#" className="text-xs text-blue-600 hover:underline">
                    Forgot Password?
                  </a>
                </div>

                <div className="space-y-2">
                  <button type="submit" className="classic-button w-full">
                    🔐 Secure Login
                  </button>
                  <button type="button" className="classic-button w-full">
                    📱 Login with Digital Signature
                  </button>
                </div>
              </form>

              <hr className="my-4" />

              <div className="text-center">
                <p className="text-xs text-gray-600 mb-2">Don't have an account?</p>
                <button className="classic-button">📝 Register New Account</button>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="classic-panel">
              <div className="classic-nav mb-2">
                <h2 className="font-bold text-xs">🔒 Security Information</h2>
              </div>
              <div className="p-3 space-y-3">
                <div className="classic-inset-panel bg-green-50">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="text-green-600">🔐</span>
                    <span className="font-bold text-xs">256-bit SSL Encryption</span>
                  </div>
                  <p className="text-xs text-gray-600">
                    All login sessions are protected with military-grade encryption.
                  </p>
                </div>

                <div className="classic-inset-panel bg-blue-50">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="text-blue-600">🛡️</span>
                    <span className="font-bold text-xs">Multi-Factor Authentication</span>
                  </div>
                  <p className="text-xs text-gray-600">Optional SMS and email verification for enhanced security.</p>
                </div>

                <div className="classic-inset-panel bg-yellow-50">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="text-yellow-600">⚠️</span>
                    <span className="font-bold text-xs">Security Guidelines</span>
                  </div>
                  <ul className="text-xs text-gray-600 space-y-1">
                    <li>• Never share your login credentials</li>
                    <li>• Always logout after your session</li>
                    <li>• Use strong, unique passwords</li>
                    <li>• Report suspicious activities immediately</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="classic-panel">
              <div className="classic-nav mb-2">
                <h2 className="font-bold text-xs">📞 Need Help?</h2>
              </div>
              <div className="p-3 space-y-2">
                <div className="text-xs">
                  <strong>Helpdesk:</strong> 1800-123-4567
                </div>
                <div className="text-xs">
                  <strong>Email:</strong> support@upm.gov
                </div>
                <div className="text-xs">
                  <strong>Hours:</strong> 24/7 Support Available
                </div>
                <button className="classic-button w-full mt-2">💬 Live Chat Support</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
