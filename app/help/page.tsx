"use client"
import { useState } from "react"
import Header from "@/components/header"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"

const faqCategories = [
  "General",
  "Account & Login",
  "Services",
  "Payments",
  "Technical Support",
  "Documents",
  "Security",
]

const faqs = [
  {
    category: "General",
    question: "What is UPM eCenter?",
    answer:
      "UPM eCenter is the official digital governance portal providing online access to government services, forms, and information for citizens and businesses.",
  },
  {
    category: "Account & Login",
    question: "How do I create an account?",
    answer:
      "Click on 'Register New Account' on the login page, fill in your details, verify your email/mobile, and your account will be activated within 24 hours.",
  },
  {
    category: "Services",
    question: "How long does it take to process applications?",
    answer:
      "Processing times vary by service. Most applications are processed within 7-15 working days. You can track your application status using the Application ID.",
  },
  {
    category: "Payments",
    question: "What payment methods are accepted?",
    answer:
      "We accept credit/debit cards, net banking, UPI, and digital wallets. All payments are secured with 256-bit SSL encryption.",
  },
  {
    category: "Technical Support",
    question: "The website is not loading properly. What should I do?",
    answer:
      "Clear your browser cache, ensure JavaScript is enabled, and try using a different browser. For persistent issues, contact our technical support team.",
  },
  {
    category: "Documents",
    question: "What document formats are accepted for upload?",
    answer:
      "We accept PDF, JPG, PNG, and DOC formats. Maximum file size is 5MB per document. Ensure documents are clear and readable.",
  },
  {
    category: "Security",
    question: "How secure is my personal information?",
    answer:
      "All data is encrypted using 256-bit SSL technology and stored in secure government servers. We follow strict data protection protocols and never share personal information with third parties.",
  },
]

export default function HelpPage() {
  const [selectedCategory, setSelectedCategory] = useState("General")
  const [searchQuery, setSearchQuery] = useState("")
  const [chatMessage, setChatMessage] = useState("")

  const filteredFAQs = faqs.filter(
    (faq) =>
      (selectedCategory === "General" || faq.category === selectedCategory) &&
      (searchQuery === "" ||
        faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchQuery.toLowerCase())),
  )

  return (
    <div className="min-h-screen bg-white font-sans text-xs">
      <Header />
      <Navigation />

      <div className="max-w-6xl mx-auto p-2">
        <div className="classic-panel mb-4">
          <div className="classic-nav mb-2">
            <h1 className="font-bold text-sm">❓ Help & Support Center</h1>
          </div>

          <div className="p-4">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
              <div className="lg:col-span-1">
                <div className="classic-panel">
                  <div className="classic-nav mb-2">
                    <h2 className="font-bold text-xs">📞 Contact Support</h2>
                  </div>
                  <div className="p-3 space-y-3">
                    <div className="classic-inset-panel">
                      <div className="text-xs font-bold mb-1">📞 Phone Support</div>
                      <div className="text-xs">1800-123-HELP</div>
                      <div className="text-xs text-gray-600">24/7 Available</div>
                    </div>

                    <div className="classic-inset-panel">
                      <div className="text-xs font-bold mb-1">📧 Email Support</div>
                      <div className="text-xs">help@upm.gov</div>
                      <div className="text-xs text-gray-600">Response within 24 hours</div>
                    </div>

                    <div className="classic-inset-panel">
                      <div className="text-xs font-bold mb-1">💬 Live Chat</div>
                      <button className="classic-button w-full">Start Chat</button>
                      <div className="text-xs text-gray-600 mt-1">Mon-Fri 9AM-6PM</div>
                    </div>

                    <div className="classic-inset-panel">
                      <div className="text-xs font-bold mb-1">🏢 Visit Office</div>
                      <div className="text-xs">UPM Digital Center</div>
                      <div className="text-xs">Central Secretariat</div>
                      <div className="text-xs text-gray-600">Mon-Fri 10AM-5PM</div>
                    </div>
                  </div>
                </div>

                <div className="classic-panel mt-4">
                  <div className="classic-nav mb-2">
                    <h2 className="font-bold text-xs">🔍 Search Help</h2>
                  </div>
                  <div className="p-3">
                    <input
                      type="text"
                      className="classic-input w-full"
                      placeholder="Search help topics..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-3">
                <div className="classic-panel">
                  <div className="classic-nav mb-2">
                    <h2 className="font-bold text-xs">❓ Frequently Asked Questions</h2>
                  </div>

                  <div className="p-3">
                    <div className="classic-inset-panel mb-4">
                      <div className="flex flex-wrap gap-2">
                        {faqCategories.map((category, index) => (
                          <button
                            key={index}
                            className={`classic-button text-xs ${selectedCategory === category ? "bg-blue-200" : ""}`}
                            onClick={() => setSelectedCategory(category)}
                          >
                            {category}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3">
                      {filteredFAQs.map((faq, index) => (
                        <div key={index} className="classic-inset-panel">
                          <div className="font-bold text-xs text-blue-800 mb-2">Q: {faq.question}</div>
                          <div className="text-xs text-gray-700 leading-relaxed">A: {faq.answer}</div>
                          <div className="mt-2 text-xs text-gray-500">Category: {faq.category}</div>
                        </div>
                      ))}
                    </div>

                    {filteredFAQs.length === 0 && (
                      <div className="text-center py-8">
                        <div className="text-4xl mb-4">🔍</div>
                        <h3 className="font-bold text-sm mb-2">No Results Found</h3>
                        <p className="text-xs text-gray-600">Try different search terms or browse by category.</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="classic-panel mt-4">
                  <div className="classic-nav mb-2">
                    <h2 className="font-bold text-xs">📝 Submit a Query</h2>
                  </div>
                  <div className="p-3">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold mb-1">Your Name:</label>
                        <input type="text" className="classic-input w-full" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold mb-1">Email:</label>
                        <input type="email" className="classic-input w-full" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold mb-1">Phone:</label>
                        <input type="tel" className="classic-input w-full" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold mb-1">Category:</label>
                        <select className="classic-select w-full">
                          <option>Select Category</option>
                          {faqCategories.map((cat, index) => (
                            <option key={index} value={cat}>
                              {cat}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className="mt-4">
                      <label className="block text-xs font-bold mb-1">Your Query:</label>
                      <textarea
                        className="classic-input w-full h-20 resize-none"
                        placeholder="Describe your issue or question in detail..."
                      ></textarea>
                    </div>
                    <div className="mt-4 space-x-2">
                      <button className="classic-button">📤 Submit Query</button>
                      <button className="classic-button">📎 Attach File</button>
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
