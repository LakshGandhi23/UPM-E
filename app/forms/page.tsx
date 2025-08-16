"use client"
import { useState } from "react"
import Link from "next/link"
import Header from "@/components/header"
import Navigation from "@/components/navigation"
import UrgentBanner from "@/components/urgent-banner"
import Footer from "@/components/footer"

const formCategories = [
  {
    category: "Tax & Finance Forms",
    icon: "💰",
    description: "Income tax, GST, and financial service forms",
    forms: [
      {
        name: "Income Tax Return (ITR-1)",
        description: "For individuals with salary and other income",
        complexity: "Medium",
        estimatedTime: "30-45 minutes",
        fee: "Free",
        status: "Available",
        link: "/forms/itr-1",
        fields: 45,
        sections: 8,
        digitalSignature: true,
        autoSave: true,
      },
      {
        name: "GST Registration Form",
        description: "Register for Goods and Services Tax",
        complexity: "High",
        estimatedTime: "60-90 minutes",
        fee: "Free",
        status: "Available",
        link: "/forms/gst-registration",
        fields: 78,
        sections: 12,
        digitalSignature: true,
        autoSave: true,
      },
      {
        name: "TDS Return Filing",
        description: "Tax Deducted at Source return filing",
        complexity: "High",
        estimatedTime: "45-60 minutes",
        fee: "Free",
        status: "Available",
        link: "/forms/tds-return",
        fields: 56,
        sections: 9,
        digitalSignature: true,
        autoSave: true,
      },
      {
        name: "Professional Tax Registration",
        description: "State professional tax registration",
        complexity: "Low",
        estimatedTime: "15-20 minutes",
        fee: "₹200",
        status: "Available",
        link: "/forms/professional-tax",
        fields: 23,
        sections: 4,
        digitalSignature: false,
        autoSave: true,
      },
    ],
  },
  {
    category: "Identity & Documentation",
    icon: "📋",
    description: "Identity cards, certificates, and documentation forms",
    forms: [
      {
        name: "Passport Application Form",
        description: "Apply for new passport or renewal",
        complexity: "Medium",
        estimatedTime: "45-60 minutes",
        fee: "₹1,500",
        status: "Available",
        link: "/forms/passport",
        fields: 67,
        sections: 11,
        digitalSignature: false,
        autoSave: true,
      },
      {
        name: "Aadhaar Update Form",
        description: "Update Aadhaar card information",
        complexity: "Low",
        estimatedTime: "10-15 minutes",
        fee: "₹50",
        status: "Available",
        link: "/forms/aadhaar-update",
        fields: 18,
        sections: 3,
        digitalSignature: false,
        autoSave: true,
      },
      {
        name: "Voter ID Registration",
        description: "Register for voter identity card",
        complexity: "Low",
        estimatedTime: "20-25 minutes",
        fee: "Free",
        status: "Available",
        link: "/forms/voter-id",
        fields: 28,
        sections: 5,
        digitalSignature: false,
        autoSave: true,
      },
      {
        name: "Birth Certificate Application",
        description: "Apply for birth certificate",
        complexity: "Low",
        estimatedTime: "15-20 minutes",
        fee: "₹50",
        status: "Available",
        link: "/forms/birth-certificate",
        fields: 22,
        sections: 4,
        digitalSignature: false,
        autoSave: true,
      },
    ],
  },
  {
    category: "Business & Trade",
    icon: "🏢",
    description: "Business registration, licensing, and trade forms",
    forms: [
      {
        name: "Company Registration Form",
        description: "Register new company under Companies Act",
        complexity: "High",
        estimatedTime: "90-120 minutes",
        fee: "₹4,000",
        status: "Available",
        link: "/forms/company-registration",
        fields: 89,
        sections: 15,
        digitalSignature: true,
        autoSave: true,
      },
      {
        name: "Trade License Application",
        description: "Municipal trade license application",
        complexity: "Medium",
        estimatedTime: "30-45 minutes",
        fee: "₹1,500",
        status: "Available",
        link: "/forms/trade-license",
        fields: 34,
        sections: 6,
        digitalSignature: false,
        autoSave: true,
      },
      {
        name: "MSME Registration",
        description: "Micro, Small & Medium Enterprise registration",
        complexity: "Low",
        estimatedTime: "20-30 minutes",
        fee: "Free",
        status: "Available",
        link: "/forms/msme",
        fields: 25,
        sections: 4,
        digitalSignature: false,
        autoSave: true,
      },
      {
        name: "Import Export Code (IEC)",
        description: "IEC registration for international trade",
        complexity: "Medium",
        estimatedTime: "40-50 minutes",
        fee: "₹500",
        status: "Available",
        link: "/forms/iec",
        fields: 42,
        sections: 7,
        digitalSignature: false,
        autoSave: true,
      },
    ],
  },
  {
    category: "Property & Land",
    icon: "🏠",
    description: "Property registration, land records, and real estate forms",
    forms: [
      {
        name: "Property Registration Form",
        description: "Register property transactions",
        complexity: "High",
        estimatedTime: "60-90 minutes",
        fee: "4% of value",
        status: "Available",
        link: "/forms/property-registration",
        fields: 76,
        sections: 12,
        digitalSignature: true,
        autoSave: true,
      },
      {
        name: "Building Plan Approval",
        description: "Submit building plans for approval",
        complexity: "High",
        estimatedTime: "75-90 minutes",
        fee: "₹2,000",
        status: "Available",
        link: "/forms/building-approval",
        fields: 68,
        sections: 10,
        digitalSignature: false,
        autoSave: true,
      },
      {
        name: "Property Tax Assessment",
        description: "Property tax assessment application",
        complexity: "Medium",
        estimatedTime: "25-35 minutes",
        fee: "₹100",
        status: "Available",
        link: "/forms/property-tax",
        fields: 31,
        sections: 5,
        digitalSignature: false,
        autoSave: true,
      },
    ],
  },
  {
    category: "Transport & Vehicles",
    icon: "🚗",
    description: "Driving license, vehicle registration, and transport forms",
    forms: [
      {
        name: "Driving License Application",
        description: "Apply for new driving license",
        complexity: "Medium",
        estimatedTime: "35-45 minutes",
        fee: "₹200",
        status: "Available",
        link: "/forms/driving-license",
        fields: 38,
        sections: 6,
        digitalSignature: false,
        autoSave: true,
      },
      {
        name: "Vehicle Registration Form",
        description: "Register new vehicle",
        complexity: "Medium",
        estimatedTime: "40-50 minutes",
        fee: "₹500",
        status: "Available",
        link: "/forms/vehicle-registration",
        fields: 45,
        sections: 8,
        digitalSignature: false,
        autoSave: true,
      },
      {
        name: "International Driving Permit",
        description: "Apply for international driving permit",
        complexity: "Low",
        estimatedTime: "20-30 minutes",
        fee: "₹1,000",
        status: "Available",
        link: "/forms/international-permit",
        fields: 26,
        sections: 4,
        digitalSignature: false,
        autoSave: true,
      },
    ],
  },
  {
    category: "Utilities & Services",
    icon: "⚡",
    description: "Utility connections and public service forms",
    forms: [
      {
        name: "Electricity Connection Form",
        description: "Apply for new electricity connection",
        complexity: "Medium",
        estimatedTime: "30-40 minutes",
        fee: "₹1,000",
        status: "Available",
        link: "/forms/electricity",
        fields: 33,
        sections: 5,
        digitalSignature: false,
        autoSave: true,
      },
      {
        name: "Water Connection Application",
        description: "Apply for municipal water connection",
        complexity: "Low",
        estimatedTime: "25-30 minutes",
        fee: "₹500",
        status: "Available",
        link: "/forms/water-connection",
        fields: 27,
        sections: 4,
        digitalSignature: false,
        autoSave: true,
      },
      {
        name: "Gas Connection Form",
        description: "Apply for new LPG connection",
        complexity: "Low",
        estimatedTime: "20-25 minutes",
        fee: "₹300",
        status: "Available",
        link: "/forms/gas-connection",
        fields: 24,
        sections: 4,
        digitalSignature: false,
        autoSave: true,
      },
    ],
  },
]

