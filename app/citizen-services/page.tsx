"use client"
import { useState } from "react"
import Link from "next/link"
import Header from "@/components/header"
import Navigation from "@/components/navigation"
import UrgentBanner from "@/components/urgent-banner"
import Footer from "@/components/footer"

const citizenServices = [
  {
    category: "Identity & Documentation",
    icon: "📋",
    services: [
      {
        name: "Aadhaar Card Services",
        description: "Apply, update, or download Aadhaar card",
        fee: "Free",
        time: "15 days",
        status: "Available",
        link: "/citizen-services/aadhaar",
        users: 45678901,
      },
      {
        name: "Passport Services",
        description: "New passport, renewal, and related services",
        fee: "₹1,500",
        time: "30 days",
        status: "Available",
        link: "/citizen-services/passport",
        users: 1234567,
      },
      {
        name: "Voter ID Card",
        description: "Apply for new voter ID or update existing",
        fee: "Free",
        time: "21 days",
        status: "Available",
        link: "/citizen-services/voter-id",
        users: 4567890,
      },
      {
        name: "PAN Card Services",
        description: "Apply for new PAN or make corrections",
        fee: "₹107",
        time: "15 days",
        status: "Available",
        link: "/citizen-services/pan-card",
        users: 3456789,
      },
      {
        name: "Birth Certificate",
        description: "Apply for birth certificate online",
        fee: "₹50",
        time: "7 days",
        status: "Available",
        link: "/citizen-services/birth-certificate",
        users: 2345678,
      },
      {
        name: "Death Certificate",
        description: "Apply for death certificate online",
        fee: "₹50",
        time: "7 days",
        status: "Available",
        link: "/citizen-services/death-certificate",
        users: 876543,
      },
    ],
  },
  {
    category: "Financial Services",
    icon: "💰",
    services: [
      {
        name: "Income Tax Filing",
        description: "File ITR online with digital signature",
        fee: "Free",
        time: "Instant",
        status: "Available",
        link: "/citizen-services/income-tax",
        users: 2847563,
      },
      {
        name: "Tax Payment",
        description: "Pay income tax, TDS, and other taxes online",
        fee: "Free",
        time: "Instant",
        status: "Available",
        link: "/citizen-services/tax-payment",
        users: 1987654,
      },
      {
        name: "Pension Services",
        description: "Apply for government pension schemes",
        fee: "Free",
        time: "30 days",
        status: "Available",
        link: "/citizen-services/pension",
        users: 1876543,
      },
      {
        name: "Scholarship Applications",
        description: "Apply for various government scholarships",
        fee: "Free",
        time: "45 days",
        status: "Available",
        link: "/citizen-services/scholarship",
        users: 987654,
      },
      {
        name: "Subsidy Applications",
        description: "Apply for government subsidies",
        fee: "Free",
        time: "60 days",
        status: "Available",
        link: "/citizen-services/subsidy",
        users: 765432,
      },
    ],
  },
  {
    category: "Transport Services",
    icon: "🚗",
    services: [
      {
        name: "Driving License",
        description: "Apply for new DL or renewal",
        fee: "₹200",
        time: "30 days",
        status: "Available",
        link: "/citizen-services/driving-license",
        users: 3456789,
      },
      {
        name: "Vehicle Registration",
        description: "Register new vehicle or transfer ownership",
        fee: "₹500",
        time: "15 days",
        status: "Available",
        link: "/citizen-services/vehicle-registration",
        users: 2345678,
      },
      {
        name: "Fitness Certificate",
        description: "Get vehicle fitness certificate",
        fee: "₹300",
        time: "7 days",
        status: "Available",
        link: "/citizen-services/fitness-certificate",
        users: 1234567,
      },
      {
        name: "Pollution Certificate",
        description: "Get pollution under control certificate",
        fee: "₹100",
        time: "1 day",
        status: "Available",
        link: "/citizen-services/pollution-certificate",
        users: 3214567,
      },
      {
        name: "International Driving Permit",
        description: "Apply for international driving permit",
        fee: "₹1,000",
        time: "30 days",
        status: "Available",
        link: "/citizen-services/international-permit",
        users: 456789,
      },
    ],
  },
  {
    category: "Property & Land",
    icon: "🏠",
    services: [
      {
        name: "Property Registration",
        description: "Register property and land records",
        fee: "4% of value",
        time: "30 days",
        status: "Available",
        link: "/citizen-services/property-registration",
        users: 987654,
      },
      {
        name: "Land Records",
        description: "View and download land records online",
        fee: "₹20",
        time: "Instant",
        status: "Available",
        link: "/citizen-services/land-records",
        users: 1876543,
      },
      {
        name: "Property Tax Payment",
        description: "Pay property tax online",
        fee: "Free",
        time: "Instant",
        status: "Available",
        link: "/citizen-services/property-tax",
        users: 2345678,
      },
      {
        name: "Building Plan Approval",
        description: "Submit building plans for approval",
        fee: "₹2,000",
        time: "60 days",
        status: "Available",
        link: "/citizen-services/building-approval",
        users: 567890,
      },
      {
        name: "Occupancy Certificate",
        description: "Apply for occupancy certificate",
        fee: "₹1,500",
        time: "45 days",
        status: "Available",
        link: "/citizen-services/occupancy-certificate",
        users: 456789,
      },
    ],
  },
  {
    category: "Utilities & Connections",
    icon: "⚡",
    services: [
      {
        name: "Electricity Connection",
        description: "Apply for new electricity connection",
        fee: "₹1,000",
        time: "15 days",
        status: "Available",
        link: "/citizen-services/electricity",
        users: 3214567,
      },
      {
        name: "Water Connection",
        description: "Apply for municipal water connection",
        fee: "₹500",
        time: "21 days",
        status: "Available",
        link: "/citizen-services/water",
        users: 2987654,
      },
      {
        name: "Gas Connection",
        description: "Apply for new LPG connection",
        fee: "₹300",
        time: "10 days",
        status: "Available",
        link: "/citizen-services/gas",
        users: 2345678,
      },
      {
        name: "Sewerage Connection",
        description: "Apply for sewerage connection",
        fee: "₹800",
        time: "30 days",
        status: "Available",
        link: "/citizen-services/sewerage",
        users: 1234567,
      },
      {
        name: "Internet Connection",
        description: "Apply for broadband connection",
        fee: "₹200",
        time: "7 days",
        status: "Available",
        link: "/citizen-services/internet",
        users: 4567890,
      },
    ],
  },
  {
    category: "Health & Social Services",
    icon: "🏥",
    services: [
      {
        name: "Health Insurance",
        description: "Apply for government health insurance",
        fee: "Free",
        time: "30 days",
        status: "Available",
        link: "/citizen-services/health-insurance",
        users: 3456789,
      },
      {
        name: "Medical Certificate",
        description: "Apply for medical fitness certificate",
        fee: "₹100",
        time: "7 days",
        status: "Available",
        link: "/citizen-services/medical-certificate",
        users: 1234567,
      },
      {
        name: "Disability Certificate",
        description: "Apply for disability certificate",
        fee: "Free",
        time: "21 days",
        status: "Available",
        link: "/citizen-services/disability-certificate",
        users: 567890,
      },
      {
        name: "Senior Citizen Card",
        description: "Apply for senior citizen identity card",
        fee: "Free",
        time: "15 days",
        status: "Available",
        link: "/citizen-services/senior-citizen",
        users: 876543,
      },
      {
        name: "Ration Card",
        description: "Apply for PDS ration card",
        fee: "Free",
        time: "30 days",
        status: "Available",
        link: "/citizen-services/ration-card",
        users: 5678901,
      },
    ],
  },
]

