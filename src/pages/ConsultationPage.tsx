import { useState } from 'react'
import { motion } from 'framer-motion'
import BaseLayout from '../layouts/BaseLayout'

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
}

export default function ConsultationPage() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <BaseLayout>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="py-20 max-w-2xl mx-auto text-center"
        >
          <div className="w-24 h-24 bg-[#1e3a5f] text-white flex items-center justify-center rounded-full mx-auto mb-8 shadow-lg">
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-4xl font-bold serif text-[#1e3a5f] mb-4">Request Received</h2>
          <div className="flex justify-center mb-6">
            <div className="h-1 w-16 bg-amber-600"></div>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed mb-10 max-w-xl mx-auto">
            Thank you for your interest in ScholarsProfile. We respect your time and academic standing. A representative will reach out to you within two business days to arrange a brief preliminary consultation.
          </p>
          <a
            href="/"
            className="inline-block border-2 border-[#1e3a5f] text-[#1e3a5f] font-semibold py-3 px-8 rounded-sm hover:bg-slate-50 transition-colors"
          >
            Return to Home
          </a>
        </motion.div>
      </BaseLayout>
    )
  }

  return (
    <BaseLayout>
      <div className="py-16">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
          {/* Left Column - Info */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <div className="mb-8">
              <h1 className="text-4xl md:text-5xl font-bold text-[#1e3a5f] serif mb-4">
                Request a Consultation
              </h1>
              <div className="h-1 w-16 bg-amber-600 mb-6"></div>
              <p className="text-lg text-slate-700 leading-relaxed">
                Begin the journey toward a dignified academic identity. We treat every inquiry with the utmost privacy and professional respect.
              </p>
            </div>

            <div className="space-y-10">
              {/* Direct Correspondence */}
              <div>
                <h4 className="text-xl font-bold serif text-[#1e3a5f] mb-3">Direct Correspondence</h4>
                <p className="text-slate-700 mb-3">For formal inquiries and partnership proposals:</p>
                <a
                  href="mailto:contact@scholarsprofile.in"
                  className="text-[#1e3a5f] font-semibold hover:text-amber-600 underline decoration-amber-600/30 underline-offset-4 transition-colors"
                >
                  contact@scholarsprofile.in
                </a>
              </div>

              {/* Instant Connection */}
              <div>
                <h4 className="text-xl font-bold serif text-[#1e3a5f] mb-3">Instant Connection</h4>
                <p className="text-slate-700 mb-4">You may reach out via WhatsApp for immediate brief queries:</p>
                <a
                  href="https://wa.me/919999999999"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 bg-[#25D366] text-white px-6 py-3 hover:bg-[#128C7E] transition-colors font-semibold rounded-sm shadow-sm"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.438 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Chat on WhatsApp
                </a>
              </div>

              {/* Privacy Notice */}
              <div className="p-6 bg-slate-50 border-l-4 border-amber-600 rounded-sm">
                <p className="text-sm text-slate-700 leading-relaxed italic">
                  "We prioritize the privacy of your data. Your information will never be shared with third-party vendors or marketing agencies."
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Form */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
            className="bg-white p-8 md:p-12 border border-[#e5e7eb] shadow-lg relative overflow-hidden rounded-lg"
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-amber-600/5 -mr-20 -mt-20 rounded-full"></div>

            <form className="space-y-6 relative z-10" onSubmit={handleSubmit}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-[#1e3a5f]">
                    Full Name
                  </label>
                  <input
                    required
                    type="text"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-amber-600 focus:outline-none text-sm rounded-sm transition-colors"
                    placeholder="e.g. Dr. Arthur Miller"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-[#1e3a5f]">
                    Email Address
                  </label>
                  <input
                    required
                    type="email"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-amber-600 focus:outline-none text-sm rounded-sm transition-colors"
                    placeholder="institutional@email.edu"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-[#1e3a5f]">
                    Current Designation
                  </label>
                  <input
                    required
                    type="text"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-amber-600 focus:outline-none text-sm rounded-sm transition-colors"
                    placeholder="e.g. Senior Professor"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-[#1e3a5f]">
                    Institution / Organization
                  </label>
                  <input
                    required
                    type="text"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-amber-600 focus:outline-none text-sm rounded-sm transition-colors"
                    placeholder="e.g. University of Scholars"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-[#1e3a5f]">
                  Areas of Interest (Optional)
                </label>
                <textarea
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-amber-600 focus:outline-none text-sm h-32 rounded-sm transition-colors resize-none"
                  placeholder="Tell us briefly about your primary academic goals..."
                ></textarea>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full bg-[#1e3a5f] text-white py-4 font-bold text-sm uppercase tracking-[0.15em] hover:bg-[#162b45] transition-colors rounded-sm shadow-md"
                >
                  Request Private Consultation
                </button>
                <p className="text-xs text-center text-slate-600 mt-4">
                  By submitting, you <span className="text-[#1e3a5f] font-semibold">agree</span> to our professional engagement standards.
                </p>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </BaseLayout>
  )
}
