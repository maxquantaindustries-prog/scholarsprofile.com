import { motion } from 'framer-motion'
import BaseLayout from '../layouts/BaseLayout'

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
}

// Props type for payment stage variant
type PaymentStage = 'advance' | 'final'

interface PaymentPageProps {
  stage?: PaymentStage
}

// Sample project data (will be dynamic in real implementation)
const projectData = {
  projectName: 'Academic Portfolio Website',
  clientName: 'Dr. Rajesh Kumar',
  selectedPlan: 'Academic Portfolio Plus',
  totalAmount: 7999,
  advancePaid: 0, // Set to amount when paid
  advancePercentage: 20,
  finalPercentage: 80,
}

export default function PaymentPage({ stage = 'advance' }: PaymentPageProps) {
  const advanceAmount = (projectData.totalAmount * projectData.advancePercentage) / 100
  const finalAmount = (projectData.totalAmount * projectData.finalPercentage) / 100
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
      <div className="py-16">
        <div className="max-w-4xl mx-auto">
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
            <h2 className="text-xl font-semibold text-[#1e3a5f] serif mb-6">Payment Breakdown</h2>
            
            <div className="space-y-4">
              {/* Total Project Amount */}
              <div className="flex justify-between items-center py-3 border-b border-slate-100">
                <span className="text-sm text-slate-700">Total Project Amount</span>
                <span className="text-base font-semibold text-[#1e3a5f]">
                  ₹{projectData.totalAmount.toLocaleString('en-IN')}
                </span>
              </div>

              {/* Advance Paid */}
              <div className="flex justify-between items-center py-3 border-b border-slate-100">
                <span className="text-sm text-slate-700">Advance Paid (20%)</span>
                <span className={`text-base font-semibold ${projectData.advancePaid > 0 ? 'text-green-600' : 'text-slate-400'}`}>
                  {projectData.advancePaid > 0 ? `₹${projectData.advancePaid.toLocaleString('en-IN')}` : '₹0'}
                </span>
              </div>

              {/* Amount Due Now */}
              <div className="flex justify-between items-center py-4 bg-amber-50 px-4 rounded-md border-l-4 border-amber-600">
                <span className="text-sm font-semibold text-[#1e3a5f]">Amount Due Now</span>
                <span className="text-xl font-bold text-amber-600">
                  ₹{amountDue.toLocaleString('en-IN')}
                </span>
              </div>

              {/* Remaining Balance */}
              {remainingBalance > 0 && (
                <div className="flex justify-between items-center py-3">
                  <span className="text-sm text-slate-600">Remaining Balance (Upcoming)</span>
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
                <button className="w-full bg-[#1e3a5f] text-white font-semibold py-4 px-6 rounded-sm hover:bg-[#162b45] transition-colors shadow-sm">
                  Proceed to Pay Advance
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
                <button className="w-full bg-[#1e3a5f] text-white font-semibold py-4 px-6 rounded-sm hover:bg-[#162b45] transition-colors shadow-sm">
                  Complete Final Payment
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
