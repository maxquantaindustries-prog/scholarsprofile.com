import { useEffect, useMemo } from 'react'
import { motion } from 'framer-motion'
import { useLocation, useNavigate } from 'react-router-dom'
import BaseLayout from '../layouts/BaseLayout'

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
}

interface PaymentData {
  paymentId: string
  amount: number
  planName: string
  userName: string
  userEmail: string
  orderDate: string
}

interface ProjectPhase {
  id: number
  name: string
  description: string
  status: 'completed' | 'in-progress' | 'pending'
  dueDate: string
}

export default function ProjectStatusPage() {
  const location = useLocation()
  const navigate = useNavigate()
  
  // Calculate dates once in useMemo to avoid impure function calls during render
  const now = useMemo(() => new Date(), [])
  const dates = useMemo(() => {
    const baseTime = now.getTime()
    return {
      today: new Date(baseTime).toISOString().split('T')[0],
      week7: new Date(baseTime + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      day21: new Date(baseTime + 21 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      day28: new Date(baseTime + 28 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      day35: new Date(baseTime + 35 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      estimatedCompletion: new Date(baseTime + 35 * 24 * 60 * 60 * 1000),
    }
  }, [now])

  // Get payment data directly from location state
  const paymentData = location.state?.paymentData as PaymentData | undefined

  // Create project phases once
  const projectPhases: ProjectPhase[] = [
    {
      id: 1,
      name: 'Project Initiation',
      description: 'Payment received and project kickoff meeting scheduled',
      status: 'completed',
      dueDate: dates.today,
    },
    {
      id: 2,
      name: 'Information Gathering',
      description: 'Collecting your academic content and preferences',
      status: 'in-progress',
      dueDate: dates.week7,
    },
    {
      id: 3,
      name: 'Design & Development',
      description: 'Creating your personalized academic portfolio website',
      status: 'pending',
      dueDate: dates.day21,
    },
    {
      id: 4,
      name: 'Review & Revisions',
      description: 'Your feedback and final adjustments',
      status: 'pending',
      dueDate: dates.day28,
    },
    {
      id: 5,
      name: 'Deployment',
      description: 'Website goes live and final handover',
      status: 'pending',
      dueDate: dates.day35,
    },
  ]

  useEffect(() => {
    if (!paymentData) {
      // Redirect to home if no payment data
      navigate('/')
      return
    }
  }, [location, navigate, paymentData])

  const getStatusColor = (
    status: 'completed' | 'in-progress' | 'pending'
  ): string => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 border-green-300 text-green-900'
      case 'in-progress':
        return 'bg-blue-100 border-blue-300 text-blue-900'
      case 'pending':
        return 'bg-slate-100 border-slate-300 text-slate-900'
    }
  }

  const getStatusBadge = (
    status: 'completed' | 'in-progress' | 'pending'
  ): { icon: string; text: string; color: string } => {
    switch (status) {
      case 'completed':
        return { icon: '✓', text: 'Completed', color: 'text-green-600' }
      case 'in-progress':
        return { icon: '◉', text: 'In Progress', color: 'text-blue-600' }
      case 'pending':
        return { icon: '○', text: 'Pending', color: 'text-slate-600' }
    }
  }

  const completedPhases = projectPhases.filter((p) => p.status === 'completed').length
  const progressPercentage = (completedPhases / projectPhases.length) * 100

  if (!paymentData) {
    return null
  }

  return (
    <BaseLayout>
      <div className="min-h-screen bg-linear-to-b from-slate-50 to-white py-12 px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-[#1e3a5f] serif mb-4">
              Project Status
            </h1>
            <p className="text-lg text-slate-700">
              Track your academic portfolio website development
            </p>
          </motion.div>

          {/* Overall Progress */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-12 bg-white border border-[#e5e7eb] rounded-lg p-8 shadow-sm"
          >
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-lg font-semibold text-[#1e3a5f]">Overall Progress</h2>
                <span className="text-sm font-semibold text-slate-600">
                  {completedPhases} of {projectPhases.length} phases completed
                </span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-3">
                <motion.div
                  className="bg-linear-to-r from-[#1e3a5f] to-[#0f4c5c] h-3 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercentage}%` }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                />
              </div>
              <p className="text-sm text-slate-600 mt-3">
                Estimated completion: <span className="font-semibold text-[#1e3a5f]">
                  {dates.estimatedCompletion.toLocaleDateString('en-IN', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </span>
              </p>
            </div>
          </motion.div>

          {/* Project Phases */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-12"
          >
            <h2 className="text-2xl font-bold text-[#1e3a5f] serif mb-6">Project Timeline</h2>

            <div className="space-y-4">
              {projectPhases.map((phase, index) => {
                const badge = getStatusBadge(phase.status)
                return (
                  <motion.div
                    key={phase.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * index }}
                    className={`border-2 rounded-lg p-6 ${getStatusColor(phase.status)}`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-start gap-4">
                        <div className={`text-2xl font-bold ${badge.color} mt-1`}>
                          {badge.icon}
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold mb-1">
                            Phase {phase.id}: {phase.name}
                          </h3>
                          <p className="text-sm opacity-90">{phase.description}</p>
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${badge.color}`}>
                        {badge.text}
                      </span>
                    </div>
                    <div className="text-xs font-medium opacity-75">
                      Due: {new Date(phase.dueDate).toLocaleDateString('en-IN', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>

          {/* Payment Summary */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mb-12 bg-white border border-[#e5e7eb] rounded-lg p-8 shadow-sm"
          >
            <h2 className="text-xl font-semibold text-[#1e3a5f] serif mb-6 pb-4 border-b border-slate-200">
              Payment Summary
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <p className="text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">
                  Payment ID
                </p>
                <p className="text-sm font-mono text-[#1e3a5f] mb-4 break-all">
                  {paymentData.paymentId}
                </p>

                <p className="text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">
                  Amount Paid (Advance)
                </p>
                <p className="text-2xl font-bold text-[#1e3a5f] mb-4">
                  ₹{paymentData.amount.toLocaleString('en-IN')}
                </p>

                <p className="text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">
                  Plan Type
                </p>
                <p className="text-sm font-semibold text-[#1e3a5f]">{paymentData.planName}</p>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">
                  Name
                </p>
                <p className="text-sm font-semibold text-[#1e3a5f] mb-4">
                  {paymentData.userName}
                </p>

                <p className="text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">
                  Email
                </p>
                <p className="text-sm text-[#1e3a5f] mb-4">{paymentData.userEmail}</p>

                <p className="text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">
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

            {/* Payment Status */}
            <div className="mt-6 pt-6 border-t border-slate-200">
              <div className="flex items-center gap-3 bg-green-50 border border-green-200 p-4 rounded-md">
              <svg className="w-5 h-5 text-green-600 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <div>
                  <p className="font-semibold text-green-900">Advance Payment Received</p>
                  <p className="text-sm text-green-800">
                    Remaining 80% payment due upon project completion.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Section */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-blue-50 border border-blue-200 p-8 rounded-lg mb-8"
          >
            <h3 className="text-lg font-semibold text-blue-900 mb-4">Need Help?</h3>
            <p className="text-blue-800 mb-4">
              If you have any questions about your project or payment, please don't hesitate to reach out.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="mailto:contact@scholarsprofile.com"
                className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-sm hover:bg-blue-700 transition-colors text-center"
              >
                Email Us
              </a>
              <a
                href="https://wa.me/918882453059?text=I%20have%20a%20question%20about%20my%20project"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-green-600 text-white font-semibold rounded-sm hover:bg-green-700 transition-colors text-center"
              >
                WhatsApp Us
              </a>
            </div>
          </motion.div>

          {/* Action Button */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <button
              onClick={() => navigate('/')}
              className="w-full bg-[#1e3a5f] text-white font-semibold py-4 px-6 rounded-sm hover:bg-[#162b45] transition-colors shadow-sm"
            >
              Back to Home
            </button>
          </motion.div>
        </div>
      </div>
    </BaseLayout>
  )
}
