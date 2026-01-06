import { useState } from 'react'
import { motion } from 'framer-motion'

type UserDetailsFormProps = {
  onSuccess: (data: UserDetails) => void
  onClose: () => void
  planName?: string
}

export type UserDetails = {
  name: string
  email: string
  contactNumber: string
  planName?: string
}

export default function UserDetailsForm({ onSuccess, onClose, planName }: UserDetailsFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    contactNumber: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
    setError('')
  }

  const validateForm = () => {
    if (!formData.name.trim()) {
      setError('Name is required')
      return false
    }
    if (!formData.email.trim()) {
      setError('Email is required')
      return false
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email')
      return false
    }
    if (!formData.contactNumber.trim()) {
      setError('Contact number is required')
      return false
    }
    if (formData.contactNumber.length < 10) {
      setError('Please enter a valid contact number (at least 10 digits)')
      return false
    }
    return true
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setLoading(true)
    try {
      // Just validate and return data - don't save to database yet
      // Database save will happen after payment is successful
      const userDetailsData: UserDetails = {
        ...formData,
        planName: planName || '',
      }

      onSuccess(userDetailsData)
    } catch (err) {
      console.error('Error processing user details:', err)
      setError('Failed to process your details. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.2 }}
        className="bg-white rounded-lg shadow-2xl p-8 max-w-md mx-4 w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-2xl font-bold serif text-[#1e3a5f] mb-2">Complete Your Details</h2>
        <p className="text-sm text-slate-600 mb-6">
          Please provide your information. Your details will be confirmed after successful payment.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name Field */}
          <div>
            <label className="block text-sm font-semibold text-[#1e3a5f] mb-2">Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Enter your full name"
              className="w-full px-4 py-2 border border-[#e5e7eb] rounded-md focus:outline-none focus:ring-2 focus:ring-[#0f4c5c] transition-all"
            />
          </div>

          {/* Email Field */}
          <div>
            <label className="block text-sm font-semibold text-[#1e3a5f] mb-2">Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="Enter your email"
              className="w-full px-4 py-2 border border-[#e5e7eb] rounded-md focus:outline-none focus:ring-2 focus:ring-[#0f4c5c] transition-all"
            />
          </div>

          {/* Contact Number Field */}
          <div>
            <label className="block text-sm font-semibold text-[#1e3a5f] mb-2">Contact Number</label>
            <input
              type="tel"
              name="contactNumber"
              value={formData.contactNumber}
              onChange={handleInputChange}
              placeholder="Enter your 10-digit number"
              className="w-full px-4 py-2 border border-[#e5e7eb] rounded-md focus:outline-none focus:ring-2 focus:ring-[#0f4c5c] transition-all"
            />
          </div>

          {/* Error Message */}
          {error && <div className="p-3 bg-red-50 border border-red-200 rounded-md text-sm text-red-700">{error}</div>}

          {/* Buttons */}
          <div className="flex gap-3 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-[#0f4c5c] text-[#0f4c5c] font-semibold rounded-md hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-4 py-2 bg-[#0f4c5c] text-white font-semibold rounded-md hover:bg-[#0c3c49] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Saving...' : 'Proceed to Payment'}
            </button>
          </div>
        </form>

        <p className="text-xs text-slate-500 mt-4 text-center">
          Your information is secure and will only be used for order processing and communication.
        </p>
      </motion.div>
    </div>
  )
}
