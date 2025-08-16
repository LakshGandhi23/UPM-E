"use client"
import { useState } from "react"
import type React from "react"
import Header from "@/components/header"
import Navigation from "@/components/navigation"
import UrgentBanner from "@/components/urgent-banner"
import Footer from "@/components/footer"

const documentCategories = [
  {
    category: "Government Forms",
    icon: "📋",
    description: "Official forms for various government services",
    documents: [
      {
        name: "Income Tax Return Form (ITR-1)",
        description: "For individuals with salary and other income",
        format: "PDF",
        size: "2.3 MB",
        downloads: 234567,
        lastUpdated: "15 Jan 2001",
        language: ["English", "Hindi"],
        fillable: true,
      },
      {
        name: "Passport Application Form",
        description: "Form for new passport application",
        format: "PDF",
        size: "1.8 MB",
        downloads: 123456,
        lastUpdated: "12 Jan 2001",
        language: ["English", "Hindi", "Regional"],
        fillable: true,
      },
      {
        name: "Driving License Application Form",
        description: "Form for driving license application",
        format: "PDF",
        size: "1.2 MB",
        downloads: 345678,
        lastUpdated: "10 Jan 2001",
        language: ["English", "Hindi"],
        fillable: true,
      },
      {
        name: "Property Registration Form",
        description: "Form for property registration",
        format: "PDF",
        size: "2.1 MB",
        downloads: 87654,
        lastUpdated: "08 Jan 2001",
        language: ["English", "Hindi"],
        fillable: true,
      },
      {
        name: "Business Registration Form",
        description: "Form for business registration",
        format: "PDF",
        size: "1.9 MB",
        downloads: 156789,
        lastUpdated: "05 Jan 2001",
        language: ["English", "Hindi"],
        fillable: true,
      },
    ],
  },
  {
    category: "Certificates & Documents",
    icon: "📜",
    description: "Sample certificates and official documents",
    documents: [
      {
        name: "Birth Certificate Sample",
        description: "Sample format of birth certificate",
        format: "PDF",
        size: "0.8 MB",
        downloads: 98765,
        lastUpdated: "14 Jan 2001",
        language: ["English", "Hindi"],
        fillable: false,
      },
      {
        name: "Income Certificate Sample",
        description: "Sample format of income certificate",
        format: "PDF",
        size: "0.6 MB",
        downloads: 76543,
        lastUpdated: "13 Jan 2001",
        language: ["English", "Hindi"],
        fillable: false,
      },
      {
        name: "Caste Certificate Sample",
        description: "Sample format of caste certificate",
        format: "PDF",
        size: "0.7 MB",
        downloads: 65432,
        lastUpdated: "11 Jan 2001",
        language: ["English", "Hindi"],
        fillable: false,
      },
      {
        name: "Domicile Certificate Sample",
        description: "Sample format of domicile certificate",
        format: "PDF",
        size: "0.5 MB",
        downloads: 54321,
        lastUpdated: "09 Jan 2001",
        language: ["English", "Hindi"],
        fillable: false,
      },
    ],
  },
  {
    category: "User Guides & Manuals",
    icon: "📖",
    description: "Step-by-step guides and instruction manuals",
    documents: [
      {
        name: "Digital Signature Setup Guide",
        description: "Complete guide to setup digital signature",
        format: "PDF",
        size: "3.2 MB",
        downloads: 187654,
        lastUpdated: "16 Jan 2001",
        language: ["English", "Hindi"],
        fillable: false,
      },
      {
        name: "Online Tax Filing Manual",
        description: "Step-by-step tax filing guide",
        format: "PDF",
        size: "4.1 MB",
        downloads: 298765,
        lastUpdated: "15 Jan 2001",
        language: ["English", "Hindi"],
        fillable: false,
      },
      {
        name: "GST Registration Guide",
        description: "Complete GST registration process",
        format: "PDF",
        size: "2.8 MB",
        downloads: 176543,
        lastUpdated: "14 Jan 2001",
        language: ["English", "Hindi"],
        fillable: false,
      },
      {
        name: "Passport Application Guide",
        description: "Complete passport application process",
        format: "PDF",
        size: "3.5 MB",
        downloads: 165432,
        lastUpdated: "12 Jan 2001",
        language: ["English", "Hindi"],
        fillable: false,
      },
    ],
  },
  {
    category: "Legal Documents",
    icon: "⚖️",
    description: "Legal templates and official documents",
    documents: [
      {
        name: "Affidavit Template",
        description: "General purpose affidavit template",
        format: "PDF",
        size: "0.9 MB",
        downloads: 143210,
        lastUpdated: "13 Jan 2001",
        language: ["English", "Hindi"],
        fillable: true,
      },
      {
        name: "Power of Attorney Template",
        description: "General power of attorney template",
        format: "PDF",
        size: "1.1 MB",
        downloads: 87654,
        lastUpdated: "11 Jan 2001",
        language: ["English", "Hindi"],
        fillable: true,
      },
      {
        name: "Partnership Deed Template",
        description: "Partnership agreement template",
        format: "PDF",
        size: "1.5 MB",
        downloads: 65432,
        lastUpdated: "10 Jan 2001",
        language: ["English", "Hindi"],
        fillable: true,
      },
      {
        name: "Rent Agreement Template",
        description: "House rent agreement template",
        format: "PDF",
        size: "1.3 MB",
        downloads: 198765,
        lastUpdated: "08 Jan 2001",
        language: ["English", "Hindi"],
        fillable: true,
      },
    ],
  },
  {
    category: "Policy Documents",
    icon: "📋",
    description: "Government policies and circulars",
    documents: [
      {
        name: "Digital India Policy 2001",
        description: "Complete digital governance policy",
        format: "PDF",
        size: "5.2 MB",
        downloads: 76543,
        lastUpdated: "01 Jan 2001",
        language: ["English", "Hindi"],
        fillable: false,
      },
      {
        name: "E-Governance Guidelines",
        description: "Guidelines for e-governance implementation",
        format: "PDF",
        size: "3.8 MB",
        downloads: 54321,
        lastUpdated: "02 Jan 2001",
        language: ["English"],
        fillable: false,
      },
      {
        name: "Cyber Security Policy",
        description: "National cyber security framework",
        format: "PDF",
        size: "4.1 MB",
        downloads: 43210,
        lastUpdated: "03 Jan 2001",
        language: ["English"],
        fillable: false,
      },
    ],
  },
  {
    category: "Mobile Apps",
    icon: "📱",
    description: "Government mobile applications",
    documents: [
      {
        name: "UPM Gov App (Android)",
        description: "Official government app for Android",
        format: "APK",
        size: "25.3 MB",
        downloads: 456789,
        lastUpdated: "16 Jan 2001",
        language: ["Multi-language"],
        fillable: false,
      },
      {
        name: "UPM Gov App (iOS)",
        description: "Official government app for iOS",
        format: "IPA",
        size: "28.1 MB",
        downloads: 234567,
        lastUpdated: "16 Jan 2001",
        language: ["Multi-language"],
        fillable: false,
      },
      {
        name: "Digital Signature App",
        description: "Mobile app for digital signatures",
        format: "APK",
        size: "15.2 MB",
        downloads: 123456,
        lastUpdated: "14 Jan 2001",
        language: ["English", "Hindi"],
        fillable: false,
      },
    ],
  },
]

