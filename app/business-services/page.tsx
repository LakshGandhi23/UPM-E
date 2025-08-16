"use client"
import { useState } from "react"
import Link from "next/link"
import Header from "@/components/header"
import Navigation from "@/components/navigation"
import UrgentBanner from "@/components/urgent-banner"
import Footer from "@/components/footer"

const businessServices = [
  {
    category: "Business Registration & Licensing",
    icon: "🏢",
    services: [
      {
        name: "Company Registration",
        description: "Register new company under Companies Act",
        fee: "₹4,000 + Govt fees",
        time: "15-20 days",
        status: "Available",
        link: "/business-services/company-registration",
        users: 234567,
        complexity: "Medium",
      },
      {
        name: "Partnership Firm Registration",
        description: "Register partnership firm with Registrar",
        fee: "₹2,000",
        time: "7-10 days",
        status: "Available",
        link: "/business-services/partnership",
        users: 123456,
        complexity: "Low",
      },
      {
        name: "LLP Registration",
        description: "Limited Liability Partnership registration",
        fee: "₹6,000",
        time: "15-20 days",
        status: "Available",
        link: "/business-services/llp",
        users: 87654,
        complexity: "Medium",
      },
      {
        name: "Trade License",
        description: "Municipal trade license for business operations",
        fee: "₹1,500",
        time: "10-15 days",
        status: "Available",
        link: "/business-services/trade-license",
        users: 345678,
        complexity: "Low",
      },
      {
        name: "Shop & Establishment License",
        description: "License for shops and commercial establishments",
        fee: "₹500",
        time: "7 days",
        status: "Available",
        link: "/business-services/shop-license",
        users: 456789,
        complexity: "Low",
      },
      {
        name: "MSME Registration",
        description: "Micro, Small & Medium Enterprise registration",
        fee: "Free",
        time: "1-2 days",
        status: "Available",
        link: "/business-services/msme",
        users: 567890,
        complexity: "Low",
      },
    ],
  },
  {
    category: "Tax & Financial Services",
    icon: "💰",
    services: [
      {
        name: "GST Registration",
        description: "Goods and Services Tax registration",
        fee: "Free",
        time: "3-7 days",
        status: "Available",
        link: "/business-services/gst-registration",
        users: 789012,
        complexity: "Medium",
      },
      {
        name: "GST Return Filing",
        description: "Monthly/Quarterly GST return filing",
        fee: "₹500/month",
        time: "Same day",
        status: "Available",
        link: "/business-services/gst-filing",
        users: 654321,
        complexity: "High",
      },
      {
        name: "Income Tax for Business",
        description: "Corporate income tax filing and compliance",
        fee: "₹2,000",
        time: "7-15 days",
        status: "Available",
        link: "/business-services/corporate-tax",
        users: 432109,
        complexity: "High",
      },
      {
        name: "TDS Registration",
        description: "Tax Deducted at Source registration",
        fee: "Free",
        time: "7-10 days",
        status: "Available",
        link: "/business-services/tds",
        users: 321098,
        complexity: "Medium",
      },
      {
        name: "Professional Tax",
        description: "State professional tax registration",
        fee: "₹200",
        time: "5 days",
        status: "Available",
        link: "/business-services/professional-tax",
        users: 210987,
        complexity: "Low",
      },
    ],
  },
  {
    category: "Import & Export Services",
    icon: "🚢",
    services: [
      {
        name: "Import Export Code (IEC)",
        description: "IEC registration for international trade",
        fee: "₹500",
        time: "7-10 days",
        status: "Available",
        link: "/business-services/iec",
        users: 123456,
        complexity: "Medium",
      },
      {
        name: "Customs Clearance",
        description: "Import/Export customs documentation",
        fee: "₹2,000",
        time: "2-5 days",
        status: "Available",
        link: "/business-services/customs",
        users: 87654,
        complexity: "High",
      },
      {
        name: "Export Promotion Schemes",
        description: "Apply for export incentive schemes",
        fee: "₹1,000",
        time: "30-45 days",
        status: "Available",
        link: "/business-services/export-schemes",
        users: 65432,
        complexity: "High",
      },
      {
        name: "RCMC Certificate",
        description: "Registration cum Membership Certificate",
        fee: "₹1,500",
        time: "15-20 days",
        status: "Available",
        link: "/business-services/rcmc",
        users: 54321,
        complexity: "Medium",
      },
    ],
  },
  {
    category: "Labor & Employment",
    icon: "👷",
    services: [
      {
        name: "EPF Registration",
        description: "Employee Provident Fund registration",
        fee: "Free",
        time: "7-15 days",
        status: "Available",
        link: "/business-services/epf",
        users: 345678,
        complexity: "Medium",
      },
      {
        name: "ESI Registration",
        description: "Employee State Insurance registration",
        fee: "Free",
        time: "7-15 days",
        status: "Available",
        link: "/business-services/esi",
        users: 234567,
        complexity: "Medium",
      },
      {
        name: "Labor License",
        description: "Contract labor license under Labor Act",
        fee: "₹1,000",
        time: "15-30 days",
        status: "Available",
        link: "/business-services/labor-license",
        users: 123456,
        complexity: "High",
      },
      {
        name: "Factory License",
        description: "Manufacturing factory license",
        fee: "₹2,500",
        time: "30-45 days",
        status: "Available",
        link: "/business-services/factory-license",
        users: 87654,
        complexity: "High",
      },
      {
        name: "Minimum Wages Compliance",
        description: "Minimum wages act compliance",
        fee: "₹500",
        time: "7 days",
        status: "Available",
        link: "/business-services/minimum-wages",
        users: 65432,
        complexity: "Medium",
      },
    ],
  },
  {
    category: "Environmental & Safety",
    icon: "🌱",
    services: [
      {
        name: "Environmental Clearance",
        description: "Environmental impact assessment clearance",
        fee: "₹10,000",
        time: "60-90 days",
        status: "Available",
        link: "/business-services/environmental",
        users: 43210,
        complexity: "High",
      },
      {
        name: "Pollution Control Board NOC",
        description: "No Objection Certificate from PCB",
        fee: "₹5,000",
        time: "30-45 days",
        status: "Available",
        link: "/business-services/pcb-noc",
        users: 32109,
        complexity: "High",
      },
      {
        name: "Fire Safety Certificate",
        description: "Fire department safety clearance",
        fee: "₹2,000",
        time: "15-20 days",
        status: "Available",
        link: "/business-services/fire-safety",
        users: 54321,
        complexity: "Medium",
      },
      {
        name: "Waste Management License",
        description: "Hazardous waste management authorization",
        fee: "₹3,000",
        time: "30 days",
        status: "Available",
        link: "/business-services/waste-management",
        users: 21098,
        complexity: "High",
      },
    ],
  },
  {
    category: "Industry Specific",
    icon: "🏭",
    services: [
      {
        name: "FSSAI License",
        description: "Food Safety and Standards Authority license",
        fee: "₹7,500",
        time: "30-60 days",
        status: "Available",
        link: "/business-services/fssai",
        users: 76543,
        complexity: "Medium",
      },
      {
        name: "Drug License",
        description: "Pharmaceutical manufacturing/trading license",
        fee: "₹15,000",
        time: "45-60 days",
        status: "Available",
        link: "/business-services/drug-license",
        users: 32109,
        complexity: "High",
      },
      {
        name: "Telecom License",
        description: "Telecommunications service provider license",
        fee: "₹50,000",
        time: "90-120 days",
        status: "Available",
        link: "/business-services/telecom",
        users: 12345,
        complexity: "High",
      },
      {
        name: "Banking License",
        description: "Banking and financial services license",
        fee: "₹1,00,000",
        time: "180-365 days",
        status: "Available",
        link: "/business-services/banking",
        users: 5432,
        complexity: "High",
      },
      {
        name: "Insurance License",
        description: "Insurance business license",
        fee: "₹75,000",
        time: "120-180 days",
        status: "Available",
        link: "/business-services/insurance",
        users: 8765,
        complexity: "High",
      },
    ],
  },
]

