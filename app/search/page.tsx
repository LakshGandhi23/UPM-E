"use client"
import { useState } from "react"
import Header from "@/components/header"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"

const searchCategories = [
  "All Categories",
  "Services",
  "Forms",
  "Documents",
  "News",
  "Departments",
  "Policies",
  "Tenders",
  "Jobs",
]

const sampleResults = [
  {
    title: "Income Tax Filing Service",
    category: "Services",
    description: "File your income tax returns online with digital signature support",
    url: "/citizen-services/income-tax",
    lastUpdated: "15 Jan 2001",
  },
  {
    title: "Passport Application Form",
    category: "Forms",
    description: "Download and fill passport application form for new passport or renewal",
    url: "/forms/passport-application",
    lastUpdated: "12 Jan 2001",
  },
  {
    title: "Digital Signature Guidelines",
    category: "Documents",
    description: "Complete guide for obtaining and using digital signatures for government services",
    url: "/documents/digital-signature-guide.pdf",
    lastUpdated: "10 Jan 2001",
  },
  {
    title: "Ministry of Finance Budget 2001",
    category: "News",
    description: "Annual budget announcement and allocation details for fiscal year 2001-2002",
    url: "/news/budget-2001",
    lastUpdated: "08 Jan 2001",
  },
  {
    title: "Software Developer Position",
    category: "Jobs",
    description: "Government seeks experienced software developers for e-governance initiatives",
    url: "/jobs/software-developer-2001",
    lastUpdated: "05 Jan 2001",
  },
]

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All Categories")
  const [searchResults, setSearchResults] = useState(sampleResults)
  const [isAdvancedSearch, setIsAdvancedSearch] = useState(false)

  const handleSearch = () => {
    // Simulate search functionality
    const filtered = sampleResults.filter(
      (result) =>
        (selectedCategory === "All Categories" || result.category === selectedCategory) &&
        (searchQuery === "" ||
          result.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          result.description.toLowerCase().includes(searchQuery.toLowerCase())),
    )
    setSearchResults(filtered)
  }

  return (
    <div className="min-h-screen bg-white font-sans text-xs">
      <Header />
      <Navigation />

      <div className="max-w-full mx-auto p-2">
        <div className="classic-panel mb-4">
          <div className="classic-nav mb-2">
            <h1 className="font-bold text-sm">🔍 Advanced Search Portal</h1>
          </div>

          <div className="p-4">
            <div className="classic-inset-panel mb-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold mb-1">Search Query:</label>
                  <input
                    type="text"
                    className="classic-input w-full"
                    placeholder="Enter keywords to search..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Category:</label>
                  <select
                    className="classic-select w-full"
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                  >
                    {searchCategories.map((category, index) => (
                      <option key={index} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-4">
                <button className="classic-button mr-2" onClick={handleSearch}>
                  🔍 Search
                </button>
                <button className="classic-button mr-2" onClick={() => setIsAdvancedSearch(!isAdvancedSearch)}>
                  {isAdvancedSearch ? "Simple Search" : "Advanced Search"}
                </button>
                <button
                  className="classic-button"
                  onClick={() => {
                    setSearchQuery("")
                    setSelectedCategory("All Categories")
                    setSearchResults(sampleResults)
                  }}
                >
                  Clear
                </button>
              </div>

              {isAdvancedSearch && (
                <div className="classic-inset-panel mt-4 bg-gray-50">
                  <h3 className="font-bold text-xs mb-2">Advanced Search Options</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold mb-1">Date Range:</label>
                      <div className="flex space-x-2">
                        <input type="date" className="classic-input flex-1" />
                        <span className="text-xs self-center">to</span>
                        <input type="date" className="classic-input flex-1" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold mb-1">Department:</label>
                      <select className="classic-select w-full">
                        <option>All Departments</option>
                        <option>Ministry of Finance</option>
                        <option>Ministry of Health</option>
                        <option>Ministry of Education</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold mb-1">Language:</label>
                      <select className="classic-select w-full">
                        <option>English</option>
                        <option>Hindi</option>
                        <option>Regional Languages</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold mb-1">File Type:</label>
                      <select className="classic-select w-full">
                        <option>All Types</option>
                        <option>PDF Documents</option>
                        <option>Web Pages</option>
                        <option>Forms</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="classic-panel">
              <div className="classic-nav mb-2">
                <h2 className="font-bold text-xs">Search Results ({searchResults.length} found)</h2>
              </div>

              <div className="p-2">
                {searchResults.length > 0 ? (
                  <div className="space-y-3">
                    {searchResults.map((result, index) => (
                      <div key={index} className="classic-inset-panel hover:bg-blue-50">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-bold text-xs text-blue-800 hover:underline cursor-pointer">
                            {result.title}
                          </h3>
                          <span className="bg-gray-200 text-gray-700 px-2 py-1 rounded text-xs">{result.category}</span>
                        </div>
                        <p className="text-xs text-gray-700 mb-2">{result.description}</p>
                        <div className="flex justify-between items-center text-xs">
                          <span className="text-blue-600 hover:underline cursor-pointer">{result.url}</span>
                          <span className="text-gray-500">Updated: {result.lastUpdated}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <div className="text-4xl mb-4">🔍</div>
                    <h3 className="font-bold text-sm mb-2">No Results Found</h3>
                    <p className="text-xs text-gray-600">Try adjusting your search terms or category selection.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
