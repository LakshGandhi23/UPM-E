"use client"
import { useState, useEffect } from "react"
import Link from "next/link"
import Header from "@/components/header"
import Navigation from "@/components/navigation"
import UrgentBanner from "@/components/urgent-banner"
import Footer from "@/components/footer"

const departments = [
  { name: "Ministry of Finance", code: "MOF", budget: "₹2,45,000 Cr", employees: 12847 },
  { name: "Ministry of Health", code: "MOH", budget: "₹1,89,500 Cr", employees: 45632 },
  { name: "Ministry of Education", code: "MOE", budget: "₹3,12,750 Cr", employees: 78945 },
  { name: "Ministry of Transport", code: "MOT", budget: "₹1,67,200 Cr", employees: 23456 },
  { name: "Ministry of Agriculture", code: "MOA", budget: "₹2,98,400 Cr", employees: 34567 },
  { name: "Ministry of Defense", code: "MOD", budget: "₹4,56,800 Cr", employees: 89012 },
]

const services = [
  {
    id: 1,
    name: "Income Tax Filing",
    icon: "💰",
    description: "File ITR online with digital signature",
    category: "Finance",
    users: 2847563,
  },
  {
    id: 2,
    name: "Passport Services",
    icon: "📘",
    description: "Apply for new passport or renewal",
    category: "Identity",
    users: 1234567,
  },
  {
    id: 3,
    name: "Driving License",
    icon: "🚗",
    description: "Apply for DL or vehicle registration",
    category: "Transport",
    users: 3456789,
  },
  {
    id: 4,
    name: "Property Registration",
    icon: "🏠",
    description: "Register property and land records",
    category: "Revenue",
    users: 987654,
  },
  {
    id: 5,
    name: "Business License",
    icon: "🏢",
    description: "Apply for trade license and permits",
    category: "Commerce",
    users: 567890,
  },
  {
    id: 6,
    name: "Birth Certificate",
    icon: "👶",
    description: "Apply for birth/death certificates",
    category: "Civil",
    users: 2345678,
  },
  {
    id: 7,
    name: "Pension Services",
    icon: "👴",
    description: "Apply for government pension schemes",
    category: "Social",
    users: 1876543,
  },
  {
    id: 8,
    name: "Electricity Connection",
    icon: "⚡",
    description: "New electricity connection application",
    category: "Utilities",
    users: 3214567,
  },
  {
    id: 9,
    name: "Water Connection",
    icon: "💧",
    description: "Municipal water connection services",
    category: "Utilities",
    users: 2987654,
  },
  {
    id: 10,
    name: "Food Safety License",
    icon: "🍽️",
    description: "FSSAI license for food businesses",
    category: "Health",
    users: 876543,
  },
  {
    id: 11,
    name: "Voter ID Card",
    icon: "🗳️",
    description: "Apply for voter identity card",
    category: "Election",
    users: 4567890,
  },
  {
    id: 12,
    name: "Ration Card",
    icon: "🌾",
    description: "Apply for PDS ration card",
    category: "Food",
    users: 5678901,
  },
]

const quickLinks = [
  "RTI Application",
  "Grievance Portal",
  "Tender Notices",
  "Job Vacancies",
  "Public Notices",
  "Forms Download",
  "Fee Calculator",
  "Status Tracker",
  "Document Verification",
  "Helpdesk",
  "Citizen Charter",
  "Service Standards",
  "Feedback System",
  "Mobile Apps",
  "Digital Payments",
]

const newsUpdates = [
  { date: "15 Jan 2001", title: "New Digital Signature Rules Implemented", category: "Policy" },
  { date: "12 Jan 2001", title: "Online Tax Filing Extended Till March 31", category: "Finance" },
  { date: "10 Jan 2001", title: "E-Governance Awards 2001 Announced", category: "Awards" },
  { date: "08 Jan 2001", title: "Cyber Security Guidelines Updated", category: "Security" },
  { date: "05 Jan 2001", title: "New Passport Seva Kendras Opened", category: "Services" },
  { date: "03 Jan 2001", title: "Digital India Initiative Phase 2 Launched", category: "Technology" },
]

const statistics = [
  { label: "Total Services", value: "247", icon: "🔧" },
  { label: "Daily Transactions", value: "1,24,567", icon: "💳" },
  { label: "Registered Users", value: "45,67,890", icon: "👥" },
  { label: "Success Rate", value: "98.7%", icon: "✅" },
  { label: "Avg Response Time", value: "2.3 sec", icon: "⚡" },
  { label: "Uptime", value: "99.9%", icon: "🔄" },
]

const urgentNotices = [
  "🚨 URGENT: System maintenance scheduled tonight 11 PM - 2 AM IST",
  "⚠️ ALERT: New cyber security guidelines effective immediately",
  "📢 NOTICE: Extended deadline for income tax filing - Apply now!",
  "🔔 UPDATE: Digital signature mandatory for all government transactions",
]

