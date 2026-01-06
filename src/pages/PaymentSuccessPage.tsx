import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useLocation, useNavigate } from 'react-router-dom'
import BaseLayout from '../layouts/BaseLayout'

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
}

const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1 },
}

interface PaymentData {
  paymentId: string
  amount: number
  planName: string
  userName: string
  userEmail: string
  orderDate: string
}

export default function PaymentSuccessPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const [countdown, setCountdown] = useState(5)

  // Get payment data directly from location state
  const paymentData = location.state?.paymentData as PaymentData | undefined

  useEffect(() => {
    if (!paymentData) {
      // Redirect to home if no payment data
      const timer = setTimeout(() => navigate('/'), 2000)
      return () => clearTimeout(timer)
    }
  }, [location, navigate, paymentData])

  // Countdown timer for auto-redirect
  useEffect(() => {
    if (!paymentData) return

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          navigate('/project-status', { state: { paymentData } })
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [paymentData, navigate])

  return (
    <BaseLayout>
      <div className="min-h-screen bg-linear-to-b from-green-50 to-white py-12 px-4 md:px-8">
        <div className="max-w-2xl mx-auto">
          {/* Success Animation */}
          <motion.div
            variants={scaleIn}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="mb-8 flex justify-center"
          >
            <div className="relative w-24 h-24">
              {/* Outer circle animation */}
              <motion.div
                className="absolute inset-0 rounded-full bg-green-100"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              {/* Checkmark */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.svg
                  className="w-12 h-12 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  <motion.path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </motion.svg>
              </div>
            </div>
          </motion.div>

          {/* Success Message */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-green-600 serif mb-4">
              Payment Successful!
            </h1>
            <p className="text-lg text-slate-700 mb-2">
              Thank you for your payment. Your project has been initiated.
            </p>
            <p className="text-sm text-slate-500">
              Redirecting to project status page in {countdown} seconds...
            </p>
          </motion.div>

          {/* Payment Details Card */}
          {paymentData && (
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white border border-green-200 rounded-lg p-8 shadow-sm mb-8"
            >
              <h2 className="text-xl font-semibold text-[#1e3a5f] serif mb-6 pb-4 border-b border-green-100">
                Payment Confirmation
              </h2>

              <div className="grid md:grid-cols-2 gap-8">
                {/* Left Column */}
                <div className="space-y-6">
                  <div>
                    <p className="text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">
                      Payment ID
                    </p>
                    <p className="text-sm font-mono text-[#1e3a5f] break-all">
                      {paymentData.paymentId}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">
                      Plan Selected
                    </p>
                    <p className="text-sm font-semibold text-[#1e3a5f]">
                      {paymentData.planName}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">
                      Amount Paid
                    </p>
                    <p className="text-lg font-bold text-green-600">
                      ₹{paymentData.amount.toLocaleString('en-IN')}
                    </p>
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                  <div>
                    <p className="text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">
                      Your Name
                    </p>
                    <p className="text-sm font-semibold text-[#1e3a5f]">
                      {paymentData.userName}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">
                      Email
                    </p>
                    <p className="text-sm text-[#1e3a5f]">
                      {paymentData.userEmail}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">
                      Payment Date
                    </p>
                    <p className="text-sm text-[#1e3a5f]">
                      {new Date(paymentData.orderDate).toLocaleDateString('en-IN', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </p>
                  </div>
                </div>
              </div>

              {/* Success Badge */}
              <div className="mt-8 pt-6 border-t border-green-100 flex items-center gap-3 bg-green-50 p-4 rounded-md">
                <svg
                  className="w-5 h-5 text-green-600 shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-sm font-medium text-green-800">
                  Your payment has been verified and recorded successfully.
                </span>
              </div>
            </motion.div>
          )}

          {/* Action Buttons */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button
              onClick={() => {
                if (paymentData) {
                  navigate('/project-status', { state: { paymentData } })
                }
              }}
              className="flex-1 bg-green-600 text-white font-semibold py-4 px-6 rounded-sm hover:bg-green-700 transition-colors shadow-sm"
            >
              View Project Status
            </button>
            <button
              onClick={() => navigate('/')}
              className="flex-1 bg-slate-200 text-slate-800 font-semibold py-4 px-6 rounded-sm hover:bg-slate-300 transition-colors shadow-sm"
            >
              Back to Home
            </button>
          </motion.div>

          {/* Info Note */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-8 bg-blue-50 border border-blue-200 p-6 rounded-lg"
          >
            <h3 className="text-sm font-semibold text-blue-900 mb-2">What's Next?</h3>
            <ul className="text-sm text-blue-800 space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold">1.</span>
                <span>We will contact you shortly to discuss project details and timeline.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold">2.</span>
                <span>Your project status will be updated regularly on your dashboard.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold">3.</span>
                <span>Keep your payment confirmation email for future reference.</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </BaseLayout>
  )
}
