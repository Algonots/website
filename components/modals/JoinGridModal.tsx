"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

interface JoinGridModalProps {
  isOpen: boolean
  onClose: () => void
}

interface FormData {
  descriptions: string[]
  fullName: string
  organizationName: string
  roleDesignation: string
  contactNumber: string
  emailAddress: string
  projectDescription: string
  websiteLinkedIn: string
}

interface ValidationErrors {
  descriptions?: string
  fullName?: string
  organizationName?: string
  emailAddress?: string
  contactNumber?: string
  general?: string
}

type SubmissionStatus = 'idle' | 'submitting' | 'success' | 'error'

export function JoinGridModal({ isOpen, onClose }: JoinGridModalProps) {
  const [isClosing, setIsClosing] = useState(false)
  const [submissionStatus, setSubmissionStatus] = useState<SubmissionStatus>('idle')
  const [validationErrors, setValidationErrors] = useState<ValidationErrors>({})
  const [formData, setFormData] = useState<FormData>({
    descriptions: [],
    fullName: "",
    organizationName: "",
    roleDesignation: "",
    contactNumber: "",
    emailAddress: "",
    projectDescription: "",
    websiteLinkedIn: "",
  })

  const descriptionOptions = [
    "I have a gig platform to integrate",
    "I manage a talent pool or community",
    "I want to post a project and get it done",
    "I'm a freelancer and want to join the network",
    "I'm exploring open gig infrastructure",
  ]

  const handleDescriptionToggle = (option: string) => {
    setFormData(prev => ({
      ...prev,
      descriptions: prev.descriptions.includes(option)
        ? prev.descriptions.filter(desc => desc !== option)
        : [...prev.descriptions, option]
    }))
  }

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const validateForm = (): boolean => {
    const errors: ValidationErrors = {}

    // Validate descriptions
    if (formData.descriptions.length === 0) {
      errors.descriptions = "Please select at least one option that describes you"
    }

    // Validate full name
    if (!formData.fullName.trim()) {
      errors.fullName = "Full name is required"
    } else if (formData.fullName.trim().length < 2) {
      errors.fullName = "Full name must be at least 2 characters"
    }

    // Validate organization name
    if (!formData.organizationName.trim()) {
      errors.organizationName = "Organization name is required"
    }

    // Validate email
    if (!formData.emailAddress.trim()) {
      errors.emailAddress = "Email address is required"
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(formData.emailAddress)) {
        errors.emailAddress = "Please enter a valid email address"
      }
    }

    // Validate contact number (optional but if provided, should be valid)
    if (formData.contactNumber.trim() && formData.contactNumber.trim().length < 10) {
      errors.contactNumber = "Please enter a valid contact number (at least 10 digits)"
    }

    setValidationErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Clear previous errors
    setValidationErrors({})
    
    // Validate form
    if (!validateForm()) {
      return
    }
    
    setSubmissionStatus('submitting')
    
    console.log('Form submission started')
    console.log('Form data:', formData)

    try {
      const submitData = {
        descriptions: formData.descriptions.join(', '),
        fullName: formData.fullName,
        organizationName: formData.organizationName,
        roleDesignation: formData.roleDesignation,
        contactNumber: formData.contactNumber,
        emailAddress: formData.emailAddress,
        projectDescription: formData.projectDescription,
        websiteLinkedIn: formData.websiteLinkedIn,
      }
      
      console.log('Submitting data:', submitData)
      
      // Submit to Google Sheets
      const response = await fetch('/api/submit-join-grid', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(submitData),
      })

      console.log('Response status:', response.status)
      console.log('Response ok:', response.ok)
      
      const responseData = await response.json()
      console.log('Response data:', responseData)

      if (response.ok) {
        setSubmissionStatus('success')
        console.log('Submission successful!')
        // Reset form after successful submission
        setTimeout(() => {
          setFormData({
            descriptions: [],
            fullName: "",
            organizationName: "",
            roleDesignation: "",
            contactNumber: "",
            emailAddress: "",
            projectDescription: "",
            websiteLinkedIn: "",
          })
        }, 2000)
      } else {
        const errorMessage = responseData.message || 'Submission failed. Please try again.'
        setValidationErrors({ general: errorMessage })
        setSubmissionStatus('error')
        return
      }
    } catch (error) {
      console.error('Error submitting form:', error)
      const errorMessage = error instanceof Error 
        ? error.message 
        : 'Network error. Please check your connection and try again.'
      setValidationErrors({ general: errorMessage })
      setSubmissionStatus('error')
    }
  }

  const handleClose = () => {
    if (submissionStatus === 'success') {
      setSubmissionStatus('idle')
    }
    setIsClosing(true)
    // Allow animation to complete before calling onClose
    setTimeout(() => {
      setIsClosing(false)
      onClose()
    }, 800)
  }

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  return (
    <AnimatePresence mode="wait">
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={handleClose}
        >
          <motion.div
            className="w-full max-w-4xl h-full max-h-[95vh] bg-white rounded-2xl overflow-hidden shadow-2xl"
            initial={{ y: "100%" }}
            animate={{ y: isClosing ? "100%" : 0 }}
            exit={{ y: "100%" }}
            transition={{ 
              type: "spring", 
              stiffness: 300, 
              damping: 30,
              duration: 0.8 
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-white border-b border-gray-100 px-8 py-6 flex items-center justify-between">
              <h2 className="text-3xl font-bold text-black">Join the Grid</h2>
              <button
                onClick={handleClose}
                className="p-3 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <motion.div
              className="p-8 overflow-y-auto h-[calc(95vh-100px)]"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
            >
              {submissionStatus === 'success' ? (
                <motion.div
                  className="flex flex-col items-center justify-center h-full text-center space-y-6"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                >
                  <motion.div
                    className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 15 }}
                  >
                    <motion.svg
                      className="w-10 h-10 text-green-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ delay: 0.4, duration: 0.6, ease: "easeInOut" }}
                    >
                      <motion.path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </motion.svg>
                  </motion.div>
                  
                  <div className="space-y-3">
                    <motion.h3
                      className="text-3xl font-bold text-gray-900"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5, duration: 0.6 }}
                    >
                      Thanks for showing interest!
                    </motion.h3>
                    <motion.p
                      className="text-lg text-gray-600 max-w-md"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6, duration: 0.6 }}
                    >
                      Our team will get in touch with you within 24 hours.
                    </motion.p>
                  </div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 0.6 }}
                  >
                    <Button
                      onClick={handleClose}
                      className="px-8 py-3 text-lg bg-black text-white hover:bg-gray-800 transition-colors duration-200"
                    >
                      Close
                    </Button>
                  </motion.div>
                </motion.div>
              ) : submissionStatus === 'error' ? (
                <motion.div
                  className="flex flex-col items-center justify-center h-full text-center space-y-6"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                >
                  <motion.div
                    className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 15 }}
                  >
                    <motion.svg
                      className="w-10 h-10 text-red-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </motion.svg>
                  </motion.div>
                  
                  <div className="space-y-3">
                    <motion.h3
                      className="text-3xl font-bold text-gray-900"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5, duration: 0.6 }}
                    >
                      Submission Failed
                    </motion.h3>
                    <motion.p
                      className="text-lg text-red-500 max-w-md font-medium"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6, duration: 0.6 }}
                    >
                      {validationErrors.general || 'Something went wrong. Please try again or contact us directly.'}
                    </motion.p>
                  </div>

                  <motion.div
                    className="flex gap-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 0.6 }}
                  >
                    <Button
                      onClick={() => {
                        setSubmissionStatus('idle')
                        setValidationErrors({})
                      }}
                      variant="outline"
                      className="px-6 py-3 text-lg border-black text-black hover:bg-black hover:text-white transition-colors duration-200"
                    >
                      Try Again
                    </Button>
                    <Button
                      onClick={handleClose}
                      className="px-6 py-3 text-lg bg-black text-white hover:bg-gray-800 transition-colors duration-200"
                    >
                      Close
                    </Button>
                  </motion.div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8 max-w-3xl mx-auto">
                  {/* Question 1: What best describes you? */}
                <div className="space-y-3">
                  <label className="block text-sm font-semibold text-gray-900">
                    What best describes you?
                    <span className="block text-xs font-normal text-gray-500 mt-1">
                      (Select all that apply)
                    </span>
                  </label>
                  <div className="space-y-2">
                    {descriptionOptions.map((option, index) => (
                      <motion.label
                        key={option}
                        className="flex items-center space-x-3 p-3 rounded-lg border border-gray-200 hover:border-gray-300 cursor-pointer transition-colors"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
                      >
                        <input
                          type="checkbox"
                          checked={formData.descriptions.includes(option)}
                          onChange={() => handleDescriptionToggle(option)}
                          className="w-4 h-4 text-black border-gray-300 rounded focus:ring-black focus:ring-2"
                        />
                        <span className="text-sm text-gray-700">{option}</span>
                      </motion.label>
                    ))}
                  </div>
                  {validationErrors.descriptions && (
                    <motion.p
                      className="text-sm text-red-500 mt-2"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {validationErrors.descriptions}
                    </motion.p>
                  )}
                </div>

                {/* Questions 2-5: Two-column layout for better space utilization */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Question 2: Full Name */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9, duration: 0.6 }}
                  >
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Full Name *
                      <span className="block text-xs font-normal text-gray-500">
                        Your name or primary contact person
                      </span>
                    </label>
                    <input
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => handleInputChange("fullName", e.target.value)}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-black focus:border-transparent transition-all ${
                        validationErrors.fullName ? 'border-red-500' : 'border-gray-200'
                      }`}
                      placeholder="Enter your full name"
                    />
                    {validationErrors.fullName && (
                      <motion.p
                        className="text-sm text-red-500 mt-1"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        {validationErrors.fullName}
                      </motion.p>
                    )}
                  </motion.div>

                  {/* Question 4: Role / Designation */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.1, duration: 0.6 }}
                  >
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Role / Designation
                      <span className="block text-xs font-normal text-gray-500">
                        e.g., Founder, Community Manager, Research Head, Product Lead
                      </span>
                    </label>
                    <input
                      type="text"
                      value={formData.roleDesignation}
                      onChange={(e) => handleInputChange("roleDesignation", e.target.value)}
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent transition-all"
                      placeholder="Enter your role"
                      required
                    />
                  </motion.div>
                </div>

                {/* Question 3: Organization Name - Full width */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.0, duration: 0.6 }}
                >
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Organization / Community Name *
                    <span className="block text-xs font-normal text-gray-500">
                      Startup, institution, platform, or community you&apos;re representing
                    </span>
                  </label>
                  <input
                    type="text"
                    value={formData.organizationName}
                    onChange={(e) => handleInputChange("organizationName", e.target.value)}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-black focus:border-transparent transition-all ${
                      validationErrors.organizationName ? 'border-red-500' : 'border-gray-200'
                    }`}
                    placeholder="Enter organization name"
                  />
                  {validationErrors.organizationName && (
                    <motion.p
                      className="text-sm text-red-500 mt-1"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {validationErrors.organizationName}
                    </motion.p>
                  )}
                </motion.div>

                {/* Questions 5-6: Two-column layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Question 5: Contact Number */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2, duration: 0.6 }}
                  >
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Contact Number
                    </label>
                    <input
                      type="tel"
                      value={formData.contactNumber}
                      onChange={(e) => handleInputChange("contactNumber", e.target.value)}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-black focus:border-transparent transition-all ${
                        validationErrors.contactNumber ? 'border-red-500' : 'border-gray-200'
                      }`}
                      placeholder="Enter your phone number"
                    />
                    {validationErrors.contactNumber && (
                      <motion.p
                        className="text-sm text-red-500 mt-1"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        {validationErrors.contactNumber}
                      </motion.p>
                    )}
                  </motion.div>

                  {/* Question 6: Email Address */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.3, duration: 0.6 }}
                  >
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={formData.emailAddress}
                      onChange={(e) => handleInputChange("emailAddress", e.target.value)}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-black focus:border-transparent transition-all ${
                        validationErrors.emailAddress ? 'border-red-500' : 'border-gray-200'
                      }`}
                      placeholder="Enter your email address"
                    />
                    {validationErrors.emailAddress && (
                      <motion.p
                        className="text-sm text-red-500 mt-1"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        {validationErrors.emailAddress}
                      </motion.p>
                    )}
                  </motion.div>
                </div>

                {/* Question 7: Project Description */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.4, duration: 0.6 }}
                >
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Describe what you&apos;re building or exploring
                    <span className="block text-xs font-normal text-gray-500">
                      Tell us more about your use case, idea, or what you&apos;re looking to do on Algonots.
                    </span>
                  </label>
                  <textarea
                    value={formData.projectDescription}
                    onChange={(e) => handleInputChange("projectDescription", e.target.value)}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent transition-all resize-none"
                    placeholder="Tell us about your project or exploration..."
                    required
                  />
                </motion.div>

                {/* Question 8: Website or LinkedIn */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.5, duration: 0.6 }}
                >
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Website or LinkedIn
                    <span className="block text-xs font-normal text-gray-500">
                      Link to your org&apos;s site or personal profile
                    </span>
                  </label>
                  <input
                    type="url"
                    value={formData.websiteLinkedIn}
                    onChange={(e) => handleInputChange("websiteLinkedIn", e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent transition-all"
                    placeholder="https://your-website.com or LinkedIn profile"
                    required
                  />
                </motion.div>

                {/* General Error Message */}
                {validationErrors.general && (
                  <motion.div
                    className="bg-red-50 border border-red-200 rounded-lg p-4"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="text-sm text-red-500 font-medium">
                      {validationErrors.general}
                    </p>
                  </motion.div>
                )}

                {/* Submit Button */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.6, duration: 0.6 }}
                >
                  <Button
                    type="submit"
                    disabled={submissionStatus === 'submitting'}
                    className="w-full text-lg bg-black text-white hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 ease-in-out px-6 py-4 font-semibold mt-4"
                  >
                    {submissionStatus === 'submitting' ? 'SUBMITTING...' : 'JOIN THE GRID'}
                  </Button>
                </motion.div>
              </form>
              )}
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
