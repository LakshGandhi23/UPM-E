"use client"
import { useState } from "react"
import type React from "react"

import { useParams } from "next/navigation"
import Header from "@/components/header"
import Navigation from "@/components/navigation"
import UrgentBanner from "@/components/urgent-banner"
import Footer from "@/components/footer"

const serviceDetails = {
  "income-tax": {
    name: "Income Tax Filing",
    icon: "💰",
    description: "File your Income Tax Return (ITR) online with digital signature support",
    category: "Financial Services",
    fee: "Free",
    processingTime: "Instant",
    documents: [
      "Form 16 from employer",
      "Bank statements",
      "Investment proofs (80C, 80D, etc.)",
      "PAN Card",
      "Aadhaar Card",
    ],
    steps: [
      "Login with PAN and password",
      "Select appropriate ITR form",
      "Fill income details",
      "Add deductions and exemptions",
      "Calculate tax liability",
      "Submit with digital signature",
    ],
    eligibility: "All Indian citizens with taxable income",
    helpline: "1800-103-0025",
  },
  passport: {
    name: "Passport Services",
    icon: "📘",
    description: "Apply for new passport, renewal, or other passport-related services",
    category: "Identity & Documentation",
    fee: "₹1,500 (36 pages), ₹2,000 (60 pages)",
    processingTime: "30 days (normal), 7 days (tatkal)",
    documents: [
      "Birth certificate",
      "Address proof",
      "Identity proof",
      "Photographs (2 copies)",
      "Existing passport (for renewal)",
    ],
    steps: [
      "Fill online application form",
      "Pay fees online",
      "Book appointment at PSK",
      "Visit PSK with documents",
      "Biometric verification",
      "Police verification (if required)",
    ],
    eligibility: "Indian citizens of all ages",
    helpline: "1800-258-1800",
  },
  "driving-license": {
    name: "Driving License",
    icon: "🚗",
    description: "Apply for new driving license or renew existing license",
    category: "Transport Services",
    fee: "₹200 (new), ₹200 (renewal)",
    processingTime: "30 days",
    documents: ["Learner's license", "Age proof", "Address proof", "Medical certificate", "Photographs (3 copies)"],
    steps: [
      "Obtain learner's license",
      "Practice driving for 30 days",
      "Fill DL application form",
      "Submit documents and fees",
      "Appear for driving test",
      "Collect driving license",
    ],
    eligibility: "Age 18+ for light vehicles, 20+ for commercial vehicles",
    helpline: "1800-110-321",
  },
  "property-registration": {
    name: "Property Registration",
    icon: "🏠",
    description: "Register property transactions and maintain land records",
    category: "Property & Land",
    fee: "4% of property value + stamp duty",
    processingTime: "30 days",
    documents: [
      "Sale deed",
      "Title documents",
      "Property tax receipts",
      "NOC from society/builder",
      "Identity and address proofs",
    ],
    steps: [
      "Prepare sale deed",
      "Pay stamp duty",
      "Submit documents to registrar",
      "Verification by officials",
      "Registration completion",
      "Collect registered documents",
    ],
    eligibility: "Property buyers and sellers",
    helpline: "1800-180-6030",
  },
}

