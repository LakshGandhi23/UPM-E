"use client"
import { useState } from "react"
import { useParams } from "next/navigation"
import Header from "@/components/header"
import Navigation from "@/components/navigation"
import UrgentBanner from "@/components/urgent-banner"
import Footer from "@/components/footer"

const documentDetails = {
  "tax-forms": {
    name: "Tax Forms & Documents",
    icon: "💰",
    description: "Income tax forms, GST documents, and tax-related templates",
    documents: [
      {
        name: "Income Tax Return Form (ITR-1) - Sahaj",
        description: "For individuals having income from salary, one house property and other sources",
        fileSize: "2.3 MB",
        format: "PDF",
        version: "AY 2001-02",
        languages: ["English", "Hindi"],
        fillable: true,
        instructions: "Fill this form if your total income is up to Rs. 50 lakhs",
        requiredDocuments: ["Form 16", "Bank statements", "Investment proofs"],
      },
      {
        name: "GST Registration Form (REG-01)",
        description: "Application for registration under GST",
        fileSize: "1.8 MB",
        format: "PDF",
        version: "Latest",
        languages: ["English", "Hindi"],
        fillable: true,
        instructions: "Required for businesses with turnover above Rs. 40 lakhs",
        requiredDocuments: ["PAN Card", "Aadhaar Card", "Business proof"],
      },
    ],
  },
  "legal-templates": {
    name: "Legal Document Templates",
    icon: "⚖️",
    description: "Legal templates, affidavits, and agreement formats",
    documents: [
      {
        name: "General Affidavit Template",
        description: "Standard affidavit format for various purposes",
        fileSize: "0.9 MB",
        format: "PDF",
        version: "Standard",
        languages: ["English", "Hindi"],
        fillable: true,
        instructions: "Fill in the required details and get it notarized",
        requiredDocuments: ["Identity proof", "Address proof"],
      },
      {
        name: "Rent Agreement Template",
        description: "Standard house rent agreement format",
        fileSize: "1.3 MB",
        format: "PDF",
        version: "Standard",
        languages: ["English", "Hindi"],
        fillable: true,
        instructions: "Fill details of landlord, tenant, and property",
        requiredDocuments: ["Property documents", "Identity proofs"],
      },
    ],
  },
}