const popularDownloads = [
  { name: "Online Tax Filing Manual", downloads: 298765, category: "User Guides" },
  { name: "Income Tax Return Form (ITR-1)", downloads: 234567, category: "Government Forms" },
  { name: "Rent Agreement Template", downloads: 198765, category: "Legal Documents" },
  { name: "Digital Signature Setup Guide", downloads: 187654, category: "User Guides" },
  { name: "GST Registration Guide", downloads: 176543, category: "User Guides" },
]

const recentUpdates = [
  { name: "Digital Signature Setup Guide", date: "16 Jan 2001", type: "Updated" },
  { name: "Income Tax Return Form (ITR-1)", date: "15 Jan 2001", type: "Updated" },
  { name: "Online Tax Filing Manual", date: "15 Jan 2001", type: "Updated" },
  { name: "GST Registration Guide", date: "14 Jan 2001", type: "Updated" },
  { name: "Birth Certificate Sample", date: "14 Jan 2001", type: "New" },
]

export default function Documents() {
  const [selectedCategory, setSelectedCategory] = useState(0)
  const [searchTerm, setSearchTerm] = useState("")
  const [languageFilter, setLanguageFilter] = useState("All")
  const [formatFilter, setFormatFilter] = useState("All")
  const [userDocuments, setUserDocuments] = useState<File[]>([])

  const filteredDocuments = documentCategories[selectedCategory].documents.filter((doc) => {
    const matchesSearch =
      doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesLanguage = languageFilter === "All" || doc.language.includes(languageFilter)
    const matchesFormat = formatFilter === "All" || doc.format === formatFilter
    return matchesSearch && matchesLanguage && matchesFormat
  })

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || [])
    setUserDocuments((prev) => [...prev, ...files])
  }

  const handleDownload = (docName: string) => {
    alert(`Downloading: ${docName}`)
  }

  return (
    <div className="min-h-screen bg-gray-100 font-sans text-sm">
      <Header />
      <UrgentBanner />
      <Navigation />

      <div className="max-w-full mx-auto p-4">
        {/* Page Header */}
        <div className="bg-white border-2 border-gray-400 shadow-lg mb-4">
          <div className="bg-gradient-to-r from-purple-600 to-purple-700 text-white px-4 py-3 border-b-2 border-purple-800">
            <h1 className="text-xl font-bold">📁 Document Management Center</h1>
            <p className="text-purple-200 text-sm">Download forms, upload documents, and manage your digital files</p>
          </div>

          {/* Document Statistics */}
          <div className="p-4 bg-gradient-to-r from-purple-50 to-blue-50">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
              <div className="bg-white border border-purple-200 p-3">
                <div className="text-lg font-bold text-purple-800">1,247</div>
                <div className="text-xs text-gray-600">Total Documents</div>
              </div>
              <div className="bg-white border border-blue-200 p-3">
                <div className="text-lg font-bold text-blue-800">2.3M+</div>
                <div className="text-xs text-gray-600">Downloads</div>
              </div>
              <div className="bg-white border border-green-200 p-3">
                <div className="text-lg font-bold text-green-800">156</div>
                <div className="text-xs text-gray-600">Forms Available</div>
              </div>
              <div className="bg-white border border-orange-200 p-3">
                <div className="text-lg font-bold text-orange-800">24/7</div>
                <div className="text-xs text-gray-600">Availability</div>
              </div>
              <div className="bg-white border border-red-200 p-3">
                <div className="text-lg font-bold text-red-800">15</div>
                <div className="text-xs text-gray-600">Languages</div>
              </div>
            </div>
          </div>
        </div>

        {/* Popular Downloads */}
        <div className="bg-white border-2 border-gray-400 shadow-lg mb-4">
          <div className="bg-gradient-to-r from-green-600 to-green-700 text-white px-4 py-2 border-b-2 border-green-800">
            <h2 className="font-bold">🔥 Most Downloaded Documents</h2>
          </div>
          <div className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
              {popularDownloads.map((doc, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-b from-green-50 to-green-100 border border-green-300 p-3 text-center cursor-pointer hover:bg-green-200"
                  onClick={() => handleDownload(doc.name)}
                >
                  <div className="font-bold text-sm text-green-800">{doc.name}</div>
                  <div className="text-xs text-gray-600 mt-1">{doc.downloads.toLocaleString()} downloads</div>
                  <div className="text-xs text-green-600">{doc.category}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Updates */}
        <div className="bg-white border-2 border-gray-400 shadow-lg mb-4">
          <div className="bg-gradient-to-r from-orange-600 to-orange-700 text-white px-4 py-2 border-b-2 border-orange-800">
            <h2 className="font-bold">🆕 Recent Updates</h2>
          </div>
          <div className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
              {recentUpdates.map((update, index) => (
                <div key={index} className="bg-orange-50 border border-orange-200 p-3">
                  <div className="font-bold text-sm text-orange-800">{update.name}</div>
                  <div className="text-xs text-gray-600 mt-1">{update.date}</div>
                  <div className={`text-xs font-bold ${update.type === "New" ? "text-green-600" : "text-blue-600"}`}>
                    {update.type}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* User Document Upload */}
        <div className="bg-white border-2 border-gray-400 shadow-lg mb-4">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-2 border-b-2 border-blue-800">
            <h2 className="font-bold">📤 Upload Your Documents</h2>
          </div>
          <div className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-bold text-gray-800 mb-3">Upload Documents for Verification</h3>
                <input
                  type="file"
                  multiple
                  accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                  onChange={handleFileUpload}
                  className="w-full p-2 border-2 border-gray-300 text-sm mb-3"
                />
                <div className="text-xs text-gray-600 mb-3">
                  Supported formats: PDF, JPG, PNG, DOC, DOCX (Max 5MB each)
                </div>
                {userDocuments.length > 0 && (
                  <div>
                    <h4 className="font-bold text-sm mb-2">Uploaded Documents:</h4>
                    <div className="space-y-1">
                      {userDocuments.map((file, index) => (
                        <div key={index} className="flex items-center justify-between bg-gray-50 p-2 border">
                          <span className="text-xs">{file.name}</span>
                          <span className="text-xs text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              <div>
                <h3 className="font-bold text-gray-800 mb-3">Document Services</h3>
                <div className="space-y-2">
                  <button className="w-full bg-blue-600 text-white p-2 text-sm hover:bg-blue-700">
                    📝 Digital Signature Service
                  </button>
                  <button className="w-full bg-green-600 text-white p-2 text-sm hover:bg-green-700">
                    ✅ Document Verification
                  </button>
                  <button className="w-full bg-purple-600 text-white p-2 text-sm hover:bg-purple-700">
                    📄 PDF Conversion
                  </button>
                  <button className="w-full bg-orange-600 text-white p-2 text-sm hover:bg-orange-700">
                    🔒 Document Encryption
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Documents Section */}
        <div className="bg-white border-2 border-gray-400 shadow-lg">
          <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 text-white px-4 py-2 border-b-2 border-indigo-800">
            <h2 className="font-bold">📚 Document Library</h2>
          </div>

          <div className="p-4">
            {/* Search and Filters */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
              <div className="md:col-span-2">
                <input
                  type="text"
                  placeholder="🔍 Search documents..."
                  className="w-full p-3 border-2 border-gray-300 text-sm"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div>
                <select
                  className="w-full p-3 border-2 border-gray-300 text-sm"
                  value={languageFilter}
                  onChange={(e) => setLanguageFilter(e.target.value)}
                >
                  <option value="All">All Languages</option>
                  <option value="English">English</option>
                  <option value="Hindi">Hindi</option>
                  <option value="Regional">Regional Languages</option>
                </select>
              </div>
              <div>
                <select
                  className="w-full p-3 border-2 border-gray-300 text-sm"
                  value={formatFilter}
                  onChange={(e) => setFormatFilter(e.target.value)}
                >
                  <option value="All">All Formats</option>
                  <option value="PDF">PDF</option>
                  <option value="APK">APK</option>
                  <option value="IPA">IPA</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-12 gap-4">
              {/* Category Sidebar */}
              <div className="col-span-12 md:col-span-3">
                <div className="bg-gray-50 border-2 border-gray-300 p-3">
                  <h3 className="font-bold text-sm mb-3 text-gray-800">📂 Document Categories</h3>
                  <div className="space-y-1">
                    {documentCategories.map((category, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedCategory(index)}
                        className={`w-full text-left p-2 text-xs border transition-colors ${
                          selectedCategory === index
                            ? "bg-purple-600 text-white border-purple-800"
                            : "bg-white text-gray-800 border-gray-300 hover:bg-purple-50"
                        }`}
                      >
                        <span className="mr-2">{category.icon}</span>
                        <div className="text-xs">{category.category}</div>
                        <span className="float-right text-xs">({category.documents.length})</span>
                      </button>
                    ))}
                  </div>

                  {/* Quick Actions */}
                  <div className="mt-6">
                    <h4 className="font-bold text-sm mb-2 text-gray-800">⚡ Quick Actions</h4>
                    <div className="space-y-1 text-xs">
                      <div className="text-blue-600 hover:underline cursor-pointer">• Bulk Download</div>
                      <div className="text-blue-600 hover:underline cursor-pointer">• Document Search</div>
                      <div className="text-blue-600 hover:underline cursor-pointer">• My Downloads</div>
                      <div className="text-blue-600 hover:underline cursor-pointer">• Upload History</div>
                      <div className="text-blue-600 hover:underline cursor-pointer">• Digital Signature</div>
                      <div className="text-blue-600 hover:underline cursor-pointer">• Help & Support</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Documents List */}
              <div className="col-span-12 md:col-span-9">
                <div className="bg-white border-2 border-gray-400 shadow-lg">
                  <div className="bg-gradient-to-r from-teal-600 to-teal-700 text-white px-4 py-2 border-b-2 border-teal-800">
                    <h3 className="font-bold">
                      {documentCategories[selectedCategory].icon} {documentCategories[selectedCategory].category}
                    </h3>
                    <p className="text-teal-200 text-xs">{documentCategories[selectedCategory].description}</p>
                  </div>

                  <div className="p-4">
                    <div className="grid gap-4">
                      {filteredDocuments.map((doc, index) => (
                        <div key={index} className="border-2 border-gray-300 p-4 hover:bg-purple-50 transition-colors">
                          <div className="flex justify-between items-start mb-2">
                            <div className="flex-1">
                              <h4 className="font-bold text-purple-800 text-base">{doc.name}</h4>
                              <p className="text-gray-600 text-sm mt-1">{doc.description}</p>
                            </div>
                            <div className="flex space-x-2">
                              {doc.fillable && (
                                <span className="bg-green-100 text-green-800 px-2 py-1 text-xs rounded">Fillable</span>
                              )}
                              <span className="bg-blue-100 text-blue-800 px-2 py-1 text-xs rounded">{doc.format}</span>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 md:grid-cols-6 gap-4 text-xs mb-3">
                            <div>
                              <span className="font-bold text-gray-700">📁 Size:</span>
                              <div className="text-blue-600">{doc.size}</div>
                            </div>
                            <div>
                              <span className="font-bold text-gray-700">📥 Downloads:</span>
                              <div className="text-green-600">{doc.downloads.toLocaleString()}</div>
                            </div>
                            <div>
                              <span className="font-bold text-gray-700">📅 Updated:</span>
                              <div className="text-purple-600">{doc.lastUpdated}</div>
                            </div>
                            <div>
                              <span className="font-bold text-gray-700">🌐 Languages:</span>
                              <div className="text-orange-600">{doc.language.join(", ")}</div>
                            </div>
                            <div>
                              <span className="font-bold text-gray-700">📄 Format:</span>
                              <div className="text-red-600">{doc.format}</div>
                            </div>
                            <div>
                              <button
                                onClick={() => handleDownload(doc.name)}
                                className="bg-purple-600 text-white px-3 py-1 hover:bg-purple-700 transition-colors"
                              >
                                Download →
                              </button>
                            </div>
                          </div>

                          <div className="flex space-x-2 text-xs">
                            <button className="text-blue-600 hover:underline">👁️ Preview</button>
                            <button className="text-blue-600 hover:underline">📧 Email Link</button>
                            <button className="text-blue-600 hover:underline">📱 Mobile View</button>
                            <button className="text-blue-600 hover:underline">🔗 Share</button>
                            <button className="text-blue-600 hover:underline">❤️ Add to Favorites</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
