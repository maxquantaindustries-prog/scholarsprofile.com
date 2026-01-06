import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import BaseLayout from '../layouts/BaseLayout'
import { collection, getDocs } from 'firebase/firestore'
import { db } from '../config/firebase'

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
}

export default function ClientLoginPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [errors, setErrors] = useState<{ email?: string; phone?: string }>({})
  const [isLoading, setIsLoading] = useState(false)

  const validateForm = () => {
    const newErrors: { email?: string; phone?: string } = {}

    // Email validation
    if (!email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email'
    }

    // Phone validation
    if (!phone.trim()) {
      newErrors.phone = 'Phone number is required'
    } else if (!/^\d{10,}$/.test(phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Please enter a valid phone number (10+ digits)'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleLogin = async () => {
    if (!validateForm()) return

    setIsLoading(true)

    try {
      // Fetch all user details from Firestore
      const userDetailsRef = collection(db, 'userDetails')
      const snapshot = await getDocs(userDetailsRef)
      
      // Find matching user with exact email and phone
      let matchedUser: { id: string; email: string; contactNumber: string; name: string; [key: string]: unknown } | null = null
      snapshot.forEach((doc) => {
        const data = doc.data()
        if (
          data.email?.toLowerCase() === email.toLowerCase().trim() &&
          data.contactNumber === phone.trim()
        ) {
          matchedUser = { id: doc.id, ...data } as { id: string; email: string; contactNumber: string; name: string; [key: string]: unknown }
        }
      })

      if (!matchedUser) {
        setErrors({
          email: 'No account found with these credentials',
          phone: 'Please check your email and phone number',
        })
        setIsLoading(false)
        return
      }

      // Type guard to ensure matchedUser is defined
      const user = matchedUser as { id: string; email: string; contactNumber: string; name: string }

      // Store client session
      const clientData = {
        email: user.email,
        phone: user.contactNumber,
        name: user.name,
        projectId: user.id,
        loginTime: new Date().toISOString(),
      }

      localStorage.setItem('clientLogin', JSON.stringify(clientData))
      
      // Navigate to dashboard with full project data
      navigate('/client-dashboard', { state: { clientData: matchedUser } })
    } catch (err) {
      console.error('Login error:', err)
      setErrors({ email: 'Login failed. Please try again.' })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <BaseLayout>
      <div className="min-h-screen bg-linear-to-b from-blue-50 to-white py-12 px-4 md:px-8 flex items-center justify-center">
        <div className="max-w-md w-full">
          {/* Header */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-3xl md:text-4xl font-bold text-[#1e3a5f] serif mb-3">
              Client Portal
            </h1>
            <p className="text-slate-600">Access your project status and payment details</p>
          </motion.div>

          {/* Login Card */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-white border border-[#e5e7eb] rounded-lg p-8 shadow-sm"
          >
            <div className="space-y-6">
              {/* Email Input */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (errors.email) setErrors({ ...errors, email: undefined })
                  }}
                  placeholder="your@email.com"
                  className={`w-full px-4 py-3 border rounded-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a5f] transition-all ${
                    errors.email
                      ? 'border-red-500 focus:ring-red-500'
                      : 'border-slate-200'
                  }`}
                />
                {errors.email && (
                  <p className="text-xs text-red-600 mt-1">{errors.email}</p>
                )}
              </div>

              {/* Phone Input */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value)
                    if (errors.phone) setErrors({ ...errors, phone: undefined })
                  }}
                  placeholder="+91 XXXXXXXXXX"
                  className={`w-full px-4 py-3 border rounded-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a5f] transition-all ${
                    errors.phone
                      ? 'border-red-500 focus:ring-red-500'
                      : 'border-slate-200'
                  }`}
                />
                {errors.phone && (
                  <p className="text-xs text-red-600 mt-1">{errors.phone}</p>
                )}
              </div>

              {/* Login Button */}
              <button
                onClick={handleLogin}
                disabled={isLoading}
                className="w-full bg-[#1e3a5f] text-white font-semibold py-3 px-4 rounded-sm hover:bg-[#162b45] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Logging in...' : 'Access Dashboard'}
              </button>
            </div>

            {/* Info Box */}
            <div className="mt-6 bg-blue-50 border border-blue-200 p-4 rounded-md">
              <p className="text-xs text-blue-800">
                <span className="font-semibold">Note:</span> Enter the email and phone number associated with your project to access your dashboard.
              </p>
            </div>
          </motion.div>

          {/* Admin Link */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center mt-6"
          >
            <p className="text-slate-600 text-sm">
              Are you an admin?{' '}
              <button
                onClick={() => navigate('/admin-login')}
                className="text-[#1e3a5f] font-semibold hover:underline"
              >
                Admin Login
              </button>
            </p>
          </motion.div>
        </div>
      </div>
    </BaseLayout>
  )
}
