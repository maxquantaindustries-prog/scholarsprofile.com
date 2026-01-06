import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import BaseLayout from '../layouts/BaseLayout'
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth'

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
}

export default function AdminLoginPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = async () => {
    setError('')

    if (!email.trim() || !password.trim()) {
      setError('Please enter email and password')
      return
    }

    setIsLoading(true)

    try {
      const auth = getAuth()
      const userCredential = await signInWithEmailAndPassword(auth, email, password)
      
      // Store admin session
      const adminData = {
        email: userCredential.user.email,
        uid: userCredential.user.uid,
        loginTime: new Date().toISOString(),
      }

      localStorage.setItem('adminLogin', JSON.stringify(adminData))
      
      // Navigate to admin dashboard
      navigate('/admin-dashboard')
    } catch (error) {
      console.error('Login error:', error)
      const err = error as { code?: string }
      if (
        err.code === 'auth/invalid-credential' ||
        err.code === 'auth/user-not-found' ||
        err.code === 'auth/wrong-password'
      ) {
        setError('Invalid email or password')
      } else if (err.code === 'auth/too-many-requests') {
        setError('Too many failed attempts. Please try again later.')
      } else {
        setError('Login failed. Please check your credentials.')
      }
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <BaseLayout>
      <div className="min-h-screen bg-linear-to-b from-amber-50 to-white py-12 px-4 md:px-8 flex items-center justify-center">
        <div className="max-w-md w-full">
          {/* Header */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="inline-block mb-4">
              <div className="bg-amber-100 p-3 rounded-lg">
                <svg
                  className="w-8 h-8 text-amber-700"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
              </div>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-[#1e3a5f] serif mb-3">
              Admin Portal
            </h1>
            <p className="text-slate-600">Manage projects, phases, and payments</p>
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
              {/* Error Message */}
              {error && (
                <div className="bg-red-50 border border-red-200 p-3 rounded-md">
                  <p className="text-sm text-red-800">{error}</p>
                </div>
              )}

              {/* Email Input */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    setError('')
                  }}
                  placeholder="Enter admin email"
                  className="w-full px-4 py-3 border border-slate-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-amber-600 transition-all"
                />
              </div>

              {/* Password Input */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                    setError('')
                  }}
                  placeholder="Enter password"
                  className="w-full px-4 py-3 border border-slate-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-amber-600 transition-all"
                />
              </div>

              {/* Login Button */}
              <button
                onClick={handleLogin}
                disabled={isLoading}
                className="w-full bg-amber-600 text-white font-semibold py-3 px-4 rounded-sm hover:bg-amber-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Authenticating...' : 'Login'}
              </button>
            </div>

            {/* Firebase Authentication Note */}
            <div className="mt-6 bg-amber-50 border border-amber-200 p-4 rounded-md">
              <p className="text-xs font-semibold text-amber-900 mb-2">
                🔐 Firebase Authentication Enabled
              </p>
              <p className="text-xs text-amber-800">
                Use the email and password you configured in Firebase Console
              </p>
            </div>
          </motion.div>

          {/* Client Link */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center mt-6"
          >
            <p className="text-slate-600 text-sm">
              Are you a client?{' '}
              <button
                onClick={() => navigate('/client-login')}
                className="text-[#1e3a5f] font-semibold hover:underline"
              >
                Client Login
              </button>
            </p>
          </motion.div>
        </div>
      </div>
    </BaseLayout>
  )
}
