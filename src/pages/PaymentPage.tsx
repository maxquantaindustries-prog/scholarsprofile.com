import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useLocation, useNavigate } from 'react-router-dom'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '../config/firebase'
import { loadRazorpayScript, RAZORPAY_KEY_ID, type RazorpayPaymentOptions } from '../config/razorpay'
import BaseLayout from '../layouts/BaseLayout'
import UserDetailsForm, { type UserDetails } from '../components/UserDetailsForm'
import type { PlanData } from './HomePage'

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
}

// Props type for payment stage variant
type PaymentStage = 'advance' | 'final'

interface PaymentPageProps {
  stage?: PaymentStage
}

export default function PaymentPage({ stage = 'advance' }: PaymentPageProps) {
  const location = useLocation()
  const navigate = useNavigate()
  const selectedPlan = (location.state?.selectedPlan as PlanData) || null

  const [showUserDetailsForm, setShowUserDetailsForm] = useState(true)
  const [userDetails, setUserDetails] = useState<UserDetails | null>(null)
  const [isProcessingPayment, setIsProcessingPayment] = useState(false)

  // Load Razorpay script on component mount
  useEffect(() => {
    loadRazorpayScript().then((loaded) => {
      if (loaded) {
        console.log('Razorpay script loaded successfully')
      } else {
        console.error('Failed to load Razorpay script')
      }
    })
  }, [])

  // Create dynamic project data based on selected plan and user details
  const getProjectData = () => {
    // Base price - check if discounted price exists
    let basePlanPrice = 0
    if (selectedPlan) {
      console.log('Selected Plan:', selectedPlan)
      console.log('Plan Name:', selectedPlan.name)
      console.log('Plan Price:', selectedPlan.price)
      console.log('Discounted Price:', selectedPlan.discountedPrice)
      
      if (selectedPlan.discountedPrice && selectedPlan.discountedPrice !== undefined) {
        // Use discounted price (e.g., ₹0 for Academic Portfolio Plus)
        basePlanPrice = parseInt(selectedPlan.discountedPrice.replace('₹', '').replace(',', ''))
        console.log('Using discounted price:', basePlanPrice)
      } else {
        // Use regular price
        basePlanPrice = parseInt(selectedPlan.price.replace('₹', '').replace(',', ''))
        console.log('Using regular price:', basePlanPrice)
      }
    } else {
      basePlanPrice = 0
      console.log('No plan selected, using 0')
    }

    // Annual Maintenance (fixed for all plans)
    const annualMaintenance = 5000
    
    // Calculate subtotal (base + maintenance)
    const subtotal = basePlanPrice + annualMaintenance
    
    // Tax - 18% GST on subtotal
    const taxRate = 0.18
    const taxAmount = Math.round(subtotal * taxRate)
    
    // Final total
    const totalAmount = subtotal + taxAmount
    
    console.log('Calculation:', {
      basePlanPrice,
      annualMaintenance,
      subtotal,
      taxAmount,
      totalAmount
    })
    
    return {
      projectName: 'Academic Portfolio Website',
      clientName: userDetails?.name || 'Your Name',
      selectedPlan: selectedPlan?.name || 'Academic Portfolio Plus',
      planData: selectedPlan || null,
      basePlanPrice: basePlanPrice,
      annualMaintenance: annualMaintenance,
      subtotal: subtotal,
      taxRate: taxRate,
      taxAmount: taxAmount,
      totalAmount: totalAmount,
      advancePaid: 0,
      advancePercentage: 20,
      finalPercentage: 80,
    }
  }

  const projectData = getProjectData()

  const handleUserDetailsSubmit = (details: UserDetails) => {
    // Store user details in state - don't save to database yet
    setUserDetails(details)
    setShowUserDetailsForm(false)
  }

  // This function will be called after successful payment
  const saveDetailsToDatabase = async () => {
    if (!userDetails) return

    try {
      await addDoc(collection(db, 'userDetails'), {
        ...userDetails,
        planName: projectData.selectedPlan,
        planPrice: projectData.basePlanPrice,
        totalAmount: projectData.totalAmount,
        createdAt: serverTimestamp(),
      })
      console.log('User details saved to database after payment')
      return true
    } catch (err) {
      console.error('Error saving user details:', err)
      return false
    }
  }

  // Razorpay payment handler
  const handleRazorpayPayment = async (amountInRupees: number) => {
    if (!userDetails) {
      alert('Please fill in your details first')
      return
    }

    if (!window.Razorpay) {
      alert('Razorpay script not loaded. Please refresh the page.')
      return
    }

    setIsProcessingPayment(true)

    try {
      const amountInPaise = Math.round(amountInRupees * 100) // Convert to paise

      const options: RazorpayPaymentOptions = {
        key: RAZORPAY_KEY_ID,
        amount: amountInPaise,
        currency: 'INR',
        name: 'Scholars Profile',
        description: `${projectData.selectedPlan} - ${stage === 'advance' ? 'Advance Payment (20%)' : 'Final Payment (80%)'}`,
        prefill: {
          name: userDetails.name,
          email: userDetails.email,
          contact: userDetails.contactNumber,
        },
        handler: async (response) => {
          console.log('Payment successful:', response)
          
          // Save details to Firebase after successful payment
          const saved = await saveDetailsToDatabase()
          
          if (saved) {
            // Prepare payment data for success page
            const paymentData = {
              paymentId: response.razorpay_payment_id,
              amount: amountDue,
              planName: projectData.selectedPlan,
              userName: userDetails?.name || 'User',
              userEmail: userDetails?.email || 'email@example.com',
              orderDate: new Date().toISOString(),
            }

            // Redirect to success page with payment data
            navigate('/payment/success', { state: { paymentData } })
          } else {
            alert('Payment successful but failed to save details. Please contact support.')
            setIsProcessingPayment(false)
          }
        },
        modal: {
          ondismiss: () => {
            console.log('Payment modal closed')
            setIsProcessingPayment(false)
          },
        },
      }

      const razorpay = new window.Razorpay(options)
      razorpay.open()
    } catch (error) {
      console.error('Payment error:', error)
      setIsProcessingPayment(false)
      alert('An error occurred while processing payment. Please try again.')
    }
  }

  const advanceAmount = Math.round((projectData.totalAmount * projectData.advancePercentage) / 100)
  const finalAmount = Math.round((projectData.totalAmount * projectData.finalPercentage) / 100)
  const amountDue = stage === 'advance' ? advanceAmount : finalAmount
  const remainingBalance = stage === 'advance' ? finalAmount : 0

  // Payment progress steps
  const paymentSteps = [
    { label: 'Consultation', completed: true },
    { label: 'Advance Payment', completed: stage === 'final', active: stage === 'advance' },
    { label: 'Review', completed: false, active: false },
    { label: 'Final Payment', completed: false, active: stage === 'final' },
    { label: 'Completed', completed: false, active: false },
  ]

  return (
    <BaseLayout>
      {/* User Details Form Modal */}
      {showUserDetailsForm && (
        <UserDetailsForm
          onSuccess={handleUserDetailsSubmit}
          onClose={() => setShowUserDetailsForm(false)}
          planName={projectData.selectedPlan}
        />
      )}

      <div className="py-16">
        <div className="max-w-4xl mx-auto">
          {/* Plan + User Details Display Section */}
          {userDetails && !showUserDetailsForm && (
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="mb-8 space-y-4"
            >
              {/* Plan Details */}
              {projectData.planData && (
                <div className="bg-linear-to-r from-blue-50 to-cyan-50 border-2 border-blue-200 rounded-lg p-6 shadow-sm">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-[#1e3a5f] mb-4 flex items-center gap-2">
                        <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM15 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2h-2zM5 13a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5z" />
                        </svg>
                        Selected Plan
                      </h3>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <p className="text-xs font-semibold text-slate-600 mb-1">Plan Name</p>
                          <p className="text-sm font-medium text-[#1e3a5f]">{projectData.planData.name}</p>
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-slate-600 mb-1">Price</p>
                          <p className="text-sm font-medium text-[#1e3a5f]">{projectData.planData.price}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* User Details */}
              <div className="bg-linear-to-r from-amber-50 to-orange-50 border-2 border-amber-200 rounded-lg p-6 shadow-sm">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-[#1e3a5f] mb-4 flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Your Details
                    </h3>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div>
                        <p className="text-xs font-semibold text-slate-600 mb-1">Full Name</p>
                        <p className="text-sm font-medium text-[#1e3a5f]">{userDetails.name}</p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-600 mb-1">Email Address</p>
                        <p className="text-sm font-medium text-[#1e3a5f]">{userDetails.email}</p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-600 mb-1">Contact Number</p>
                        <p className="text-sm font-medium text-[#1e3a5f]">{userDetails.contactNumber}</p>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowUserDetailsForm(true)}
                    className="text-sm text-[#0f4c5c] hover:underline font-semibold"
                  >
                    Edit
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* Page Header */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="mb-12 text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-[#1e3a5f] serif mb-4">
              Project Payment Details
            </h1>
            <div className="flex justify-center mb-6">
              <div className="h-1 w-16 bg-amber-600"></div>
            </div>
            <p className="text-base text-slate-700 max-w-2xl mx-auto">
              This payment is part of an agreed academic website engagement.
            </p>
          </motion.div>

          {/* Project Summary Card */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
            className="mb-8 bg-white border border-[#e5e7eb] rounded-lg p-8 shadow-sm"
          >
            <h2 className="text-xl font-semibold text-[#1e3a5f] serif mb-6 pb-4 border-b border-slate-200">
              Project Summary
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-slate-600 mb-2">
                  Project Name
                </p>
                <p className="text-base font-medium text-[#1e3a5f]">{projectData.projectName}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-slate-600 mb-2">
                  Client Name
                </p>
                <p className="text-base font-medium text-[#1e3a5f]">{projectData.clientName}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-slate-600 mb-2">
                  Selected Plan
                </p>
                <p className="text-base font-medium text-[#1e3a5f]">{projectData.selectedPlan}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-slate-600 mb-2">
                  Total Project Value
                </p>
                <p className="text-2xl font-bold text-[#1e3a5f]">₹{projectData.totalAmount.toLocaleString('en-IN')}</p>
              </div>
            </div>
          </motion.div>

          {/* Payment Progress Indicator */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
            className="mb-8 bg-white border border-[#e5e7eb] rounded-lg p-8 shadow-sm"
          >
            <h2 className="text-xl font-semibold text-[#1e3a5f] serif mb-6">Payment Progress</h2>
            
            {/* Progress Steps */}
            <div className="relative">
              <div className="flex justify-between items-center">
                {paymentSteps.map((step, index) => (
                  <div key={index} className="flex flex-col items-center flex-1 relative">
                    {/* Connecting Line */}
                    {index < paymentSteps.length - 1 && (
                      <div
                        className={`absolute top-4 left-1/2 h-0.5 w-full ${
                          step.completed ? 'bg-[#1e3a5f]' : 'bg-slate-200'
                        }`}
                      ></div>
                    )}
                    
                    {/* Step Circle */}
                    <div
                      className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center mb-3 ${
                        step.completed
                          ? 'bg-[#1e3a5f] text-white'
                          : step.active
                          ? 'bg-amber-600 text-white'
                          : 'bg-slate-200 text-slate-500'
                      }`}
                    >
                      {step.completed ? (
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      ) : (
                        <span className="text-xs font-bold">{index + 1}</span>
                      )}
                    </div>
                    
                    {/* Step Label */}
                    <p
                      className={`text-xs text-center font-medium ${
                        step.completed || step.active ? 'text-[#1e3a5f]' : 'text-slate-500'
                      }`}
                    >
                      {step.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Payment Breakdown */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.3 }}
            className="mb-8 bg-white border border-[#e5e7eb] rounded-lg p-8 shadow-sm"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-[#1e3a5f] serif">Payment Breakdown</h2>
              {/* Special Offer Badge for Discounted Plans */}
              {projectData.planData?.discountedPrice && projectData.planData.discount && (
                <div className="flex items-center gap-2 bg-linear-to-r from-green-500 to-emerald-600 text-white px-4 py-2 rounded-full shadow-md">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="text-sm font-semibold">Special Offer Applied!</span>
                </div>
              )}
            </div>
            
            <div className="space-y-4">
              {/* Discount Banner - Shows original price strikethrough */}
              {projectData.planData?.discountedPrice && projectData.planData.originalPrice && (
                <div className="bg-linear-to-r from-emerald-50 to-green-50 border-2 border-green-200 rounded-lg p-4 mb-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-green-800 uppercase tracking-wide mb-1">
                        {projectData.planData.discount || '100% Discount Applied'}
                      </p>
                      <p className="text-sm text-slate-600">
                        Original Plan Price: <span className="line-through text-slate-400">{projectData.planData.originalPrice}</span>
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-green-600">₹0</p>
                      <p className="text-xs text-green-700">You Save {projectData.planData.originalPrice}!</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Base Plan Price */}
              <div className="flex justify-between items-center py-3 border-b border-slate-100">
                <span className="text-sm text-slate-700">
                  Plan Price{projectData.planData?.discountedPrice ? ' (After Discount)' : ''}
                </span>
                <span className="text-base font-semibold text-[#1e3a5f]">
                  ₹{projectData.basePlanPrice.toLocaleString('en-IN')}
                </span>
              </div>

              {/* Annual Maintenance */}
              <div className="flex justify-between items-center py-3 border-b border-slate-100">
                <span className="text-sm text-slate-700">Annual Maintenance</span>
                <span className="text-base font-semibold text-[#1e3a5f]">
                  ₹{projectData.annualMaintenance.toLocaleString('en-IN')}
                </span>
              </div>

              {/* Subtotal */}
              <div className="flex justify-between items-center py-3 border-b border-slate-100">
                <span className="text-sm text-slate-700">Subtotal</span>
                <span className="text-base font-semibold text-[#1e3a5f]">
                  ₹{projectData.subtotal.toLocaleString('en-IN')}
                </span>
              </div>

              {/* GST Tax */}
              <div className="flex justify-between items-center py-3 border-b border-slate-100">
                <span className="text-sm text-slate-700">GST (18%)</span>
                <span className="text-base font-semibold text-[#1e3a5f]">
                  ₹{projectData.taxAmount.toLocaleString('en-IN')}
                </span>
              </div>

              {/* Total Project Amount */}
              <div className="flex justify-between items-center py-3 border-b-2 border-slate-300 bg-slate-50 px-3 rounded-md">
                <span className="text-base font-semibold text-slate-900">Total Project Value</span>
                <span className="text-lg font-bold text-[#1e3a5f]">
                  ₹{projectData.totalAmount.toLocaleString('en-IN')}
                </span>
              </div>

              {/* Payment Split Info */}
              <div className="mt-6 bg-blue-50 border border-blue-200 rounded-md p-4">
                <p className="text-xs font-semibold text-blue-900 mb-2">Payment Schedule</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-700">Advance Payment (20%)</span>
                    <span className="font-semibold text-slate-900">₹{advanceAmount.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-700">Final Payment (80%)</span>
                    <span className="font-semibold text-slate-900">₹{finalAmount.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>

              {/* Amount Due Now */}
              <div className="flex justify-between items-center py-4 bg-amber-50 px-4 rounded-md border-l-4 border-amber-600">
                <span className="text-sm font-semibold text-[#1e3a5f]">Amount Due Now (20% Advance)</span>
                <span className="text-xl font-bold text-amber-600">
                  ₹{amountDue.toLocaleString('en-IN')}
                </span>
              </div>

              {/* Remaining Balance */}
              {remainingBalance > 0 && (
                <div className="flex justify-between items-center py-3">
                  <span className="text-sm text-slate-600">Remaining Balance (80% - Pay Later)</span>
                  <span className="text-base font-medium text-slate-600">
                    ₹{remainingBalance.toLocaleString('en-IN')}
                  </span>
                </div>
              )}
            </div>
          </motion.div>

          {/* Payment Stage UI - Dynamic based on stage prop */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.4 }}
            className="mb-8 bg-white border-2 border-[#1e3a5f] rounded-lg p-8 shadow-md"
          >
            {stage === 'advance' ? (
              // Variant A - Advance Payment
              <>
                <h2 className="text-2xl font-bold text-[#1e3a5f] serif mb-4">
                  Advance Payment (20%)
                </h2>
                <p className="text-sm text-slate-700 mb-6 leading-relaxed">
                  The advance payment is required to begin work on your academic portfolio. This ensures resource allocation and confirms our mutual commitment to the project.
                </p>
                <div className="bg-slate-50 p-4 rounded-md mb-6">
                  <p className="text-sm text-slate-700">
                    <span className="font-semibold text-[#1e3a5f]">Payment Amount:</span>{' '}
                    ₹{advanceAmount.toLocaleString('en-IN')}
                  </p>
                </div>
                <button 
                  onClick={() => handleRazorpayPayment(amountDue)}
                  disabled={!userDetails || isProcessingPayment}
                  className="w-full bg-[#1e3a5f] text-white font-semibold py-4 px-6 rounded-sm hover:bg-[#162b45] transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isProcessingPayment ? 'Processing...' : `Proceed to Pay ₹${amountDue.toLocaleString('en-IN')}`}
                </button>
              </>
            ) : (
              // Variant B - Final Payment
              <>
                <h2 className="text-2xl font-bold text-[#1e3a5f] serif mb-4">
                  Final Payment (80%)
                </h2>
                <p className="text-sm text-slate-700 mb-4 leading-relaxed">
                  Your project has been completed and is ready for final approval. Please review your website and proceed with the final payment to complete the engagement.
                </p>
                <div className="bg-green-50 border border-green-200 p-4 rounded-md mb-4">
                  <p className="text-sm text-green-800">
                    <span className="font-semibold">✓ Advance Paid:</span>{' '}
                    ₹{advanceAmount.toLocaleString('en-IN')}
                  </p>
                </div>
                <div className="bg-slate-50 p-4 rounded-md mb-6">
                  <p className="text-sm text-slate-700">
                    <span className="font-semibold text-[#1e3a5f]">Final Payment Amount:</span>{' '}
                    ₹{finalAmount.toLocaleString('en-IN')}
                  </p>
                </div>
                <button 
                  onClick={() => handleRazorpayPayment(finalAmount)}
                  disabled={!userDetails || isProcessingPayment}
                  className="w-full bg-[#1e3a5f] text-white font-semibold py-4 px-6 rounded-sm hover:bg-[#162b45] transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isProcessingPayment ? 'Processing...' : `Complete Final Payment ₹${finalAmount.toLocaleString('en-IN')}`}
                </button>
              </>
            )}
          </motion.div>

          {/* Important Notes */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.5 }}
            className="bg-slate-50 border-l-4 border-amber-600 p-6 rounded-sm"
          >
            <h3 className="text-sm font-semibold text-[#1e3a5f] mb-3 uppercase tracking-wider">
              Important Notes
            </h3>
            <ul className="space-y-2 text-xs text-slate-700">
              <li className="flex items-start gap-2">
                <span className="mt-0.5 h-1.5 w-1.5 rounded-full bg-amber-600 shrink-0"></span>
                <span>Annual maintenance charges of ₹5,000/year may apply as discussed during consultation.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 h-1.5 w-1.5 rounded-full bg-amber-600 shrink-0"></span>
                <span>Domain registration charges are billed separately and not included in this payment.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 h-1.5 w-1.5 rounded-full bg-amber-600 shrink-0"></span>
                <span>Applicable taxes are excluded and will be calculated at checkout.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 h-1.5 w-1.5 rounded-full bg-amber-600 shrink-0"></span>
                <span>All payments are subject to the terms agreed upon during consultation.</span>
              </li>
            </ul>
          </motion.div>

          {/* Footer Note */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.6 }}
            className="mt-8 text-center"
          >
            <p className="text-xs text-slate-500">
              For any questions regarding payment, please contact{' '}
              <a
                href="mailto:contact@scholarsprofile.in"
                className="text-[#1e3a5f] font-semibold hover:text-amber-600 underline underline-offset-2"
              >
                contact@scholarsprofile.in
              </a>
            </p>
          </motion.div>
        </div>
      </div>
    </BaseLayout>
  )
}
