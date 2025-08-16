"use client"
import { useState } from "react"
import Header from "@/components/header"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"

const sampleApplications = [
  {
    id: "UPM2001001234",
    service: "Passport Application",
    status: "Under Review",
    stage: 3,
    totalStages: 5,
    submittedDate: "10 Jan 2001",
    expectedDate: "25 Jan 2001",
    lastUpdate: "15 Jan 2001",
    officer: "Mr. Kumar Singh",
    stages: [
      { name: "Application Submitted", completed: true, date: "10 Jan 2001" },
      { name: "Document Verification", completed: true, date: "12 Jan 2001" },
      { name: "Background Check", completed: true, date: "15 Jan 2001" },
      { name: "Final Review", completed: false, date: "" },
      { name: "Passport Dispatch", completed: false, date: "" },
    ],
  },
  {
    id: "UPM2001005678",
    service: "Business License",
    status: "Approved",
    stage: 4,
    totalStages: 4,
    submittedDate: "05 Jan 2001",
    expectedDate: "20 Jan 2001",
    lastUpdate: "18 Jan 2001",
    officer: "Ms. Priya Sharma",
    stages: [
      { name: "Application Received", completed: true, date: "05 Jan 2001" },
      { name: "Fee Payment", completed: true, date: "06 Jan 2001" },
      { name: "Site Inspection", completed: true, date: "15 Jan 2001" },
      { name: "License Issued", completed: true, date: "18 Jan 2001" },
    ],
  },
]