export default function UPMeCenter() {
  const [hitCount, setHitCount] = useState(1247856)
  const [onlineUsers, setOnlineUsers] = useState(12847)
  const [selectedDept, setSelectedDept] = useState(departments[0])
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [selectedService, setSelectedService] = useState(null)

  useEffect(() => {
    const timer = setInterval(() => {
      setHitCount((prev) => prev + Math.floor(Math.random() * 3) + 1)
      setOnlineUsers((prev) => prev + Math.floor(Math.random() * 10) - 5)
    }, 5000)

    return () => clearInterval(timer)
  }, [])

  const getQuickLinkUrl = (link) => {
    const linkMap = {
      "RTI Application": "/forms/rti-application",
      "Grievance Portal": "/forms/grievance",
      "Tender Notices": "/documents/tenders",
      "Job Vacancies": "/documents/jobs",
      "Public Notices": "/documents/notices",
      "Forms Download": "/documents/forms",
      "Fee Calculator": "/forms/fee-calculator",
      "Status Tracker": "/track-application",
      "Document Verification": "/forms/document-verification",
      Helpdesk: "/help",
      "Citizen Charter": "/documents/citizen-charter",
      "Service Standards": "/documents/service-standards",
      "Feedback System": "/forms/feedback",
      "Mobile Apps": "/documents/mobile-apps",
      "Digital Payments": "/forms/payments",
    }
    return linkMap[link] || "#"
  }

  const handleServiceClick = (service) => {
    setSelectedService(service)
  }

  return (
    <div className="min-h-screen bg-gray-100 font-sans text-xs">
      <Header />
      <UrgentBanner />
      <Navigation />

      {selectedService && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="classic-panel bg-white max-w-md w-full max-h-96 overflow-y-auto">
            <div className="section-header flex justify-between items-center">
              <span>
                {selectedService.icon} {selectedService.name}
              </span>
              <button onClick={() => setSelectedService(null)} className="classic-button text-xs px-2 py-1">
                ✕ Close
              </button>
            </div>
            <div className="p-4">
              <div className="mb-3">
                <strong>Service Category:</strong> {selectedService.category}
              </div>
              <div className="mb-3">
                <strong>Description:</strong> {selectedService.description}
              </div>
              <div className="mb-3">
                <strong>Active Users:</strong> {selectedService.users.toLocaleString()}
              </div>
              <div className="mb-4">
                <strong>Service Features:</strong>
                <ul className="list-disc list-inside text-xs mt-1 space-y-1">
                  <li>Online application submission</li>
                  <li>Real-time status tracking</li>
                  <li>Digital document upload</li>
                  <li>SMS/Email notifications</li>
                  <li>Secure payment gateway</li>
                </ul>
              </div>
              <div className="flex gap-2">
                <Link href={`/citizen-services/${selectedService.name.toLowerCase().replace(/\s+/g, "-")}`}>
                  <button className="classic-button text-xs">Apply Now</button>
                </Link>
                <Link href={`/forms/${selectedService.name.toLowerCase().replace(/\s+/g, "-")}`}>
                  <button className="classic-button text-xs">Download Form</button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-full mx-auto p-2">
        <div className="welcome-banner">
          <div className="flex flex-col sm:flex-row items-center space-y-3 sm:space-y-0 sm:space-x-4">
            <div className="service-icon w-16 h-16 text-2xl">🏛️</div>
            <div className="text-center sm:text-left flex-1">
              <h1 className="text-lg font-bold text-blue-900 mb-2">
                United Progressive Municipality - Electronic Center
              </h1>
              <p className="text-sm text-gray-700 leading-relaxed mb-2">
                Welcome to the official government portal providing 24/7 access to public services, information, and
                digital governance solutions for all citizens and businesses.
              </p>
              <div className="flex flex-wrap justify-center sm:justify-start gap-2 text-xs">
                <span className="bg-green-100 text-green-800 px-2 py-1 border border-green-300">✓ Secure</span>
                <span className="bg-blue-100 text-blue-800 px-2 py-1 border border-blue-300">✓ 24/7 Available</span>
                <span className="bg-purple-100 text-purple-800 px-2 py-1 border border-purple-300">✓ Mobile Ready</span>
              </div>
            </div>
          </div>
        </div>

        <div className="block lg:grid lg:grid-cols-12 gap-3">
          <div className="w-full lg:col-span-3 space-y-3 mb-4 lg:mb-0">
            <div className="sidebar-section">
              <div className="sidebar-header">🔗 Quick Access Portal</div>
              <div className="link-list">
                {quickLinks.slice(0, 10).map((link, index) => (
                  <Link key={index} href={getQuickLinkUrl(link)} className="link-item">
                    {link}
                  </Link>
                ))}
                <div className="text-center pt-2">
                  <Link href="/citizen-services">
                    <button className="classic-button text-xs">View All Services →</button>
                  </Link>
                </div>
              </div>
            </div>

            <div className="sidebar-section">
              <div className="sidebar-header">📊 Live Portal Statistics</div>
              <div className="p-2">
                <div className="stats-grid">
                  {statistics.map((stat, index) => (
                    <div key={index} className="stat-item">
                      <div className="text-lg mb-1">{stat.icon}</div>
                      <div className="font-bold text-blue-800 text-xs">{stat.value}</div>
                      <div className="text-gray-600 text-xs">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="sidebar-section">
              <div className="sidebar-header">🏛️ Government Departments</div>
              <div className="p-2">
                <select
                  className="classic-select w-full text-xs mb-2"
                  onChange={(e) => setSelectedDept(departments[Number.parseInt(e.target.value)])}
                >
                  {departments.map((dept, index) => (
                    <option key={index} value={index}>
                      {dept.name}
                    </option>
                  ))}
                </select>
                <div className="classic-inset-panel text-xs">
                  <div className="mb-1">
                    <strong>Department Code:</strong> {selectedDept.code}
                  </div>
                  <div className="mb-1">
                    <strong>Annual Budget:</strong> {selectedDept.budget}
                  </div>
                  <div>
                    <strong>Total Staff:</strong> {selectedDept.employees.toLocaleString()}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full lg:col-span-6 space-y-3 mb-4 lg:mb-0">
            <div className="classic-panel">
              <div className="section-header">🔧 Government Services Directory</div>
              <div className="p-3">
                <div className="feature-grid">
                  {services.map((service) => (
                    <div
                      key={service.id}
                      className="feature-card cursor-pointer hover:bg-blue-50 transition-colors"
                      onClick={() => handleServiceClick(service)}
                    >
                      <div className="flex items-start space-x-3">
                        <div className="service-icon">{service.icon}</div>
                        <div className="flex-1">
                          <h4 className="font-bold text-sm text-blue-900 mb-1">{service.name}</h4>
                          <p className="text-xs text-gray-700 mb-2 leading-relaxed">{service.description}</p>
                          <div className="flex justify-between text-xs">
                            <span className="bg-green-50 text-green-700 px-2 py-1 border border-green-200">
                              {service.category}
                            </span>
                            <span className="text-blue-600 font-medium">{service.users.toLocaleString()} users</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="classic-panel">
              <div className="section-header">📰 Latest Government News & Updates</div>
              <div className="p-3">
                <table className="news-table">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>News Title</th>
                      <th>Category</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {newsUpdates.map((news, index) => (
                      <tr key={index}>
                        <td className="font-mono text-blue-700">{news.date}</td>
                        <td className="text-blue-900 hover:underline cursor-pointer font-medium">{news.title}</td>
                        <td>
                          <span className="bg-blue-100 text-blue-800 px-2 py-1 text-xs border border-blue-200">
                            {news.category}
                          </span>
                        </td>
                        <td className="text-green-600 font-medium">Active</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="w-full lg:col-span-3 space-y-3">
            <div className="sidebar-section">
              <div className="sidebar-header">📊 Portal Analytics</div>
              <div className="p-3 text-center">
                <div className="stat-item mb-2">
                  <div className="text-2xl font-bold text-blue-900 font-mono">{hitCount.toLocaleString()}</div>
                  <div className="text-xs text-gray-600">Total Page Views</div>
                </div>
                <div className="stat-item mb-2">
                  <div className="text-xl font-bold text-green-700">{onlineUsers.toLocaleString()}</div>
                  <div className="text-xs text-gray-600">Active Users Online</div>
                </div>
                <div className="text-xs text-gray-500 mt-2">
                  Portal launched: January 1, 2001
                  <br />
                  Last updated: {new Date().toLocaleDateString()}
                </div>
              </div>
            </div>

            <div className="sidebar-section">
              <div className="sidebar-header">⚡ System Health Monitor</div>
              <div className="p-2 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span>🌐 Web Portal</span>
                  <span className="status-green font-bold">OPERATIONAL</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span>💳 Payment Gateway</span>
                  <span className="status-green font-bold">OPERATIONAL</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span>📱 Mobile Services</span>
                  <span className="status-green font-bold">OPERATIONAL</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span>🔐 Security Systems</span>
                  <span className="status-green font-bold">OPERATIONAL</span>
                </div>
                <div className="classic-inset-panel bg-green-50 mt-2 text-center">
                  <div className="text-xs font-bold text-green-800">99.9% Uptime</div>
                  <div className="text-xs text-gray-600">Last 30 days</div>
                </div>
              </div>
            </div>

            <div className="sidebar-section">
              <div className="sidebar-header">🔒 Security Information</div>
              <div className="p-2">
                <div className="classic-inset-panel bg-blue-50 text-center mb-2">
                  <div className="text-2xl mb-1">🔐</div>
                  <div className="text-xs font-bold text-blue-800">256-bit SSL Encryption</div>
                  <div className="text-xs text-gray-600">All data protected</div>
                </div>
                <div className="text-xs text-gray-700 leading-relaxed">
                  This portal uses advanced security measures including SSL encryption, multi-factor authentication, and
                  regular security audits to protect your data.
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