export default function ServiceDetail() {
  const params = useParams()
  const serviceKey = params.service as string
  const service = serviceDetails[serviceKey as keyof typeof serviceDetails]
  const [activeTab, setActiveTab] = useState("overview")
  const [applicationData, setApplicationData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    documents: [] as File[],
  })

  if (!service) {
    return <div>Service not found</div>
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || [])
    setApplicationData((prev) => ({
      ...prev,
      documents: [...prev.documents, ...files],
    }))
  }

  const handleSubmitApplication = () => {
    alert(
      "Application submitted successfully! Reference ID: UPM" + Math.random().toString(36).substr(2, 9).toUpperCase(),
    )
  }

  return (
    <div className="min-h-screen bg-gray-100 font-sans text-sm">
      <Header />
      <UrgentBanner />
      <Navigation />

      <div className="max-w-full mx-auto p-4">
        <div className="bg-white border-2 border-gray-400 shadow-lg">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-3 border-b-2 border-blue-800">
            <div className="flex items-center space-x-3">
              <span className="text-2xl">{service.icon}</span>
              <div>
                <h1 className="text-xl font-bold">{service.name}</h1>
                <p className="text-blue-200 text-sm">{service.category}</p>
              </div>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="border-b-2 border-gray-300">
            <div className="flex space-x-1 px-4">
              {[
                { id: "overview", label: "Overview" },
                { id: "documents", label: "Documents" },
                { id: "process", label: "Process" },
                { id: "apply", label: "Apply Online" },
                { id: "track", label: "Track Status" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? "border-blue-600 text-blue-600 bg-blue-50"
                      : "border-transparent text-gray-600 hover:text-blue-600 hover:border-blue-300"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="p-6">
            {activeTab === "overview" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-bold text-gray-800 mb-3">Service Overview</h2>
                  <p className="text-gray-600 leading-relaxed">{service.description}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-blue-50 border border-blue-200 p-4">
                    <h3 className="font-bold text-blue-800 mb-2">💰 Service Fee</h3>
                    <p className="text-blue-600">{service.fee}</p>
                  </div>
                  <div className="bg-green-50 border border-green-200 p-4">
                    <h3 className="font-bold text-green-800 mb-2">⏱️ Processing Time</h3>
                    <p className="text-green-600">{service.processingTime}</p>
                  </div>
                  <div className="bg-purple-50 border border-purple-200 p-4">
                    <h3 className="font-bold text-purple-800 mb-2">📞 Helpline</h3>
                    <p className="text-purple-600">{service.helpline}</p>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-gray-800 mb-3">Eligibility Criteria</h3>
                  <p className="text-gray-600 bg-gray-50 p-3 border border-gray-200">{service.eligibility}</p>
                </div>
              </div>
            )}

            {activeTab === "documents" && (
              <div>
                <h2 className="text-lg font-bold text-gray-800 mb-4">Required Documents</h2>
                <div className="space-y-3">
                  {service.documents.map((doc, index) => (
                    <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 border border-gray-200">
                      <span className="text-blue-600">📄</span>
                      <span className="flex-1">{doc}</span>
                      <span className="text-xs text-gray-500">Required</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200">
                  <h4 className="font-bold text-yellow-800 mb-2">📋 Document Guidelines</h4>
                  <ul className="text-sm text-yellow-700 space-y-1">
                    <li>• All documents should be clear and legible</li>
                    <li>• Self-attested copies are acceptable</li>
                    <li>• Original documents may be required for verification</li>
                    <li>• Documents should be in PDF format for online submission</li>
                  </ul>
                </div>
              </div>
            )}

            {activeTab === "process" && (
              <div>
                <h2 className="text-lg font-bold text-gray-800 mb-4">Application Process</h2>
                <div className="space-y-4">
                  {service.steps.map((step, index) => (
                    <div key={index} className="flex items-start space-x-4 p-4 bg-white border border-gray-300">
                      <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <p className="text-gray-700">{step}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "apply" && (
              <div>
                <h2 className="text-lg font-bold text-gray-800 mb-4">Online Application Form</h2>
                <form className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Full Name *</label>
                      <input
                        type="text"
                        className="w-full p-2 border-2 border-gray-300 text-sm"
                        value={applicationData.fullName}
                        onChange={(e) => setApplicationData({ ...applicationData, fullName: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Email Address *</label>
                      <input
                        type="email"
                        className="w-full p-2 border-2 border-gray-300 text-sm"
                        value={applicationData.email}
                        onChange={(e) => setApplicationData({ ...applicationData, email: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number *</label>
                      <input
                        type="tel"
                        className="w-full p-2 border-2 border-gray-300 text-sm"
                        value={applicationData.phone}
                        onChange={(e) => setApplicationData({ ...applicationData, phone: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Address *</label>
                      <textarea
                        className="w-full p-2 border-2 border-gray-300 text-sm h-20"
                        value={applicationData.address}
                        onChange={(e) => setApplicationData({ ...applicationData, address: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Upload Documents</label>
                    <input
                      type="file"
                      multiple
                      accept=".pdf,.jpg,.jpeg,.png"
                      onChange={handleFileUpload}
                      className="w-full p-2 border-2 border-gray-300 text-sm"
                    />
                    {applicationData.documents.length > 0 && (
                      <div className="mt-2">
                        <p className="text-sm text-gray-600">Uploaded files:</p>
                        <ul className="text-xs text-blue-600">
                          {applicationData.documents.map((file, index) => (
                            <li key={index}>• {file.name}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center space-x-2">
                    <input type="checkbox" id="terms" className="w-4 h-4" required />
                    <label htmlFor="terms" className="text-sm text-gray-700">
                      I agree to the terms and conditions and privacy policy
                    </label>
                  </div>

                  <div className="flex space-x-4">
                    <button
                      type="button"
                      onClick={handleSubmitApplication}
                      className="bg-blue-600 text-white px-6 py-2 hover:bg-blue-700 transition-colors"
                    >
                      Submit Application
                    </button>
                    <button
                      type="button"
                      className="bg-gray-300 text-gray-700 px-6 py-2 hover:bg-gray-400 transition-colors"
                    >
                      Save as Draft
                    </button>
                  </div>
                </form>
              </div>
            )}

            {activeTab === "track" && (
              <div>
                <h2 className="text-lg font-bold text-gray-800 mb-4">Track Application Status</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Application Reference ID</label>
                    <div className="flex space-x-2">
                      <input
                        type="text"
                        placeholder="Enter your reference ID (e.g., UPM123456789)"
                        className="flex-1 p-2 border-2 border-gray-300 text-sm"
                      />
                      <button className="bg-blue-600 text-white px-4 py-2 hover:bg-blue-700 transition-colors">
                        Track Status
                      </button>
                    </div>
                  </div>

                  <div className="bg-gray-50 border border-gray-200 p-4">
                    <h3 className="font-bold text-gray-800 mb-3">Sample Status Tracking</h3>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                        <div>
                          <p className="text-sm font-medium">Application Submitted</p>
                          <p className="text-xs text-gray-500">15 Jan 2001, 10:30 AM</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                        <div>
                          <p className="text-sm font-medium">Documents Verified</p>
                          <p className="text-xs text-gray-500">16 Jan 2001, 2:15 PM</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
                        <div>
                          <p className="text-sm font-medium">Under Processing</p>
                          <p className="text-xs text-gray-500">17 Jan 2001, 9:00 AM</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-4 h-4 bg-gray-300 rounded-full"></div>
                        <div>
                          <p className="text-sm font-medium text-gray-500">Approval Pending</p>
                          <p className="text-xs text-gray-400">Expected: 20 Jan 2001</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