export default function DocumentCategory() {
  const params = useParams()
  const categoryKey = params.category as string
  const category = documentDetails[categoryKey as keyof typeof documentDetails]
  const [selectedDoc, setSelectedDoc] = useState(0)
  const [previewMode, setPreviewMode] = useState(false)

  if (!category) {
    return <div>Category not found</div>
  }

  const handleDownload = (docName: string) => {
    alert(`Downloading: ${docName}`)
  }

  const handlePreview = (docName: string) => {
    setPreviewMode(true)
    alert(`Opening preview for: ${docName}`)
  }

  return (
    <div className="min-h-screen bg-gray-100 font-sans text-sm">
      <Header />
      <UrgentBanner />
      <Navigation />

      <div className="max-w-full mx-auto p-4">
        <div className="bg-white border-2 border-gray-400 shadow-lg">
          <div className="bg-gradient-to-r from-purple-600 to-purple-700 text-white px-4 py-3 border-b-2 border-purple-800">
            <div className="flex items-center space-x-3">
              <span className="text-2xl">{category.icon}</span>
              <div>
                <h1 className="text-xl font-bold">{category.name}</h1>
                <p className="text-purple-200 text-sm">{category.description}</p>
              </div>
            </div>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-12 gap-6">
              {/* Document List */}
              <div className="col-span-12 md:col-span-4">
                <h2 className="font-bold text-gray-800 mb-4">Available Documents</h2>
                <div className="space-y-2">
                  {category.documents.map((doc, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedDoc(index)}
                      className={`w-full text-left p-3 border-2 transition-colors ${
                        selectedDoc === index
                          ? "bg-purple-600 text-white border-purple-800"
                          : "bg-white text-gray-800 border-gray-300 hover:bg-purple-50"
                      }`}
                    >
                      <div className="font-bold text-sm">{doc.name}</div>
                      <div className="text-xs mt-1 opacity-80">
                        {doc.format} • {doc.fileSize}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Document Details */}
              <div className="col-span-12 md:col-span-8">
                <div className="bg-white border-2 border-gray-400 shadow-lg">
                  <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-2 border-b-2 border-blue-800">
                    <h3 className="font-bold">{category.documents[selectedDoc].name}</h3>
                  </div>

                  <div className="p-4 space-y-4">
                    <div>
                      <h4 className="font-bold text-gray-800 mb-2">Description</h4>
                      <p className="text-gray-600">{category.documents[selectedDoc].description}</p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="bg-blue-50 border border-blue-200 p-3">
                        <h5 className="font-bold text-blue-800 text-xs">File Size</h5>
                        <p className="text-blue-600">{category.documents[selectedDoc].fileSize}</p>
                      </div>
                      <div className="bg-green-50 border border-green-200 p-3">
                        <h5 className="font-bold text-green-800 text-xs">Format</h5>
                        <p className="text-green-600">{category.documents[selectedDoc].format}</p>
                      </div>
                      <div className="bg-purple-50 border border-purple-200 p-3">
                        <h5 className="font-bold text-purple-800 text-xs">Version</h5>
                        <p className="text-purple-600">{category.documents[selectedDoc].version}</p>
                      </div>
                      <div className="bg-orange-50 border border-orange-200 p-3">
                        <h5 className="font-bold text-orange-800 text-xs">Languages</h5>
                        <p className="text-orange-600">{category.documents[selectedDoc].languages.join(", ")}</p>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-bold text-gray-800 mb-2">Instructions</h4>
                      <p className="text-gray-600 bg-yellow-50 p-3 border border-yellow-200">
                        {category.documents[selectedDoc].instructions}
                      </p>
                    </div>

                    <div>
                      <h4 className="font-bold text-gray-800 mb-2">Required Documents</h4>
                      <ul className="space-y-1">
                        {category.documents[selectedDoc].requiredDocuments.map((doc, index) => (
                          <li key={index} className="flex items-center space-x-2">
                            <span className="text-green-600">✓</span>
                            <span className="text-gray-700">{doc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex space-x-3">
                      <button
                        onClick={() => handleDownload(category.documents[selectedDoc].name)}
                        className="bg-purple-600 text-white px-6 py-2 hover:bg-purple-700 transition-colors"
                      >
                        📥 Download
                      </button>
                      <button
                        onClick={() => handlePreview(category.documents[selectedDoc].name)}
                        className="bg-blue-600 text-white px-6 py-2 hover:bg-blue-700 transition-colors"
                      >
                        👁️ Preview
                      </button>
                      {category.documents[selectedDoc].fillable && (
                        <button className="bg-green-600 text-white px-6 py-2 hover:bg-green-700 transition-colors">
                          ✏️ Fill Online
                        </button>
                      )}
                      <button className="bg-orange-600 text-white px-6 py-2 hover:bg-orange-700 transition-colors">
                        📧 Email
                      </button>
                    </div>

                    {/* Document Preview Area */}
                    {previewMode && (
                      <div className="mt-6 p-4 bg-gray-50 border-2 border-gray-300">
                        <h4 className="font-bold text-gray-800 mb-3">Document Preview</h4>
                        <div className="bg-white border border-gray-300 p-6 min-h-96 text-center">
                          <div className="text-gray-500 text-lg mb-4">📄</div>
                          <p className="text-gray-600">Document preview would appear here</p>
                          <p className="text-xs text-gray-500 mt-2">
                            {category.documents[selectedDoc].name} - {category.documents[selectedDoc].format}
                          </p>
                        </div>
                        <div className="mt-3 text-center">
                          <button
                            onClick={() => setPreviewMode(false)}
                            className="bg-gray-600 text-white px-4 py-1 text-xs hover:bg-gray-700"
                          >
                            Close Preview
                          </button>
                        </div>
                      </div>
                    )}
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