export default function TrackApplicationPage() {
  const [applicationId, setApplicationId] = useState("")
  const [mobileNumber, setMobileNumber] = useState("")
  const [trackedApplication, setTrackedApplication] = useState<any>(null)

  const handleTrack = () => {
    const found = sampleApplications.find((app) => app.id === applicationId)
    setTrackedApplication(found || null)
  }

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "approved":
        return "status-green"
      case "under review":
        return "status-yellow"
      case "rejected":
        return "status-red"
      default:
        return "text-gray-600"
    }
  }

  return (
    <div className="min-h-screen bg-white font-sans text-xs">
      <Header />
      <Navigation />

      <div className="max-w-6xl mx-auto p-2">
        <div className="classic-panel mb-4">
          <div className="classic-nav mb-2">
            <h1 className="font-bold text-sm">📋 Application Tracking System</h1>
          </div>

          <div className="p-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <div className="lg:col-span-1">
                <div className="classic-inset-panel">
                  <h2 className="font-bold text-xs mb-3">Track Your Application</h2>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-bold mb-1">Application ID:</label>
                      <input
                        type="text"
                        className="classic-input w-full"
                        placeholder="e.g., UPM2001001234"
                        value={applicationId}
                        onChange={(e) => setApplicationId(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold mb-1">Mobile Number:</label>
                      <input
                        type="tel"
                        className="classic-input w-full"
                        placeholder="Enter registered mobile"
                        value={mobileNumber}
                        onChange={(e) => setMobileNumber(e.target.value)}
                      />
                    </div>
                    <button className="classic-button w-full" onClick={handleTrack}>
                      🔍 Track Application
                    </button>
                  </div>
                </div>

                <div className="classic-panel mt-4">
                  <div className="classic-nav mb-2">
                    <h3 className="font-bold text-xs">📞 Support</h3>
                  </div>
                  <div className="p-2 space-y-2">
                    <div className="text-xs">
                      <strong>Tracking Helpline:</strong>
                      <br />
                      1800-TRACK-APP
                    </div>
                    <div className="text-xs">
                      <strong>Email Support:</strong>
                      <br />
                      track@upm.gov
                    </div>
                    <button className="classic-button w-full">💬 Chat Support</button>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-2">
                {trackedApplication ? (
                  <div className="space-y-4">
                    <div className="classic-panel">
                      <div className="classic-nav mb-2">
                        <h2 className="font-bold text-xs">Application Details</h2>
                      </div>
                      <div className="p-3">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <div className="classic-inset-panel">
                              <table className="w-full text-xs">
                                <tbody>
                                  <tr>
                                    <td className="font-bold py-1">Application ID:</td>
                                    <td className="py-1 font-mono">{trackedApplication.id}</td>
                                  </tr>
                                  <tr>
                                    <td className="font-bold py-1">Service:</td>
                                    <td className="py-1">{trackedApplication.service}</td>
                                  </tr>
                                  <tr>
                                    <td className="font-bold py-1">Status:</td>
                                    <td className={`py-1 font-bold ${getStatusColor(trackedApplication.status)}`}>
                                      {trackedApplication.status}
                                    </td>
                                  </tr>
                                  <tr>
                                    <td className="font-bold py-1">Processing Officer:</td>
                                    <td className="py-1">{trackedApplication.officer}</td>
                                  </tr>
                                </tbody>
                              </table>
                            </div>
                          </div>
                          <div>
                            <div className="classic-inset-panel">
                              <table className="w-full text-xs">
                                <tbody>
                                  <tr>
                                    <td className="font-bold py-1">Submitted:</td>
                                    <td className="py-1">{trackedApplication.submittedDate}</td>
                                  </tr>
                                  <tr>
                                    <td className="font-bold py-1">Expected Completion:</td>
                                    <td className="py-1">{trackedApplication.expectedDate}</td>
                                  </tr>
                                  <tr>
                                    <td className="font-bold py-1">Last Updated:</td>
                                    <td className="py-1">{trackedApplication.lastUpdate}</td>
                                  </tr>
                                  <tr>
                                    <td className="font-bold py-1">Progress:</td>
                                    <td className="py-1">
                                      {trackedApplication.stage}/{trackedApplication.totalStages} stages
                                    </td>
                                  </tr>
                                </tbody>
                              </table>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="classic-panel">
                      <div className="classic-nav mb-2">
                        <h2 className="font-bold text-xs">Processing Timeline</h2>
                      </div>
                      <div className="p-3">
                        <div className="space-y-3">
                          {trackedApplication.stages.map((stage: any, index: number) => (
                            <div key={index} className="flex items-center space-x-3">
                              <div
                                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs ${
                                  stage.completed
                                    ? "bg-green-500 border-green-500 text-white"
                                    : "bg-gray-200 border-gray-300 text-gray-500"
                                }`}
                              >
                                {stage.completed ? "✓" : index + 1}
                              </div>
                              <div className="flex-1">
                                <div
                                  className={`font-bold text-xs ${stage.completed ? "text-green-800" : "text-gray-600"}`}
                                >
                                  {stage.name}
                                </div>
                                {stage.date && <div className="text-xs text-gray-500">{stage.date}</div>}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="classic-panel">
                      <div className="classic-nav mb-2">
                        <h2 className="font-bold text-xs">Actions</h2>
                      </div>
                      <div className="p-3 space-x-2">
                        <button className="classic-button">📄 Download Receipt</button>
                        <button className="classic-button">📧 Email Status</button>
                        <button className="classic-button">📱 SMS Updates</button>
                        <button className="classic-button">❓ Raise Query</button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="classic-inset-panel text-center py-8">
                    <div className="text-4xl mb-4">📋</div>
                    <h2 className="font-bold text-sm mb-2">Track Your Application</h2>
                    <p className="text-xs text-gray-600 mb-4">
                      Enter your Application ID and mobile number to track the status of your government service
                      application.
                    </p>
                    <div className="classic-inset-panel bg-blue-50 text-left">
                      <h3 className="font-bold text-xs mb-2">Sample Application IDs for Demo:</h3>
                      <ul className="text-xs space-y-1">
                        <li>• UPM2001001234 (Passport Application - Under Review)</li>
                        <li>• UPM2001005678 (Business License - Approved)</li>
                      </ul>
                    </div>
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