const businessStats = [
  { label: "Active Businesses", value: "2.3M+", icon: "🏢", color: "blue" },
  { label: "New Registrations", value: "15,432", icon: "📈", color: "green" },
  { label: "Licenses Issued", value: "8,765", icon: "📜", color: "purple" },
  { label: "Tax Filings", value: "45,678", icon: "💰", color: "orange" },
  { label: "Export Licenses", value: "3,456", icon: "🚢", color: "teal" },
]

const trendingServices = [
  { name: "GST Registration", trend: "+25%", users: 789012 },
  { name: "MSME Registration", trend: "+18%", users: 567890 },
  { name: "Company Registration", trend: "+15%", users: 234567 },
  { name: "FSSAI License", trend: "+22%", users: 76543 },
  { name: "Trade License", trend: "+12%", users: 345678 },
]

export default function BusinessServices() {
  const [selectedCategory, setSelectedCategory] = useState(0)
  const [searchTerm, setSearchTerm] = useState("")
  const [complexityFilter, setComplexityFilter] = useState("All")

  const filteredServices = businessServices[selectedCategory].services.filter((service) => {
    const matchesSearch =
      service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesComplexity = complexityFilter === "All" || service.complexity === complexityFilter
    return matchesSearch && matchesComplexity
  })

  return (
    <div className="min-h-screen bg-gray-100 font-sans text-sm">
      <Header />
      <UrgentBanner />
      <Navigation />

      <div className="max-w-full mx-auto p-4">
        {/* Page Header */}
        <div className="bg-white border-2 border-gray-400 shadow-lg mb-4">
          <div className="bg-gradient-to-r from-green-600 to-green-700 text-white px-4 py-3 border-b-2 border-green-800">
            <h1 className="text-xl font-bold">🏢 Business Services Portal</h1>
            <p className="text-green-200 text-sm">
              Comprehensive business registration, licensing, and compliance services
            </p>
          </div>

          {/* Business Statistics Dashboard */}
          <div className="p-4 bg-gradient-to-r from-green-50 to-blue-50">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {businessStats.map((stat, index) => (
                <div key={index} className={`bg-white border-2 border-${stat.color}-200 p-3 text-center`}>
                  <div className="text-2xl mb-1">{stat.icon}</div>
                  <div className={`text-lg font-bold text-${stat.color}-800`}>{stat.value}</div>
                  <div className="text-xs text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Trending Services */}
        <div className="bg-white border-2 border-gray-400 shadow-lg mb-4">
          <div className="bg-gradient-to-r from-orange-600 to-orange-700 text-white px-4 py-2 border-b-2 border-orange-800">
            <h2 className="font-bold">📈 Trending Business Services</h2>
          </div>
          <div className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
              {trendingServices.map((service, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-b from-orange-50 to-orange-100 border border-orange-300 p-3 text-center"
                >
                  <div className="font-bold text-sm text-orange-800">{service.name}</div>
                  <div className="text-xs text-gray-600 mt-1">{service.users.toLocaleString()} businesses</div>
                  <div className="text-xs text-green-600 font-bold">{service.trend} this month</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Business Advisory Panel */}
        <div className="bg-white border-2 border-gray-400 shadow-lg mb-4">
          <div className="bg-gradient-to-r from-purple-600 to-purple-700 text-white px-4 py-2 border-b-2 border-purple-800">
            <h2 className="font-bold">💡 Business Advisory & Support</h2>
          </div>
          <div className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-blue-50 border border-blue-200 p-4 text-center">
                <div className="text-3xl mb-2">📞</div>
                <h3 className="font-bold text-blue-800">24/7 Helpdesk</h3>
                <p className="text-xs text-gray-600 mt-1">1800-BUSINESS</p>
                <button className="mt-2 bg-blue-600 text-white px-3 py-1 text-xs">Call Now</button>
              </div>
              <div className="bg-green-50 border border-green-200 p-4 text-center">
                <div className="text-3xl mb-2">👨‍💼</div>
                <h3 className="font-bold text-green-800">Business Consultant</h3>
                <p className="text-xs text-gray-600 mt-1">Free consultation</p>
                <button className="mt-2 bg-green-600 text-white px-3 py-1 text-xs">Book Slot</button>
              </div>
              <div className="bg-purple-50 border border-purple-200 p-4 text-center">
                <div className="text-3xl mb-2">📚</div>
                <h3 className="font-bold text-purple-800">Resource Center</h3>
                <p className="text-xs text-gray-600 mt-1">Guides & templates</p>
                <button className="mt-2 bg-purple-600 text-white px-3 py-1 text-xs">Browse</button>
              </div>
              <div className="bg-orange-50 border border-orange-200 p-4 text-center">
                <div className="text-3xl mb-2">🎯</div>
                <h3 className="font-bold text-orange-800">Compliance Tracker</h3>
                <p className="text-xs text-gray-600 mt-1">Track deadlines</p>
                <button className="mt-2 bg-orange-600 text-white px-3 py-1 text-xs">View Calendar</button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Services Section */}
        <div className="bg-white border-2 border-gray-400 shadow-lg">
          <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 text-white px-4 py-2 border-b-2 border-indigo-800">
            <h2 className="font-bold">🔧 All Business Services</h2>
          </div>

          <div className="p-4">
            {/* Search and Filters */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div className="md:col-span-2">
                <input
                  type="text"
                  placeholder="🔍 Search business services..."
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
            </div>

            <div className="grid grid-cols-12 gap-4">
              {/* Category Sidebar */}
              <div className="col-span-12 md:col-span-3">
                <div className="bg-gray-50 border-2 border-gray-300 p-3">
                  <h3 className="font-bold text-sm mb-3 text-gray-800">📂 Service Categories</h3>
                  <div className="space-y-1">
                    {businessServices.map((category, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedCategory(index)}
                        className={`w-full text-left p-2 text-xs border transition-colors ${
                          selectedCategory === index
                            ? "bg-green-600 text-white border-green-800"
                            : "bg-white text-gray-800 border-gray-300 hover:bg-green-50"
                        }`}
                      >
                        <span className="mr-2">{category.icon}</span>
                        <div className="text-xs">{category.category}</div>
                        <span className="float-right text-xs">({category.services.length})</span>
                      </button>
                    ))}
                  </div>

                  {/* Business Quick Tools */}
                  <div className="mt-6">
                    <h4 className="font-bold text-sm mb-2 text-gray-800">🛠️ Quick Tools</h4>
                    <div className="space-y-1 text-xs">
                      <div className="text-blue-600 hover:underline cursor-pointer">• Business Name Search</div>
                      <div className="text-blue-600 hover:underline cursor-pointer">• Fee Calculator</div>
                      <div className="text-blue-600 hover:underline cursor-pointer">• Document Checklist</div>
                      <div className="text-blue-600 hover:underline cursor-pointer">• Compliance Calendar</div>
                      <div className="text-blue-600 hover:underline cursor-pointer">• Tax Calculator</div>
                      <div className="text-blue-600 hover:underline cursor-pointer">• Business Advisor</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Services List */}
              <div className="col-span-12 md:col-span-9">
                <div className="bg-white border-2 border-gray-400 shadow-lg">
                  <div className="bg-gradient-to-r from-teal-600 to-teal-700 text-white px-4 py-2 border-b-2 border-teal-800">
                    <h3 className="font-bold">
                      {businessServices[selectedCategory].icon} {businessServices[selectedCategory].category}
                    </h3>
                    <p className="text-teal-200 text-xs">{filteredServices.length} services available</p>
                  </div>

                  <div className="p-4">
                    <div className="grid gap-4">
                      {filteredServices.map((service, index) => (
                        <div key={index} className="border-2 border-gray-300 p-4 hover:bg-green-50 transition-colors">
                          <div className="flex justify-between items-start mb-2">
                            <div className="flex-1">
                              <h4 className="font-bold text-green-800 text-base">{service.name}</h4>
                              <div className="flex items-center space-x-2 mt-1">
                                <span
                                  className={`px-2 py-1 text-xs rounded ${
                                    service.complexity === "Low"
                                      ? "bg-green-100 text-green-800"
                                      : service.complexity === "Medium"
                                        ? "bg-yellow-100 text-yellow-800"
                                        : "bg-red-100 text-red-800"
                                  }`}
                                >
                                  {service.complexity} Complexity
                                </span>
                                <span
                                  className={`px-2 py-1 text-xs rounded ${
                                    service.status === "Available"
                                      ? "bg-green-100 text-green-800"
                                      : "bg-red-100 text-red-800"
                                  }`}
                                >
                                  ● {service.status}
                                </span>
                              </div>
                            </div>
                          </div>
                          <p className="text-gray-600 text-sm mb-3">{service.description}</p>

                          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-xs mb-3">
                            <div>
                              <span className="font-bold text-gray-700">💰 Fee:</span>
                              <div className="text-blue-600">{service.fee}</div>
                            </div>
                            <div>
                              <span className="font-bold text-gray-700">⏱️ Time:</span>
                              <div className="text-green-600">{service.time}</div>
                            </div>
                            <div>
                              <span className="font-bold text-gray-700">🏢 Businesses:</span>
                              <div className="text-purple-600">{service.users.toLocaleString()}</div>
                            </div>
                            <div>
                              <span className="font-bold text-gray-700">📊 Complexity:</span>
                              <div className="text-orange-600">{service.complexity}</div>
                            </div>
                            <div>
                              <Link
                                href={service.link}
                                className="bg-green-600 text-white px-3 py-1 hover:bg-green-700 transition-colors inline-block text-center"
                              >
                                Apply Now →
                              </Link>
                            </div>
                          </div>

                          <div className="flex space-x-2 text-xs">
                            <button className="text-blue-600 hover:underline">📋 View Requirements</button>
                            <button className="text-blue-600 hover:underline">📄 Download Forms</button>
                            <button className="text-blue-600 hover:underline">💰 Calculate Fees</button>
                            <button className="text-blue-600 hover:underline">📞 Get Consultation</button>
                            <button className="text-blue-600 hover:underline">📊 Track Application</button>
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
