"use client"
import { useState, useEffect } from "react"
import type React from "react"
import { useParams } from "next/navigation"
import Header from "@/components/header"
import Navigation from "@/components/navigation"
import UrgentBanner from "@/components/urgent-banner"
import Footer from "@/components/footer"

const formTemplates = {
  "itr-1": {
    name: "Income Tax Return (ITR-1) - Sahaj",
    description: "For individuals having income from salary, one house property and other sources",
    sections: [
      {
        title: "Personal Information",
        fields: [
          { name: "fullName", label: "Full Name", type: "text", required: true, placeholder: "Enter your full name" },
          { name: "pan", label: "PAN Number", type: "text", required: true, placeholder: "ABCDE1234F" },
          { name: "aadhaar", label: "Aadhaar Number", type: "text", required: true, placeholder: "1234 5678 9012" },
          { name: "dob", label: "Date of Birth", type: "date", required: true },
          { name: "gender", label: "Gender", type: "select", required: true, options: ["Male", "Female", "Other"] },
          { name: "mobile", label: "Mobile Number", type: "tel", required: true, placeholder: "+91 9876543210" },
          { name: "email", label: "Email Address", type: "email", required: true, placeholder: "your@email.com" },
        ],
      },
      {
        title: "Address Details",
        fields: [
          {
            name: "address",
            label: "Residential Address",
            type: "textarea",
            required: true,
            placeholder: "Enter complete address",
          },
          { name: "city", label: "City", type: "text", required: true },
          {
            name: "state",
            label: "State",
            type: "select",
            required: true,
            options: ["Delhi", "Mumbai", "Bangalore", "Chennai", "Kolkata"],
          },
          { name: "pincode", label: "PIN Code", type: "text", required: true, placeholder: "110001" },
          { name: "country", label: "Country", type: "text", required: true, value: "India", readonly: true },
        ],
      },
      {
        title: "Income Details",
        fields: [
          { name: "salaryIncome", label: "Salary Income", type: "number", required: true, placeholder: "0" },
          {
            name: "housePropertyIncome",
            label: "House Property Income",
            type: "number",
            required: false,
            placeholder: "0",
          },
          { name: "otherIncome", label: "Other Sources Income", type: "number", required: false, placeholder: "0" },
          { name: "totalIncome", label: "Total Income", type: "number", readonly: true, calculated: true },
        ],
      },
      {
        title: "Deductions",
        fields: [
          {
            name: "section80C",
            label: "Section 80C Deductions",
            type: "number",
            required: false,
            placeholder: "0",
            maxValue: 150000,
          },
          {
            name: "section80D",
            label: "Section 80D (Health Insurance)",
            type: "number",
            required: false,
            placeholder: "0",
          },
          { name: "section80G", label: "Section 80G (Donations)", type: "number", required: false, placeholder: "0" },
          { name: "totalDeductions", label: "Total Deductions", type: "number", readonly: true, calculated: true },
        ],
      },
      {
        title: "Tax Computation",
        fields: [
          { name: "taxableIncome", label: "Taxable Income", type: "number", readonly: true, calculated: true },
          { name: "taxLiability", label: "Tax Liability", type: "number", readonly: true, calculated: true },
          { name: "tdsDeducted", label: "TDS Deducted", type: "number", required: true, placeholder: "0" },
          { name: "taxPayable", label: "Tax Payable/Refundable", type: "number", readonly: true, calculated: true },
        ],
      },
    ],
    fee: "Free",
    processingTime: "Instant",
    digitalSignature: true,
    documents: ["Form 16", "Bank statements", "Investment proofs", "Rent receipts (if applicable)"],
  },
  passport: {
    name: "Passport Application Form",
    description: "Apply for fresh passport or reissue of passport",
    sections: [
      {
        title: "Applicant Details",
        fields: [
          { name: "surname", label: "Surname", type: "text", required: true, placeholder: "Enter surname" },
          { name: "givenName", label: "Given Name", type: "text", required: true, placeholder: "Enter given name" },
          { name: "dob", label: "Date of Birth", type: "date", required: true },
          { name: "placeOfBirth", label: "Place of Birth", type: "text", required: true },
          {
            name: "gender",
            label: "Gender",
            type: "select",
            required: true,
            options: ["Male", "Female", "Transgender"],
          },
          {
            name: "maritalStatus",
            label: "Marital Status",
            type: "select",
            required: true,
            options: ["Single", "Married", "Divorced", "Widowed"],
          },
        ],
      },
      {
        title: "Address Details",
        fields: [
          { name: "presentAddress", label: "Present Address", type: "textarea", required: true },
          { name: "permanentAddress", label: "Permanent Address", type: "textarea", required: true },
          { name: "mobile", label: "Mobile Number", type: "tel", required: true },
          { name: "email", label: "Email Address", type: "email", required: true },
        ],
      },
      {
        title: "Family Details",
        fields: [
          { name: "fatherName", label: "Father's Name", type: "text", required: true },
          { name: "motherName", label: "Mother's Name", type: "text", required: true },
          { name: "spouseName", label: "Spouse's Name", type: "text", required: false },
        ],
      },
      {
        title: "Other Details",
        fields: [
          {
            name: "educationQualification",
            label: "Educational Qualification",
            type: "select",
            required: true,
            options: [
              "7th Pass or below",
              "Between 8th to 9th",
              "10th Pass",
              "12th Pass",
              "Graduate",
              "Post Graduate and above",
            ],
          },
          {
            name: "employment",
            label: "Employment Type",
            type: "select",
            required: true,
            options: [
              "PSU",
              "Government",
              "Private",
              "Self Employed",
              "Retired",
              "Student",
              "Housewife",
              "Not Employed",
              "Others",
            ],
          },
          {
            name: "passportType",
            label: "Type of Passport",
            type: "select",
            required: true,
            options: ["36 Pages", "60 Pages"],
          },
          {
            name: "validityRequired",
            label: "Validity Required",
            type: "select",
            required: true,
            options: ["10 Years", "5 Years"],
          },
        ],
      },
    ],
    fee: "₹1,500 (36 pages), ₹2,000 (60 pages)",
    processingTime: "30 days (normal), 7 days (tatkal)",
    digitalSignature: false,
    documents: ["Birth certificate", "Address proof", "Identity proof", "Photographs"],
  },
  "gst-registration": {
    name: "GST Registration Form",
    description: "Application for registration under Goods and Services Tax",
    sections: [
      {
        title: "Business Details",
        fields: [
          { name: "legalName", label: "Legal Name of Business", type: "text", required: true },
          { name: "tradeName", label: "Trade Name", type: "text", required: false },
          {
            name: "constitution",
            label: "Constitution of Business",
            type: "select",
            required: true,
            options: ["Proprietorship", "Partnership", "Private Limited", "Public Limited", "LLP"],
          },
          { name: "pan", label: "PAN of Business", type: "text", required: true },
          { name: "dateOfIncorporation", label: "Date of Incorporation", type: "date", required: true },
        ],
      },
      {
        title: "Principal Place of Business",
        fields: [
          { name: "businessAddress", label: "Business Address", type: "textarea", required: true },
          {
            name: "state",
            label: "State",
            type: "select",
            required: true,
            options: ["Delhi", "Maharashtra", "Karnataka", "Tamil Nadu", "West Bengal"],
          },
          { name: "district", label: "District", type: "text", required: true },
          { name: "pincode", label: "PIN Code", type: "text", required: true },
        ],
      },
      {
        title: "Business Activities",
        fields: [
          {
            name: "natureOfBusiness",
            label: "Nature of Business",
            type: "select",
            required: true,
            options: ["Manufacturing", "Trading", "Service Provider", "Mixed"],
          },
          { name: "hsn", label: "HSN/SAC Code", type: "text", required: true },
          { name: "turnover", label: "Expected Annual Turnover", type: "number", required: true },
          { name: "commencementDate", label: "Date of Commencement", type: "date", required: true },
        ],
      },
      {
        title: "Authorized Signatory",
        fields: [
          { name: "signatoryName", label: "Name of Authorized Signatory", type: "text", required: true },
          { name: "designation", label: "Designation", type: "text", required: true },
          { name: "signatoryPan", label: "PAN of Signatory", type: "text", required: true },
          { name: "signatoryMobile", label: "Mobile Number", type: "tel", required: true },
          { name: "signatoryEmail", label: "Email Address", type: "email", required: true },
        ],
      },
    ],
    fee: "Free",
    processingTime: "3-7 working days",
    digitalSignature: true,
    documents: ["PAN Card", "Aadhaar Card", "Business registration proof", "Address proof", "Bank statement"],
  },
}

