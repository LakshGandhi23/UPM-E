"use client"
import { useState } from "react"
import type React from "react"
import { useParams } from "next/navigation"
import Header from "@/components/header"
import Navigation from "@/components/navigation"
import UrgentBanner from "@/components/urgent-banner"
import Footer from "@/components/footer"

const businessServiceDetails = {
  "company-registration": {
    name: "Company Registration",
    icon: "🏢",
    description: "Register your company under the Companies Act 2013 with complete legal compliance",
    category: "Business Registration & Licensing",
    fee: "₹4,000 + Government fees",
    processingTime: "15-20 working days",
    complexity: "Medium",
    documents: [
      "PAN Card of all directors",
      "Aadhaar Card of all directors",
      "Passport size photographs",
      "Address proof of registered office",
      "Rent agreement/NOC from owner",
      "Utility bills of registered office",
      "Digital Signature Certificate (DSC)",
      "Director Identification Number (DIN)",
    ],
    steps: [
      "Obtain Digital Signature Certificate (DSC) for all directors",
      "Apply for Director Identification Number (DIN)",
      "Check company name availability on MCA portal",
      "File incorporation documents (MOA, AOA, etc.)",
      "Pay government fees and stamp duty",
      "Receive Certificate of Incorporation",
      "Apply for PAN and TAN of the company",
      "Open company bank account",
    ],
    eligibility: "Minimum 2 directors required, at least one must be Indian resident",
    helpline: "1800-103-0025",
    benefits: [
      "Limited liability protection",
      "Separate legal entity status",
      "Easy to raise capital",
      "Tax benefits and deductions",
      "Perpetual succession",
      "Enhanced credibility",
    ],
    governmentFees: {
      "Authorized Capital up to ₹1 Lakh": "₹4,000",
      "Authorized Capital ₹1-5 Lakhs": "₹5,000",
      "Authorized Capital ₹5-25 Lakhs": "₹8,000",
      "Authorized Capital above ₹25 Lakhs": "₹25,000",
    },
  },
  "gst-registration": {
    name: "GST Registration",
    icon: "💰",
    description: "Register for Goods and Services Tax (GST) for your business operations",
    category: "Tax & Financial Services",
    fee: "Free (Government registration)",
    processingTime: "3-7 working days",
    complexity: "Medium",
    documents: [
      "PAN Card of business/proprietor",
      "Aadhaar Card of authorized signatory",
      "Business registration certificate",
      "Address proof of business premises",
      "Bank account statement",
      "Rent agreement/ownership proof",
      "Photographs of authorized signatory",
      "Board resolution (for companies)",
    ],
    steps: [
      "Visit GST portal and create account",
      "Fill GST registration application (REG-01)",
      "Upload required documents",
      "Submit application and get ARN",
      "Verification by GST officer",
      "Receive GSTIN certificate",
      "Download GST certificate",
      "Start GST compliant invoicing",
    ],
    eligibility: "Businesses with turnover above ₹40 lakhs (₹20 lakhs for special states)",
    helpline: "1800-103-4786",
    benefits: [
      "Legal compliance for business",
      "Input tax credit benefits",
      "Nationwide business operations",
      "Enhanced business credibility",
      "Easy interstate transactions",
      "Government tender eligibility",
    ],
    gstTypes: {
      "Regular GST": "For normal businesses",
      "Composition Scheme": "For small businesses (simplified compliance)",
      "Casual Taxable Person": "For temporary business",
      "Non-Resident Taxable Person": "For foreign businesses",
    },
  },
  msme: {
    name: "MSME Registration",
    icon: "🏭",
    description: "Register as Micro, Small & Medium Enterprise for government benefits and schemes",
    category: "Business Registration & Licensing",
    fee: "Free",
    processingTime: "1-2 working days",
    complexity: "Low",
    documents: [
      "Aadhaar Card of proprietor/partner/director",
      "PAN Card of business",
      "Business address proof",
      "Bank account details",
      "Investment details in plant & machinery",
      "Previous year turnover details",
      "Partnership deed (if applicable)",
      "Incorporation certificate (for companies)",
    ],
    steps: [
      "Visit Udyam Registration portal",
      "Fill online application form",
      "Enter Aadhaar and PAN details",
      "Provide business and investment details",
      "Submit self-declaration",
      "Receive Udyam Registration Certificate",
      "Download and print certificate",
      "Use certificate for availing benefits",
    ],
    eligibility: "Any micro, small or medium enterprise as per MSME criteria",
    helpline: "1800-180-6763",
    benefits: [
      "Priority sector lending from banks",
      "Collateral-free loans up to ₹1 crore",
      "Lower interest rates on loans",
      "Government tender preferences",
      "Subsidy on patent registration",
      "Exemption from various compliances",
      "Market development assistance",
      "Technology upgradation support",
    ],
    msmeCategories: {
      "Micro Enterprise": "Investment up to ₹1 crore, Turnover up to ₹5 crore",
      "Small Enterprise": "Investment up to ₹10 crore, Turnover up to ₹50 crore",
      "Medium Enterprise": "Investment up to ₹50 crore, Turnover up to ₹250 crore",
    },
  },
}

