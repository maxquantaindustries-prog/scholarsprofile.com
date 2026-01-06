import { useEffect, useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { useLocation, useNavigate } from 'react-router-dom'
import BaseLayout from '../layouts/BaseLayout'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '../config/firebase'

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
}

interface ClientData {
  email: string
  phone?: string
  contactNumber?: string
  name?: string
  planName?: string
  planPrice?: number
  totalAmount?: number
  phase?: number
  status?: string
  createdAt?: unknown
  projectId?: string
  id?: string
}

interface ProjectPhase {
  id: number
  name: string
  description: string
  status: 'completed' | 'in-progress' | 'pending'
  dueDate: string
}

export default function ClientDashboard() {
  const location = useLocation()
  const navigate = useNavigate()
  const [clientData, setClientData] = useState<ClientData | null>(
    location.state?.clientData || null
  )
  const [loading, setLoading] = useState(true)
  const [estimatedCompletionDate] = useState(() => 
    new Date(Date.now() + 35 * 24 * 60 * 60 * 1000)
  )

  useEffect(() => {
    const loadClientData = async () => {
      // Check if user is logged in
      const storedData = localStorage.getItem('clientLogin')
      if (!storedData && !clientData) {
        navigate('/client-login')
        return
      }

      if (storedData && !clientData) {
        const parsedData = JSON.parse(storedData)
        
        // If we have projectId, fetch full data from Firestore
        if (parsedData.projectId) {
          try {
            const projectRef = doc(db, 'userDetails', parsedData.projectId)
            const projectSnap = await getDoc(projectRef)
            
            if (projectSnap.exists()) {
              setClientData({ id: projectSnap.id, ...projectSnap.data() } as ClientData)
            } else {
              setClientData(parsedData)
            }
          } catch (err) {
            console.error('Error fetching project data:', err)
            setClientData(parsedData)
          }
        } else {
          setClientData(parsedData)
        }
      }
      setLoading(false)
    }

    loadClientData()
  }, [clientData, navigate])

  const dates = useMemo(() => {
    const now = new Date()
    const baseTime = now.getTime()
    return {
      today: new Date(baseTime).toISOString().split('T')[0],
      week7: new Date(baseTime + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      day21: new Date(baseTime + 21 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      day28: new Date(baseTime + 28 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      day35: new Date(baseTime + 35 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    }
  }, [])

  // Create project phases with dynamic status based on real data
  const projectPhases: ProjectPhase[] = useMemo(() => {
    const currentPhase = clientData?.phase || 1
    return [
      {
        id: 1,
        name: 'Project Initiation',
        description: 'Payment received and project kickoff meeting scheduled',
        status: currentPhase > 1 ? 'completed' : currentPhase === 1 ? 'in-progress' : 'pending',
        dueDate: dates.today,
      },
      {
        id: 2,
        name: 'Information Gathering',
        description: 'Collecting your academic content and preferences',
        status: currentPhase > 2 ? 'completed' : currentPhase === 2 ? 'in-progress' : 'pending',
        dueDate: dates.week7,
      },
      {
        id: 3,
        name: 'Profile Development',
        description: 'Building your custom academic portfolio',
        status: currentPhase > 3 ? 'completed' : currentPhase === 3 ? 'in-progress' : 'pending',
        dueDate: dates.day21,
      },
      {
        id: 4,
        name: 'Review & Refinement',
        description: 'Your feedback and revisions',
        status: currentPhase > 4 ? 'completed' : currentPhase === 4 ? 'in-progress' : 'pending',
        dueDate: dates.day28,
      },
      {
        id: 5,
        name: 'Deployment',
        description: 'Final review and going live',
        status: currentPhase > 5 ? 'completed' : currentPhase === 5 ? 'in-progress' : 'pending',
        dueDate: dates.day35,
      },
    ]
  }, [clientData?.phase, dates])

  const handleLogout = () => {
    localStorage.removeItem('clientLogin')
    navigate('/')
  }

  const handleDownloadReceipt = () => {
    if (!clientData) return

    // Create a printable receipt
    const receiptWindow = window.open('', '_blank')
    if (!receiptWindow) return

    const createdDate = clientData.createdAt && typeof clientData.createdAt === 'object' && 'seconds' in clientData.createdAt
      ? new Date((clientData.createdAt as { seconds: number }).seconds * 1000).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })
      : new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })

    const receiptHTML = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Payment Receipt - Scholars Profile</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body { 
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            padding: 40px;
            background: #f8f9fa;
          }
          .receipt {
            max-width: 800px;
            margin: 0 auto;
            background: white;
            padding: 40px;
            border: 2px solid #1e3a5f;
            border-radius: 8px;
          }
          .header {
            text-align: center;
            border-bottom: 3px solid #1e3a5f;
            padding-bottom: 20px;
            margin-bottom: 30px;
          }
          .company-name {
            font-size: 32px;
            font-weight: bold;
            color: #1e3a5f;
            margin-bottom: 5px;
          }
          .receipt-title {
            font-size: 24px;
            color: #0f4c5c;
            margin-top: 10px;
          }
          .receipt-id {
            font-size: 14px;
            color: #666;
            margin-top: 5px;
          }
          .section {
            margin: 25px 0;
          }
          .section-title {
            font-size: 16px;
            font-weight: bold;
            color: #1e3a5f;
            margin-bottom: 10px;
            padding-bottom: 5px;
            border-bottom: 2px solid #e5e7eb;
          }
          .info-row {
            display: flex;
            justify-content: space-between;
            padding: 8px 0;
            border-bottom: 1px solid #f0f0f0;
          }
          .info-label {
            font-weight: 600;
            color: #444;
          }
          .info-value {
            color: #666;
          }
          .amount-section {
            background: #f8f9fa;
            padding: 20px;
            border-radius: 8px;
            margin: 20px 0;
          }
          .total-row {
            display: flex;
            justify-content: space-between;
            font-size: 20px;
            font-weight: bold;
            color: #1e3a5f;
            padding-top: 15px;
            margin-top: 15px;
            border-top: 2px solid #1e3a5f;
          }
          .footer {
            margin-top: 40px;
            padding-top: 20px;
            border-top: 2px solid #e5e7eb;
            text-align: center;
            color: #666;
            font-size: 14px;
          }
          .footer strong {
            color: #1e3a5f;
          }
          .print-btn {
            display: block;
            margin: 20px auto;
            padding: 12px 30px;
            background: #1e3a5f;
            color: white;
            border: none;
            border-radius: 5px;
            font-size: 16px;
            cursor: pointer;
          }
          .print-btn:hover {
            background: #0f4c5c;
          }
          @media print {
            body { background: white; padding: 0; }
            .receipt { border: none; }
            .print-btn { display: none; }
          }
        </style>
      </head>
      <body>
        <div class="receipt">
          <div class="header">
            <div class="company-name">SCHOLARS PROFILE</div>
            <div style="font-size: 14px; color: #666;">Academic Portfolio Services</div>
            <div class="receipt-title">PAYMENT RECEIPT</div>
            <div class="receipt-id">Receipt ID: ${clientData.id || 'SP' + Date.now()}</div>
          </div>

          <div class="section">
            <div class="section-title">Customer Information</div>
            <div class="info-row">
              <span class="info-label">Name:</span>
              <span class="info-value">${clientData.name || 'N/A'}</span>
            </div>
            <div class="info-row">
              <span class="info-label">Email:</span>
              <span class="info-value">${clientData.email}</span>
            </div>
            <div class="info-row">
              <span class="info-label">Contact Number:</span>
              <span class="info-value">${clientData.contactNumber || clientData.phone || 'N/A'}</span>
            </div>
          </div>

          <div class="section">
            <div class="section-title">Service Details</div>
            <div class="info-row">
              <span class="info-label">Plan Name:</span>
              <span class="info-value">${clientData.planName || 'N/A'}</span>
            </div>
            <div class="info-row">
              <span class="info-label">Payment Date:</span>
              <span class="info-value">${createdDate}</span>
            </div>
            <div class="info-row">
              <span class="info-label">Payment Status:</span>
              <span class="info-value" style="color: #22c55e; font-weight: bold;">✓ PAID</span>
            </div>
          </div>

          <div class="amount-section">
            <div class="section-title">Payment Breakdown</div>
            <div class="info-row">
              <span class="info-label">Base Plan Price:</span>
              <span class="info-value">₹${(clientData.planPrice || 0).toLocaleString('en-IN')}</span>
            </div>
            <div class="info-row">
              <span class="info-label">Annual Maintenance:</span>
              <span class="info-value">₹5,000</span>
            </div>
            <div class="info-row">
              <span class="info-label">Subtotal:</span>
              <span class="info-value">₹${((clientData.planPrice || 0) + 5000).toLocaleString('en-IN')}</span>
            </div>
            <div class="info-row">
              <span class="info-label">GST (18%):</span>
              <span class="info-value">₹${(((clientData.planPrice || 0) + 5000) * 0.18).toLocaleString('en-IN')}</span>
            </div>
            <div class="total-row">
              <span>Total Amount Paid:</span>
              <span>₹${(clientData.totalAmount || 0).toLocaleString('en-IN')}</span>
            </div>
          </div>

          <div class="section">
            <div class="section-title">Payment Method</div>
            <div class="info-row">
              <span class="info-label">Mode:</span>
              <span class="info-value">Online Payment (Razorpay)</span>
            </div>
            <div class="info-row">
              <span class="info-label">Transaction Status:</span>
              <span class="info-value" style="color: #22c55e; font-weight: bold;">SUCCESS</span>
            </div>
          </div>

          <div class="footer">
            <p><strong>Thank you for choosing Scholars Profile!</strong></p>
            <p style="margin-top: 10px;">For any queries, contact us at:</p>
            <p>Email: support@scholarsprofile.com | Phone: +91 99999 99999</p>
            <p style="margin-top: 15px; font-size: 12px; color: #999;">
              This is a computer-generated receipt and does not require a signature.
            </p>
          </div>

          <button class="print-btn" onclick="window.print()">Print / Save as PDF</button>
        </div>
      </body>
      </html>
    `

    receiptWindow.document.write(receiptHTML)
    receiptWindow.document.close()
  }

  if (loading) {
    return (
      <BaseLayout>
        <div className="min-h-screen bg-linear-to-b from-blue-50 to-white flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-slate-600">Loading your dashboard...</p>
          </div>
        </div>
      </BaseLayout>
    )
  }

  if (!clientData) {
    return null
  }

  const completedPhases = projectPhases.filter((p) => p.status === 'completed').length
  const progressPercentage = (completedPhases / projectPhases.length) * 100

  const getStatusColor = (status: 'completed' | 'in-progress' | 'pending'): string => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 border-green-300 text-green-900'
      case 'in-progress':
        return 'bg-blue-100 border-blue-300 text-blue-900'
      case 'pending':
        return 'bg-slate-100 border-slate-300 text-slate-900'
    }
  }

  const getStatusBadge = (status: 'completed' | 'in-progress' | 'pending') => {
    switch (status) {
      case 'completed':
        return { icon: '✓', text: 'Completed', color: 'text-green-600' }
      case 'in-progress':
        return { icon: '◉', text: 'In Progress', color: 'text-blue-600' }
      case 'pending':
        return { icon: '○', text: 'Pending', color: 'text-slate-600' }
    }
  }

  return (
    <BaseLayout>
      <div className="min-h-screen bg-linear-to-b from-slate-50 to-white py-12 px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Header with Logout */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6 }}
            className="flex items-center justify-between mb-12"
          >
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-[#1e3a5f] serif mb-2">
                Welcome, {clientData.name || clientData.email}
              </h1>
              <p className="text-lg text-slate-600">
                {clientData.email}
                {clientData.planName && (
                  <span className="ml-3 text-sm font-semibold text-blue-600">
                    | {clientData.planName}
                  </span>
                )}
                {clientData.totalAmount && (
                  <span className="ml-3 text-sm text-slate-500">
                    | ₹{clientData.totalAmount.toLocaleString('en-IN')}
                  </span>
                )}
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="px-6 py-3 bg-red-600 text-white font-semibold rounded-sm hover:bg-red-700 transition-colors"
            >
              Logout
            </button>
          </motion.div>

          {/* Payment Receipt Section */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-8 bg-linear-to-r from-green-50 to-blue-50 border-2 border-green-200 rounded-lg p-6 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="bg-green-100 p-3 rounded-full">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#1e3a5f]">Payment Receipt</h3>
                  <p className="text-sm text-slate-600">Download your payment receipt with all transaction details</p>
                </div>
              </div>
              <button
                onClick={handleDownloadReceipt}
                className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white font-semibold rounded-sm hover:bg-green-700 transition-colors shadow-md"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Download Receipt
              </button>
            </div>
          </motion.div>

          {/* Overall Progress */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mb-12 bg-white border border-[#e5e7eb] rounded-lg p-8 shadow-sm"
          >
            <h2 className="text-2xl font-bold text-[#1e3a5f] serif mb-6">Overall Progress</h2>
            <div className="mb-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-semibold text-slate-700">
                  {completedPhases} of {projectPhases.length} phases completed
                </span>
                <span className="text-sm font-semibold text-[#1e3a5f]">
                  {Math.round(progressPercentage)}%5
                </span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-3">
                <div
                  className="bg-linear-to-r from-green-500 to-blue-600 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <p>
                Estimated completion:{' '}
                <span className="font-semibold text-[#1e3a5f]">
                  {estimatedCompletionDate.toLocaleDateString('en-IN', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </span>
              </p>
            </div>
          </motion.div>

          {/* Project Timeline */}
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

          {/* Support Section */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6, delay: 0.35 }}
            className="bg-blue-50 border border-blue-200 rounded-lg p-8"
          >
            <h3 className="text-xl font-bold text-[#1e3a5f] mb-4">Need Help?</h3>
            <p className="text-slate-700 mb-6">
              Our team is here to assist you throughout the project. Feel free to reach out if
              you have any questions or concerns.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="mailto:support@scholarsprofile.com"
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-white border border-[#1e3a5f] text-[#1e3a5f] font-semibold rounded-sm hover:bg-slate-50 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Email Support
              </a>
              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-green-600 text-white font-semibold rounded-sm hover:bg-green-700 transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WhatsApp Chat
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </BaseLayout>
  )
}