export default function FormFiller() {
  const params = useParams()
  const formId = params.formId as string
  const form = formTemplates[formId as keyof typeof formTemplates]

  const [currentSection, setCurrentSection] = useState(0)
  const [formData, setFormData] = useState<Record<string, any>>({})
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [autoSaveStatus, setAutoSaveStatus] = useState("Saved")

  useEffect(() => {
    // Auto-save functionality
    const autoSaveTimer = setInterval(() => {
      if (Object.keys(formData).length > 0) {
        localStorage.setItem(`form_${formId}`, JSON.stringify(formData))
        setAutoSaveStatus("Saved")
      }
    }, 30000) // Auto-save every 30 seconds

    return () => clearInterval(autoSaveTimer)
  }, [formData, formId])

  useEffect(() => {
    // Load saved data
    const savedData = localStorage.getItem(`form_${formId}`)
    if (savedData) {
      setFormData(JSON.parse(savedData))
    }
  }, [formId])

  if (!form) {
    return <div>Form not found</div>
  }

  const handleInputChange = (fieldName: string, value: any) => {
    setFormData((prev) => ({ ...prev, [fieldName]: value }))
    setAutoSaveStatus("Saving...")

    // Clear error when user starts typing
    if (errors[fieldName]) {
      setErrors((prev) => ({ ...prev, [fieldName]: "" }))
    }

    // Handle calculated fields
    if (formId === "itr-1") {
      const newData = { ...formData, [fieldName]: value }

      if (["salaryIncome", "housePropertyIncome", "otherIncome"].includes(fieldName)) {
        const total =
          (Number(newData.salaryIncome) || 0) +
          (Number(newData.housePropertyIncome) || 0) +
          (Number(newData.otherIncome) || 0)
        newData.totalIncome = total
      }

      if (["section80C", "section80D", "section80G"].includes(fieldName)) {
        const totalDeductions =
          (Number(newData.section80C) || 0) + (Number(newData.section80D) || 0) + (Number(newData.section80G) || 0)
        newData.totalDeductions = totalDeductions
      }

      // Calculate taxable income and tax liability
      if (newData.totalIncome && newData.totalDeductions !== undefined) {
        newData.taxableIncome = Math.max(0, newData.totalIncome - newData.totalDeductions - 250000) // Basic exemption

        // Simple tax calculation (for demo)
        let tax = 0
        if (newData.taxableIncome > 0) {
          if (newData.taxableIncome <= 250000) tax = newData.taxableIncome * 0.05
          else if (newData.taxableIncome <= 500000) tax = 12500 + (newData.taxableIncome - 250000) * 0.2
          else tax = 62500 + (newData.taxableIncome - 500000) * 0.3
        }
        newData.taxLiability = Math.round(tax)
        newData.taxPayable = newData.taxLiability - (Number(newData.tdsDeducted) || 0)
      }

      setFormData(newData)
    }
  }

  const validateSection = (sectionIndex: number) => {
    const section = form.sections[sectionIndex]
    const newErrors: Record<string, string> = {}

    section.fields.forEach((field) => {
      if (field.required && !formData[field.name]) {
        newErrors[field.name] = `${field.label} is required`
      }

      if (field.type === "email" && formData[field.name] && !/\S+@\S+\.\S+/.test(formData[field.name])) {
        newErrors[field.name] = "Please enter a valid email address"
      }

      if (field.type === "tel" && formData[field.name] && !/^\+?[\d\s-()]+$/.test(formData[field.name])) {
        newErrors[field.name] = "Please enter a valid phone number"
      }

      if (field.maxValue && formData[field.name] > field.maxValue) {
        newErrors[field.name] = `Maximum value is ${field.maxValue}`
      }
    })

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNext = () => {
    if (validateSection(currentSection)) {
      setCurrentSection((prev) => Math.min(prev + 1, form.sections.length - 1))
    }
  }

  const handlePrevious = () => {
    setCurrentSection((prev) => Math.max(prev - 1, 0))
  }

  const handleSubmit = async () => {
    if (!validateSection(currentSection)) return

    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const referenceId = "REF" + Math.random().toString(36).substr(2, 9).toUpperCase()
    alert(`Form submitted successfully! Reference ID: ${referenceId}`)

    // Clear saved data
    localStorage.removeItem(`form_${formId}`)

    setIsSubmitting(false)
  }

  const renderField = (field: any) => {
    const commonProps = {
      id: field.name,
      name: field.name,
      value: formData[field.name] || field.value || "",
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
        handleInputChange(field.name, e.target.value),
      className: `w-full p-2 border-2 ${errors[field.name] ? "border-red-300" : "border-gray-300"} text-sm`,
      placeholder: field.placeholder,
      required: field.required,
      readOnly: field.readonly,
    }

    switch (field.type) {
      case "select":
        return (
          <select {...commonProps}>
            <option value="">Select {field.label}</option>
            {field.options?.map((option: string, index: number) => (
              <option key={index} value={option}>
                {option}
              </option>
            ))}
          </select>
        )
      case "textarea":
        return <textarea {...commonProps} rows={3} />
      case "number":
        return <input {...commonProps} type="number" />
      case "date":
        return <input {...commonProps} type="date" />
      case "email":
        return <input {...commonProps} type="email" />
      case "tel":
        return <input {...commonProps} type="tel" />
      default:
        return <input {...commonProps} type="text" />
    }
  }

  const currentSectionData = form.sections[currentSection]
  const progress = ((currentSection + 1) / form.sections.length) * 100

  return (
    <div className="min-h-screen bg-gray-100 font-sans text-sm">
      <Header />
      <UrgentBanner />
      <Navigation />

      <div className="max-w-4xl mx-auto p-4">
        <div className="bg-white border-2 border-gray-400 shadow-lg">
          <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 text-white px-4 py-3 border-b-2 border-indigo-800">
            <h1 className="text-xl font-bold">{form.name}</h1>
            <p className="text-indigo-200 text-sm">{form.description}</p>
          </div>

          {/* Progress Bar */}
          <div className="p-4 bg-gray-50 border-b-2 border-gray-300">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-bold">
                Section {currentSection + 1} of {form.sections.length}
              </span>
              <span className="text-xs text-gray-600">Auto-save: {autoSaveStatus}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <div className="flex justify-between text-xs text-gray-600 mt-1">
              {form.sections.map((section, index) => (
                <span key={index} className={index <= currentSection ? "text-indigo-600 font-bold" : ""}>
                  {section.title}
                </span>
              ))}
            </div>
          </div>

          {/* Form Content */}
          <div className="p-6">
            <h2 className="text-lg font-bold text-gray-800 mb-4">{currentSectionData.title}</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentSectionData.fields.map((field, index) => (
                <div key={index} className={field.type === "textarea" ? "md:col-span-2" : ""}>
                  <label htmlFor={field.name} className="block text-sm font-bold text-gray-700 mb-2">
                    {field.label}
                    {field.required && <span className="text-red-500 ml-1">*</span>}
                    {field.calculated && <span className="text-blue-500 ml-1">(Auto-calculated)</span>}
                  </label>
                  {renderField(field)}
                  {errors[field.name] && <p className="text-red-500 text-xs mt-1">{errors[field.name]}</p>}
                  {field.maxValue && (
                    <p className="text-gray-500 text-xs mt-1">Maximum: {field.maxValue.toLocaleString()}</p>
                  )}
                </div>
              ))}
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-between items-center mt-8 pt-4 border-t border-gray-300">
              <button
                onClick={handlePrevious}
                disabled={currentSection === 0}
                className="bg-gray-300 text-gray-700 px-6 py-2 disabled:opacity-50 hover:bg-gray-400 transition-colors"
              >
                ← Previous
              </button>

              <div className="flex space-x-3">
                <button
                  onClick={() => {
                    localStorage.setItem(`form_${formId}`, JSON.stringify(formData))
                    alert("Form saved as draft!")
                  }}
                  className="bg-blue-600 text-white px-4 py-2 hover:bg-blue-700 transition-colors"
                >
                  💾 Save Draft
                </button>

                {currentSection === form.sections.length - 1 ? (
                  <button
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className="bg-green-600 text-white px-6 py-2 hover:bg-green-700 disabled:opacity-50 transition-colors"
                  >
                    {isSubmitting ? "Submitting..." : "Submit Form"}
                  </button>
                ) : (
                  <button
                    onClick={handleNext}
                    className="bg-indigo-600 text-white px-6 py-2 hover:bg-indigo-700 transition-colors"
                  >
                    Next →
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Form Info Sidebar */}
          <div className="bg-gray-50 border-t-2 border-gray-300 p-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
              <div>
                <span className="font-bold text-gray-700">Processing Fee:</span>
                <div className="text-blue-600">{form.fee}</div>
              </div>
              <div>
                <span className="font-bold text-gray-700">Processing Time:</span>
                <div className="text-green-600">{form.processingTime}</div>
              </div>
              <div>
                <span className="font-bold text-gray-700">Digital Signature:</span>
                <div className={form.digitalSignature ? "text-purple-600" : "text-gray-600"}>
                  {form.digitalSignature ? "Required" : "Not Required"}
                </div>
              </div>
              <div>
                <span className="font-bold text-gray-700">Required Documents:</span>
                <div className="text-orange-600">{form.documents.length} documents</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