const formStats = [
  { label: "Total Forms", value: "156", icon: "📋", color: "blue" },
  { label: "Submitted Today", value: "2,847", icon: "📤", color: "green" },
  { label: "In Progress", value: "1,234", icon: "⏳", color: "orange" },
  { label: "Approved", value: "8,765", icon: "✅", color: "purple" },
  { label: "Average Time", value: "42 min", icon: "⏱️", color: "teal" },
]

const popularForms = [
  { name: "Income Tax Return (ITR-1)", submissions: 45678, trend: "+15%" },
  { name: "GST Registration Form", submissions: 23456, trend: "+22%" },
  { name: "Passport Application Form", submissions: 34567, trend: "+8%" },
  { name: "Driving License Application", submissions: 28765, trend: "+12%" },
  { name: "MSME Registration", submissions: 19876, trend: "+18%" },
]

export default function Forms() {
  const [selectedCategory, setSelectedCategory] = useState(0)
  const [searchTerm, setSearchTerm] = useState("")
  const [complexityFilter, setComplexityFilter] = useState("All")
  const [feeFilter, setFeeFilter] = useState("All")

  const filteredForms = formCategories[selectedCategory].forms.filter((form) => {
    const matchesSearch =
      form.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      form.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesComplexity = complexityFilter === "All" || form.complexity === complexityFilter
    const matchesFee =
      feeFilter === "All" ||
      (feeFilter === "Free" && form.fee === "Free") ||
      (feeFilter === "Paid" && form.fee !== "Free")
    return matchesSearch && matchesComplexity && matchesFee
  })

  return (
    <div className="min-h-screen bg-gray-100 font-sans text-sm">
      <Header />
      <UrgentBanner />
      <Navigation />

      <div className="max-w-full mx-auto p-4">
        {/* Page Header */}
        <div className="bg-white border-2 border-gray-400 shadow-lg mb-4">
          <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 text-white px-4 py-3 border-b-2 border-indigo-800">
            <h1 className="text-xl font-bold">📝 Interactive Forms Portal</h1>
            <p className="text-indigo-200 text-sm">
              Fill, submit, and track government forms online with auto-save and digital signature
            </p>
          </div>

          {/* Form Statistics */}
          <div className="p-4 bg-gradient-to-r from-indigo-50 to-purple-50">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {formStats.map((stat, index) => (
                <div key={index} className={`bg-white border-2 border-${stat.color}-200 p-3 text-center`}>
                  <div className="text-2xl mb-1">{stat.icon}</div>
                  <div className={`text-lg font-bold text-${stat.color}-800`}>{stat.value}</div>
                  <div className="text-xs text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Popular Forms */}
        <div className="bg-white border-2 border-gray-400 shadow-lg mb-4">
          <div className="bg-gradient-to-r from-green-600 to-green-700 text-white px-4 py-2 border-b-2 border-green-800">
            <h2 className="font-bold">🔥 Most Submitted Forms</h2>
          </div>
          <div className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
              {popularForms.map((form, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-b from-green-50 to-green-100 border border-green-300 p-3 text-center"
                >
                  <div className="font-bold text-sm text-green-800">{form.name}</div>
                  <div className="text-xs text-gray-600 mt-1">{form.submissions.toLocaleString()} submissions</div>
                  <div className="text-xs text-green-600 font-bold">{form.trend} this month</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Form Builder Tools */}
        <div className="bg-white border-2 border-gray-400 shadow-lg mb-4">
          <div className="bg-gradient-to-r from-purple-600 to-purple-700 text-white px-4 py-2 border-b-2 border-purple-800">
            <h2 className="font-bold">🛠️ Form Tools & Services</h2>
          </div>
          <div className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-blue-50 border border-blue-200 p-4 text-center">
                <div className="text-3xl mb-2">💾</div>
                <h3 className="font-bold text-blue-800">Auto-Save</h3>
                <p className="text-xs text-gray-600 mt-1">Forms saved automatically</p>
                <button className="mt-2 bg-blue-600 text-white px-3 py-1 text-xs">View Drafts</button>
              </div>
              <div className="bg-green-50 border border-green-200 p-4 text-center">
                <div className="text-3xl mb-2">🔏</div>
                <h3 className="font-bold text-green-800">Digital Signature</h3>
                <p className="text-xs text-gray-600 mt-1">Secure form submission</p>
                <button className="mt-2 bg-green-600 text-white px-3 py-1 text-xs">Setup DSC</button>
              </div>
              <div className="bg-purple-50 border border-purple-200 p-4 text-center">
                <div className="text-3xl mb-2">📊</div>
                <h3 className="font-bold text-purple-800">Form Analytics</h3>
                <p className="text-xs text-gray-600 mt-1">Track submission status</p>
                <button className="mt-2 bg-purple-600 text-white px-3 py-1 text-xs">View Reports</button>
              </div>
              <div className="bg-orange-50 border border-orange-200 p-4 text-center">
                <div className="text-3xl mb-2">💳</div>
                <h3 className="font-bold text-orange-800">Payment Gateway</h3>
                <p className="text-xs text-gray-600 mt-1">Secure online payments</p>
                <button className="mt-2 bg-orange-600 text-white px-3 py-1 text-xs">Payment History</button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Forms Section */}
        <div className="bg-white border-2 border-gray-400 shadow-lg">
          <div className="bg-gradient-to-r from-teal-600 to-teal-700 text-white px-4 py-2 border-b-2 border-teal-800">
            <h2 className="font-bold">📋 Government Forms Library</h2>
          </div>

          <div className="p-4">
            {/* Search and Filters */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
              <div className="md:col-span-2">
                <input
                  type="text"
                  placeholder="🔍 Search forms by name or description..."
                  className="w-full p-3 border-2 border-gray-300 text-sm"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div>
                <select
                  className="w-full p-3 border-2 border-gray-300 text-sm"
                  value={complexityFilter}
                  onChange={(e) => setComplexityFilter(e.target.value)}
                >
                  <option value="All">All Complexity Levels</option>
                  <option value="Low">Low Complexity</option>
                  <option value="Medium">Medium Complexity</option>
                  <option value="High">High Complexity</option>
                </select>
              </div>
              <div>
                <select
                  className="w-full p-3 border-2 border-gray-300 text-sm"
                  value={feeFilter}
                  onChange={(e) => setFeeFilter(e.target.value)}
                >
                  <option value="All">All Fee Types</option>
                  <option value="Free">Free Forms</option>
                  <option value="Paid">Paid Forms</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-12 gap-4">
              {/* Category Sidebar */}
              <div className="col-span-12 md:col-span-3">
                <div className="bg-gray-50 border-2 border-gray-300 p-3">
                  <h3 className="font-bold text-sm mb-3 text-gray-800">📂 Form Categories</h3>
                  <div className="space-y-1">
                    {formCategories.map((category, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedCategory(index)}
                        className={`w-full text-left p-2 text-xs border transition-colors ${
                          selectedCategory === index
                            ? "bg-indigo-600 text-white border-indigo-800"
                            : "bg-white text-gray-800 border-gray-300 hover:bg-indigo-50"
                        }`}
                      >
                        <span className="mr-2">{category.icon}</span>
                        <div className="text-xs">{category.category}</div>
                        <span className="float-right text-xs">({category.forms.length})</span>
                      </button>
                    ))}
                  </div>

                  {/* Form Tools */}
                  <div className="mt-6">
                    <h4 className="font-bold text-sm mb-2 text-gray-800">🔧 Form Tools</h4>
                    <div className="space-y-1 text-xs">
                      <div className="text-blue-600 hover:underline cursor-pointer">• My Saved Drafts</div>
                      <div className="text-blue-600 hover:underline cursor-pointer">• Submission History</div>
                      <div className="text-blue-600 hover:underline cursor-pointer">• Form Templates</div>
                      <div className="text-blue-600 hover:underline cursor-pointer">• Digital Signature</div>
                      <div className="text-blue-600 hover:underline cursor-pointer">• Payment Status</div>
                      <div className="text-blue-600 hover:underline cursor-pointer">• Help & Support</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Forms List */}
              <div className="col-span-12 md:col-span-9">
                <div className="bg-white border-2 border-gray-400 shadow-lg">
                  <div className="bg-gradient-to-r from-cyan-600 to-cyan-700 text-white px-4 py-2 border-b-2 border-cyan-800">
                    <h3 className="font-bold">
                      {formCategories[selectedCategory].icon} {formCategories[selectedCategory].category}
                    </h3>
                    <p className="text-cyan-200 text-xs">{formCategories[selectedCategory].description}</p>
                  </div>

                  <div className="p-4">
                    <div className="grid gap-4">
                      {filteredForms.map((form, index) => (
                        <div key={index} className="border-2 border-gray-300 p-4 hover:bg-indigo-50 transition-colors">
                          <div className="flex justify-between items-start mb-2">
                            <div className="flex-1">
                              <h4 className="font-bold text-indigo-800 text-base">{form.name}</h4>
                              <p className="text-gray-600 text-sm mt-1">{form.description}</p>
                              <div className="flex items-center space-x-2 mt-2">
                                <span
                                  className={`px-2 py-1 text-xs rounded ${
                                    form.complexity === "Low"
                                      ? "bg-green-100 text-green-800"
                                      : form.complexity === "Medium"
                                        ? "bg-yellow-100 text-yellow-800"
                                        : "bg-red-100 text-red-800"
                                  }`}
                                >
                                  {form.complexity} Complexity
                                </span>
                                {form.digitalSignature && (
                                  <span className="bg-purple-100 text-purple-800 px-2 py-1 text-xs rounded">
                                    Digital Signature Required
                                  </span>
                                )}
                                {form.autoSave && (
                                  <span className="bg-blue-100 text-blue-800 px-2 py-1 text-xs rounded">Auto-Save</span>
                                )}
                              </div>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 md:grid-cols-6 gap-4 text-xs mb-3">
                            <div>
                              <span className="font-bold text-gray-700">💰 Fee:</span>
                              <div className="text-blue-600">{form.fee}</div>
                            </div>
                            <div>
                              <span className="font-bold text-gray-700">⏱️ Time:</span>
                              <div className="text-green-600">{form.estimatedTime}</div>
                            </div>
                            <div>
                              <span className="font-bold text-gray-700">📝 Fields:</span>
                              <div className="text-purple-600">{form.fields}</div>
                            </div>
                            <div>
                              <span className="font-bold text-gray-700">📋 Sections:</span>
                              <div className="text-orange-600">{form.sections}</div>
                            </div>
                            <div>
                              <span className="font-bold text-gray-700">📊 Status:</span>
                              <div className="text-green-600">{form.status}</div>
                            </div>
                            <div>
                              <Link
                                href={form.link}
                                className="bg-indigo-600 text-white px-3 py-1 hover:bg-indigo-700 transition-colors inline-block text-center"
                              >
                                Fill Form →
                              </Link>
                            </div>
                          </div>

                          <div className="flex space-x-2 text-xs">
                            <button className="text-blue-600 hover:underline">👁️ Preview Form</button>
                            <button className="text-blue-600 hover:underline">📄 Download PDF</button>
                            <button className="text-blue-600 hover:underline">💾 Load Draft</button>
                            <button className="text-blue-600 hover:underline">📞 Get Help</button>
                            <button className="text-blue-600 hover:underline">📊 Track Status</button>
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