const popularServices = [
  { name: "Income Tax Filing", users: 2847563, growth: "+12%" },
  { name: "Aadhaar Services", users: 45678901, growth: "+8%" },
  { name: "Ration Card", users: 5678901, growth: "+15%" },
  { name: "Voter ID Card", users: 4567890, growth: "+6%" },
  { name: "Internet Connection", users: 4567890, growth: "+25%" },
]

export default function CitizenServices() {
  const [selectedCategory, setSelectedCategory] = useState(0)
  const [searchTerm, setSearchTerm] = useState("")

  const filteredServices = citizenServices[selectedCategory].services.filter(
    (service) =>
      service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.description.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="min-h-screen bg-gray-100 font-sans text-sm">
      <Header />
      <UrgentBanner />
      <Navigation />

      <div className="max-w-full mx-auto p-4">
        {/* Page Header */}
        <div className="bg-white border-2 border-gray-400 shadow-lg mb-4">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-3 border-b-2 border-blue-800">
            <h1 className="text-xl font-bold">👥 Citizen Services Portal</h1>
            <p className="text-blue-200 text-sm">
              Complete range of government services for citizens - 247+ services available
            </p>
          </div>

          {/* Quick Stats */}
          <div className="p-4 bg-gradient-to-r from-blue-50 to-green-50">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
              <div className="bg-white border border-blue-200 p-3">
                <div className="text-lg font-bold text-blue-800">247+</div>
                <div className="text-xs text-gray-600">Total Services</div>
              </div>
              <div className="bg-white border border-green-200 p-3">
                <div className="text-lg font-bold text-green-800">98.7%</div>
                <div className="text-xs text-gray-600">Success Rate</div>
              </div>
              <div className="bg-white border border-purple-200 p-3">
                <div className="text-lg font-bold text-purple-800">24/7</div>
                <div className="text-xs text-gray-600">Availability</div>
              </div>
              <div className="bg-white border border-orange-200 p-3">
                <div className="text-lg font-bold text-orange-800">2.3 sec</div>
                <div className="text-xs text-gray-600">Avg Response</div>
              </div>
              <div className="bg-white border border-red-200 p-3">
                <div className="text-lg font-bold text-red-800">45M+</div>
                <div className="text-xs text-gray-600">Users Served</div>
              </div>
            </div>
          </div>
        </div>

        {/* Popular Services */}
        <div className="bg-white border-2 border-gray-400 shadow-lg mb-4">
          <div className="bg-gradient-to-r from-green-600 to-green-700 text-white px-4 py-2 border-b-2 border-green-800">
            <h2 className="font-bold">🔥 Most Popular Services</h2>
          </div>
          <div className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
              {popularServices.map((service, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-b from-gray-50 to-gray-100 border border-gray-300 p-3 text-center"
                >
                  <div className="font-bold text-sm text-blue-800">{service.name}</div>
                  <div className="text-xs text-gray-600 mt-1">{service.users.toLocaleString()} users</div>
                  <div className="text-xs text-green-600 font-bold">{service.growth} this month</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main Services Section */}
        <div className="bg-white border-2 border-gray-400 shadow-lg">
          <div className="bg-gradient-to-r from-purple-600 to-purple-700 text-white px-4 py-2 border-b-2 border-purple-800">
            <h2 className="font-bold">🔧 All Government Services</h2>
          </div>

          <div className="p-4">
            <div className="mb-4">
              <input
                type="text"
                placeholder="🔍 Search services by name or description..."
                className="w-full p-3 border-2 border-gray-300 text-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-12 gap-4">
              {/* Category Sidebar */}
              <div className="col-span-12 md:col-span-3">
                <div className="bg-gray-50 border-2 border-gray-300 p-3">
                  <h3 className="font-bold text-sm mb-3 text-gray-800">📂 Service Categories</h3>
                  <div className="space-y-1">
                    {citizenServices.map((category, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedCategory(index)}
                        className={`w-full text-left p-2 text-xs border transition-colors ${
                          selectedCategory === index
                            ? "bg-blue-600 text-white border-blue-800"
                            : "bg-white text-gray-800 border-gray-300 hover:bg-blue-50"
                        }`}
                      >
                        <span className="mr-2">{category.icon}</span>
                        {category.category}
                        <span className="float-right text-xs">({category.services.length})</span>
                      </button>
                    ))}
                  </div>

                  {/* Quick Links */}
                  <div className="mt-6">
                    <h4 className="font-bold text-sm mb-2 text-gray-800">🔗 Quick Links</h4>
                    <div className="space-y-1 text-xs">
                      <div className="text-blue-600 hover:underline cursor-pointer">• Service Status Tracker</div>
                      <div className="text-blue-600 hover:underline cursor-pointer">• Download Forms</div>
                      <div className="text-blue-600 hover:underline cursor-pointer">• Fee Calculator</div>
                      <div className="text-blue-600 hover:underline cursor-pointer">• Document Checklist</div>
                      <div className="text-blue-600 hover:underline cursor-pointer">• Helpdesk Support</div>
                      <div className="text-blue-600 hover:underline cursor-pointer">• Mobile App Download</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Services List */}
              <div className="col-span-12 md:col-span-9">
                <div className="bg-white border-2 border-gray-400 shadow-lg">
                  <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 text-white px-4 py-2 border-b-2 border-indigo-800">
                    <h3 className="font-bold">
                      {citizenServices[selectedCategory].icon} {citizenServices[selectedCategory].category}
                    </h3>
                    <p className="text-indigo-200 text-xs">{filteredServices.length} services available</p>
                  </div>

                  <div className="p-4">
                    <div className="grid gap-4">
                      {filteredServices.map((service, index) => (
                        <div key={index} className="border-2 border-gray-300 p-4 hover:bg-blue-50 transition-colors">
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="font-bold text-blue-800 text-base">{service.name}</h4>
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
                          <p className="text-gray-600 text-sm mb-3">{service.description}</p>

                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs mb-3">
                            <div>
                              <span className="font-bold text-gray-700">💰 Fee:</span>
                              <div className="text-blue-600">{service.fee}</div>
                            </div>
                            <div>
                              <span className="font-bold text-gray-700">⏱️ Time:</span>
                              <div className="text-green-600">{service.time}</div>
                            </div>
                            <div>
                              <span className="font-bold text-gray-700">👥 Users:</span>
                              <div className="text-purple-600">{service.users.toLocaleString()}</div>
                            </div>
                            <div>
                              <Link
                                href={service.link}
                                className="bg-blue-600 text-white px-3 py-1 hover:bg-blue-700 transition-colors inline-block text-center"
                              >
                                Apply Now →
                              </Link>
                            </div>
                          </div>

                          <div className="flex space-x-2 text-xs">
                            <button className="text-blue-600 hover:underline">📋 View Details</button>
                            <button className="text-blue-600 hover:underline">📄 Download Form</button>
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