export default function BusinessServiceDetail() {
  const params = useParams()
  const serviceKey = params.service as string
  const service = businessServiceDetails[serviceKey as keyof typeof businessServiceDetails]
  const [activeTab, setActiveTab] = useState("overview")
  const [applicationData, setApplicationData] = useState({
    businessName: "",
    businessType: "",
    email: "",
    phone: "",
    address: "",
    authorizedCapital: "",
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
      "Business application submitted successfully! Reference ID: BIZ" +
        Math.random().toString(36).substr(2, 9).toUpperCase(),
    )
  }

  return (
    <div className="min-h-screen bg-gray-100 font-sans text-sm">
      <Header />
      <UrgentBanner />
      <Navigation />

      <div className="max-w-full mx-auto p-4">
        <div className="bg-white border-2 border-gray-400 shadow-lg">
          <div className="bg-gradient-to-r from-green-600 to-green-700 text-white px-4 py-3 border-b-2 border-green-800">
            <div className="flex items-center space-x-3">
              <span className="text-2xl">{service.icon}</span>
              <div>
                <h1 className="text-xl font-bold">{service.name}</h1>
                <p className="text-green-200 text-sm">{service.category}</p>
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
                { id: "benefits", label: "Benefits" },
                { id: "apply", label: "Apply Online" },
                { id: "track", label: "Track Status" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? "border-green-600 text-green-600 bg-green-50"
                      : "border-transparent text-gray-600 hover:text-green-600 hover:border-green-300"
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

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="bg-green-50 border border-green-200 p-4">
                    <h3 className="font-bold text-green-800 mb-2">💰 Service Fee</h3>
                    <p className="text-green-600">{service.fee}</p>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 p-4">
                    <h3 className="font-bold text-blue-800 mb-2">⏱️ Processing Time</h3>
                    <p className="text-blue-600">{service.processingTime}</p>
                  </div>
                  <div className="bg-purple-50 border border-purple-200 p-4">
                    <h3 className="font-bold text-purple-800 mb-2">📊 Complexity</h3>
                    <p className="text-purple-600">{service.complexity}</p>
                  </div>
                  <div className="bg-orange-50 border border-orange-200 p-4">
                    <h3 className="font-bold text-orange-800 mb-2">📞 Helpline</h3>
                    <p className="text-orange-600">{service.helpline}</p>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-gray-800 mb-3">Eligibility Criteria</h3>
                  <p className="text-gray-600 bg-gray-50 p-3 border border-gray-200">{service.eligibility}</p>
                </div>

                {/* Additional service-specific information */}
                {service.governmentFees && (
                  <div>
                    <h3 className="font-bold text-gray-800 mb-3">Government Fee Structure</h3>
                    <div className="bg-blue-50 border border-blue-200 p-4">
                      {Object.entries(service.governmentFees).map(([category, fee], index) => (
                        <div key={index} className="flex justify-between py-1">
                          <span className="text-blue-800">{category}:</span>
                          <span className="font-bold text-blue-600">{fee}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {service.gstTypes && (
                  <div>
                    <h3 className="font-bold text-gray-800 mb-3">GST Registration Types</h3>
                    <div className="bg-green-50 border border-green-200 p-4">
                      {Object.entries(service.gstTypes).map(([type, description], index) => (
                        <div key={index} className="mb-2">
                          <span className="font-bold text-green-800">{type}:</span>
                          <span className="text-green-600 ml-2">{description}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {service.msmeCategories && (
                  <div>
                    <h3 className="font-bold text-gray-800 mb-3">MSME Categories</h3>
                    <div className="bg-purple-50 border border-purple-200 p-4">
                      {Object.entries(service.msmeCategories).map(([category, criteria], index) => (
                        <div key={index} className="mb-2">
                          <span className="font-bold text-purple-800">{category}:</span>
                          <span className="text-purple-600 ml-2">{criteria}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === "documents" && (
              <div>
                <h2 className="text-lg font-bold text-gray-800 mb-4">Required Documents</h2>
                <div className="space-y-3">
                  {service.documents.map((doc, index) => (
                    <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 border border-gray-200">
                      <span className="text-green-600">📄</span>
                      <span className="flex-1">{doc}</span>
                      <span className="text-xs text-gray-500">Required</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200">
                  <h4 className="font-bold text-yellow-800 mb-2">📋 Document Guidelines</h4>
                  <ul className="text-sm text-yellow-700 space-y-1">
                    <li>• All documents should be clear and legible</li>
                    <li>• Self-attested copies are acceptable for online submission</li>
                    <li>• Original documents may be required for verification</li>
                    <li>• Documents should be in PDF format (max 2MB each)</li>
                    <li>• Ensure all information matches across documents</li>
                  </ul>
                </div>
              </div>
            )}

            {activeTab === "process" && (
              <div>
                <h2 className="text-lg font-bold text-gray-800 mb-4">Step-by-Step Process</h2>
                <div className="space-y-4">
                  {service.steps.map((step, index) => (
                    <div key={index} className="flex items-start space-x-4 p-4 bg-white border border-gray-300">
                      <div className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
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

            {activeTab === "benefits" && (
              <div>
                <h2 className="text-lg font-bold text-gray-800 mb-4">Key Benefits</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {service.benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center space-x-3 p-3 bg-green-50 border border-green-200">
                      <span className="text-green-600">✅</span>
                      <span className="text-green-800">{benefit}</span>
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
                      <label className="block text-sm font-bold text-gray-700 mb-2">Business Name *</label>
                      <input
                        type="text"
                        className="w-full p-2 border-2 border-gray-300 text-sm"
                        value={applicationData.businessName}
                        onChange={(e) => setApplicationData({ ...applicationData, businessName: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Business Type *</label>
                      <select
                        className="w-full p-2 border-2 border-gray-300 text-sm"
                        value={applicationData.businessType}
                        onChange={(e) => setApplicationData({ ...applicationData, businessType: e.target.value })}
                        required
                      >
                        <option value="">Select Business Type</option>
                        <option value="private-limited">Private Limited Company</option>
                        <option value="public-limited">Public Limited Company</option>
                        <option value="llp">Limited Liability Partnership</option>
                        <option value="partnership">Partnership Firm</option>
                        <option value="proprietorship">Sole Proprietorship</option>
                      </select>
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
                    <div className="md:col-span-2">
                      <label className="block text-sm font-bold text-gray-700 mb-2">Registered Office Address *</label>
                      <textarea
                        className="w-full p-2 border-2 border-gray-300 text-sm h-20"
                        value={applicationData.address}
                        onChange={(e) => setApplicationData({ ...applicationData, address: e.target.value })}
                        required
                      />
                    </div>
                    {serviceKey === "company-registration" && (
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Authorized Capital *</label>
                        <select
                          className="w-full p-2 border-2 border-gray-300 text-sm"
                          value={applicationData.authorizedCapital}
                          onChange={(e) =>
                            setApplicationData({ ...applicationData, authorizedCapital: e.target.value })
                          }
                          required
                        >
                          <option value="">Select Authorized Capital</option>
                          <option value="1lakh">Up to ₹1 Lakh</option>
                          <option value="5lakh">₹1 Lakh to ₹5 Lakh</option>
                          <option value="25lakh">₹5 Lakh to ₹25 Lakh</option>
                          <option value="above25lakh">Above ₹25 Lakh</option>
                        </select>
                      </div>
                    )}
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
                      I agree to the terms and conditions, privacy policy, and declare that all information provided is
                      accurate
                    </label>
                  </div>

                  <div className="flex space-x-4">
                    <button
                      type="button"
                      onClick={handleSubmitApplication}
                      className="bg-green-600 text-white px-6 py-2 hover:bg-green-700 transition-colors"
                    >
                      Submit Application
                    </button>
                    <button
                      type="button"
                      className="bg-gray-300 text-gray-700 px-6 py-2 hover:bg-gray-400 transition-colors"
                    >
                      Save as Draft
                    </button>
                    <button
                      type="button"
                      className="bg-blue-600 text-white px-6 py-2 hover:bg-blue-700 transition-colors"
                    >
                      Get Consultation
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
                        placeholder="Enter your reference ID (e.g., BIZ123456789)"
                        className="flex-1 p-2 border-2 border-gray-300 text-sm"
                      />
                      <button className="bg-green-600 text-white px-4 py-2 hover:bg-green-700 transition-colors">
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
                        <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                        <div>
                          <p className="text-sm font-medium">Fee Payment Confirmed</p>
                          <p className="text-xs text-gray-500">17 Jan 2001, 9:00 AM</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
                        <div>
                          <p className="text-sm font-medium">Under Government Review</p>
                          <p className="text-xs text-gray-500">18 Jan 2001, 11:30 AM</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-4 h-4 bg-gray-300 rounded-full"></div>
                        <div>
                          <p className="text-sm font-medium text-gray-500">Certificate Generation</p>
                          <p className="text-xs text-gray-400">Expected: 25 Jan 2001</p>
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
