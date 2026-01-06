import { motion } from 'framer-motion'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ChromaGrid, { type ChromaItem } from '../components/ChromaGrid'
import TiltedCard from '../components/TiltedCard'
import BaseLayout from '../layouts/BaseLayout'

// Plan type definition
export type PlanData = {
  name: string
  price: string
  originalPrice?: string
  discountedPrice?: string
  discount?: string
  subtitle: string
  description: string
  features: string[]
  engagementModel: string[]
  highlighted?: boolean
}

const primaryButtonStyles =
  'rounded-md bg-[#0f4c5c] px-4 py-2 text-sm font-semibold text-white! shadow-sm transition hover:bg-[#0c3c49]'
const secondaryButtonStyles =
  'rounded-md border border-[#0f4c5c] px-5 py-3 text-sm font-semibold text-[#0f4c5c] transition-colors duration-200 hover:bg-[#edf2f1] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a3b18a]'

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
}

const spotlightItems: ChromaItem[] = [
  {
    image: '/generated-image.png',
    title: 'Prof. Kavita Iyer',
    subtitle: 'Research Chair, Literature',
    handle: 'Publications & supervision',
    gradient: 'linear-gradient(150deg,#1e3a5f,#243d63)',
    borderColor: '#1e3a5f',
  },
  {
    image: '/generated-image.png',
    title: 'Dr. Arjun Mehta',
    subtitle: 'Professor, Public Policy',
    handle: 'Policy briefs & outreach',
    gradient: 'linear-gradient(165deg,#1e3a5f,#2b486d)',
    borderColor: '#1e3a5f',
  },
  {
    image: '/generated-image.png',
    title: 'Dr. Meera Kapoor',
    subtitle: 'Dean, Academic Affairs',
    handle: 'Leadership & service',
    gradient: 'linear-gradient(190deg,#24334a,#1e3a5f)',
    borderColor: '#24334a',
  },
]

function Hero() {
  const navigate = useNavigate()

  return (
    <motion.section
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="mb-16 rounded-2xl border border-[#e5e7eb] bg-white p-8 shadow-sm md:p-12"
    >
      <div className="grid gap-10 md:grid-cols-[1.2fr_1fr] md:items-center">
        <div className="space-y-6">
          <p className="text-sm font-semibold uppercase tracking-[0.08em] text-amber-600">
            Your Academic identity, 
          </p>
          <h1 className="text-4xl font-bold leading-tight text-[#1e3a5f] md:text-5xl serif">
            Professional academic portfolio{' '}
            <span className="relative inline-block">
              <span className="relative z-10 text-amber-600">websites</span>
              <span className="absolute bottom-0 left-0 h-3 w-full bg-amber-100/60 -rotate-1"></span>
            </span>{' '}
            for scholars and educators.
          </h1>
          <p className="text-lg text-slate-700 md:text-xl leading-relaxed">
            We work with professors, researchers, and academic leaders to build calm, credible online profiles that reflect scholarship with clarity and respect.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <button 
              onClick={() => navigate('/consultation')} 
              className={primaryButtonStyles}
            >
              Request a Consultation
            </button>
            <button 
              onClick={() => navigate('/sample-profile')} 
              className={secondaryButtonStyles}
            >
              View Sample Profiles
            </button>
          </div>
        </div>
        <div className="rounded-xl border border-[#e5e7eb] bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.08em] text-[#1e3a5f]">Profile cover preview</p>
          <p className="mt-2 text-sm text-slate-700">
            A calm, tactile hover state used on select scholar cover images. Motion stays subtle and respectful.
          </p>
          <div className="mt-6 flex justify-center">
            <TiltedCard
              imageSrc="/generated-image.png"
              altText="Sample scholar profile cover"
              captionText="Sample scholar profile"
              containerHeight="320px"
              containerWidth="320px"
              imageHeight="420px"
              imageWidth="320px"
              rotateAmplitude={10}
              scaleOnHover={1.08}
              showMobileWarning={false}
              showTooltip={true}
              displayOverlayContent={false}
              onClick={() => navigate('/sample-profile')}
            />
          </div>
        </div>
      </div>
    </motion.section>
  )
}



function WhySection() {
  const reasons = [
    {
      title: 'Scholarly Visibility',
      description: 'Ensure your research, publications, and contributions are discoverable by peers, journalists, and potential collaborators without the noise of commercial platforms.',
    },
    {
      title: 'Controlled Credibility',
      description: 'Take full ownership of your narrative. Present your achievements in a dignified, scholarly manner that aligns with institutional standards of excellence.',
    },
    {
      title: 'Long-term Identity',
      description: 'Your career spans institutions. A personal academic website ensures your professional identity remains consistent and permanent throughout your life\'s work.',
    },
  ]

  return (
    <motion.section
      id="why"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="mb-16 py-16 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Centered Header */}
        <div className="mb-12 text-center">
          <h2 className="text-4xl md:text-5xl font-semibold text-[#1e3a5f] mb-4 serif">
            Why an Academic Portfolio?
          </h2>
          <div className="flex justify-center mb-6">
            <div className="h-1 w-16 bg-amber-600"></div>
          </div>
          <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            In the modern scholarly landscape, your personal website is more than just a resume—it is your permanent institutional address in the global intellectual community.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid gap-8 md:grid-cols-3">
          {reasons.map((reason) => (
            <motion.div
              key={reason.title}
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              className="p-8 border-l-4 border-amber-600 bg-slate-50 rounded-sm shadow-sm hover:shadow-md transition-shadow"
            >
              <h3 className="text-lg font-semibold text-[#1e3a5f] serif mb-4">{reason.title}</h3>
              <p className="text-sm text-slate-700 leading-relaxed">{reason.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}

function SpotlightSection() {
  return (
    <motion.section
      id="spotlight"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="mb-16 py-16 bg-slate-50"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Centered Header */}
        <div className="mb-12 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#1e3a5f] mb-3">Profile presentation</p>
          <h2 className="text-4xl md:text-5xl font-semibold text-[#1e3a5f] mb-4 serif">
            Our Clients' Spotlight
          </h2>
          <div className="flex justify-center mb-6">
            <div className="h-1 w-16 bg-amber-600"></div>
          </div>
          <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
    
          </p>
        </div>

        {/* Chroma Grid */}
        <div className="h-130 rounded-lg border border-[#e5e7eb] bg-white p-4 shadow-sm">
          <ChromaGrid items={spotlightItems} radius={240} damping={0.35} fadeOut={0.45} ease="power2.out" />
        </div>
      </div>
    </motion.section>
  )
}

function PlansSection() {
  const navigate = useNavigate()
  const [selectedPlan, setSelectedPlan] = useState<PlanData | null>(null)

  const plans: PlanData[] = [
    {
      name: 'Scholarly Profile',
      price: '₹6,999',
      subtitle: 'CONSULTATION-BASED PRICING',
      description: 'For individual professors, researchers, and educators. A clean, professional academic website that serves as your primary digital profile.',
      features: [
        'About & academic background',
        'Teaching overview',
        'Research & publications (client-provided)',
        'Conferences, awards, and achievements',
        'Contact page',
        'Responsive, mobile-friendly design',
      ],
      engagementModel: ['Consultation-first', 'Content is structured and presented, not written', 'One-time setup with optional maintenance'],
    },
    {
      name: 'Academic Portfolio Plus',
      price: '₹7,999',
      originalPrice: '₹7,999',
      discountedPrice: '₹0',
      discount: '100% Discount (Limited Period)',
      subtitle: 'BESPOKE QUOTATION',
      description: 'For senior faculty and experienced researchers. A more detailed academic presence with extended sections and clearer organization.',
      features: [
        'Everything in Scholarly Profile',
        'Multi-page academic structure',
        'Expanded publications & projects',
        'Downloadable CV section',
        'Basic name-based SEO setup',
      ],
      engagementModel: ['Consultation to define structure', 'Limited revisions for layout & presentation', 'Suitable for long-term academic use'],
      highlighted: true,
    },
    {
      name: 'Institutional & Consulting Profile',
      price: '₹13,999',
      subtitle: 'CUSTOM ENGAGEMENT',
      description: 'For academic consultants, visiting faculty, and institutional roles. Designed for professionals who represent institutions, projects, or advisory work.',
      features: [
        'Professional academic profile',
        'Institutional roles & responsibilities',
        'Projects, initiatives, or engagements (client-provided)',
        'Speaking & outreach section',
        'Priority communication during setup',
      ],
      engagementModel: ['Fully consultation-driven', 'Scope finalized after discussion', 'Designed for clarity, not promotion'],
    },
  ]

  return (
    <motion.section
      id="plans"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="mb-16 py-16 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Centered Header */}
        <div className="mb-12 text-center">
          <h2 className="text-4xl md:text-5xl font-semibold text-[#1e3a5f] mb-4 serif">
            Plans & Engagement Model
          </h2>
          <div className="flex justify-center mb-6">
            <div className="h-1 w-16 bg-amber-600"></div>
          </div>
          <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            We believe in fair value and professional commitment. Our pricing is reflective of the personalized attention and quality of execution we provide.
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid gap-8 md:grid-cols-3">
          {plans.map((plan) => (
            <motion.div
              key={plan.name}
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              className={`flex flex-col border rounded-sm p-8 transition-shadow ${
                plan.highlighted
                  ? 'border-[#1e3a5f] bg-white shadow-lg'
                  : 'border-[#e5e7eb] bg-white shadow-sm hover:shadow-md'
              }`}
            >
              {/* Plan Title */}
              <h3 className="text-2xl font-semibold text-[#1e3a5f] serif mb-2">{plan.name}</h3>
              
              {/* Special Pricing for Plan 2 */}
              {plan.highlighted && plan.originalPrice ? (
                <div className="mb-4 p-4 bg-linear-to-r from-amber-50 to-orange-50 border-2 border-amber-400 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-lg font-bold text-slate-500 line-through">{plan.originalPrice}</span>
                    <span className="text-2xl font-bold text-green-600">{plan.discountedPrice}</span>
                  </div>
                  <p className="text-sm font-bold text-orange-600 mb-1">{plan.discount}</p>
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-amber-700">{plan.subtitle}</p>
                </div>
              ) : (
                <>
                  <p className="text-sm font-bold text-amber-600 mb-2">{plan.price}</p>
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-amber-600 mb-4">{plan.subtitle}</p>
                </>
              )}
              
              {/* Pricing Details */}
              <div className="mb-6 border-t border-[#e5e7eb] pt-6 space-y-2">
                <p className="text-xs text-slate-600">
                  <span className="font-semibold text-[#1e3a5f]">Annual Maintenance:</span> ₹5,000 / year
                </p>
                <p className="text-xs text-slate-600">
                  Domain registration charges billed separately.
                </p>
                <p className="text-xs text-slate-600">
                  Taxes are Excluded
                </p>
                <p className="text-xs text-slate-600">
                  <span className="font-semibold text-[#1e3a5f]">Payment Mode:</span> 20% – 80% (as per project stages)
                </p>
              </div>

              {/* Description */}
              <p className="text-sm text-slate-700 mb-6 leading-relaxed">{plan.description}</p>

              {/* Features List */}
              <div className="mb-8 grow">
                <ul className="space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-amber-600 shrink-0" aria-hidden />
                      <span className="text-sm text-slate-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Buttons */}
              <div className="mt-auto">
                <button 
                  onClick={() => setSelectedPlan(plan as PlanData)}
                  className="w-full bg-[#1e3a5f] text-white font-semibold py-3 px-4 rounded-sm hover:bg-[#162b45] transition-colors"
                >
                  Explore This Plan
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal Dialog */}
      {selectedPlan && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
          onClick={() => setSelectedPlan(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="bg-white rounded-lg shadow-2xl p-8 max-w-md mx-4 w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-2xl font-bold serif text-[#1e3a5f] mb-2">{selectedPlan.name}</h3>
            <div className="h-1 w-12 bg-amber-600 mb-6"></div>
            <p className="text-slate-700 mb-8">
              What would you like to do next?
            </p>

            <div className="space-y-3">
              <a
             href="/consultation"
            className="block w-full bg-[#1e3a5f] text-white! font-semibold py-3 px-4 rounded-sm hover:bg-[#162b45] transition-colors text-center no-underline"
            >
            Book Consultation
            </a>

              <button
                onClick={() => {
                  // Pass plan data via state
                  navigate('/payment/advance', { state: { selectedPlan } })
                  setSelectedPlan(null)
                }}
                className="block w-full border-2 border-[#1e3a5f] bg-white text-[#1e3a5f] font-semibold py-3 px-4 rounded-sm hover:bg-slate-50 transition-colors text-center"
              >
                Proceed to Payment
              </button>
            </div>

            <button
              onClick={() => setSelectedPlan(null)}
              className="mt-6 w-full text-sm text-slate-500 hover:text-slate-700 font-medium"
            >
              Close
            </button>
          </motion.div>
        </div>
      )}
    </motion.section>
  )
}

function ConsultationTeaser() {
  return (
    <motion.section
      id="contact"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="mt-16 rounded-2xl border border-[#e5e7eb] bg-white p-8 shadow-sm md:p-10"
    >
      <div className="grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-center">
        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.08em] text-[#1e3a5f]">Consultation first</p>
          <h2 className="text-2xl font-semibold leading-snug text-[#1e3a5f]">Start with a conversation</h2>
          <p className="text-base text-slate-700">
            Share your designation, institution, and goals. We respond with a calm, clear plan—no automated quotes, no pressure.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a className={primaryButtonStyles} href="mailto:contact@scholarsprofile.in">
              Email: contact@scholarsprofile.in
            </a>
            <a className={secondaryButtonStyles} href="https://wa.me/918882453059" target="_blank" rel="noreferrer">
              WhatsApp Consultation
            </a>
          </div>
        </div>
        <div className="rounded-xl border border-[#e5e7eb] bg-[#f7f7f3] p-5 text-sm text-slate-700 shadow-inner">
          <p className="font-semibold text-[#1e3a5f]">Privacy respected</p>
          <ul className="mt-3 space-y-2">
            <li className="flex items-start gap-2">
              <span className="mt-1 h-2 w-2 rounded-full bg-emerald-700" aria-hidden />
              We do not share your details without consent.
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 h-2 w-2 rounded-full bg-amber-600" aria-hidden />
              You review every page before it is published.
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 h-2 w-2 rounded-full bg-slate-600" aria-hidden />
              Timeline and scope are agreed only after consultation.
            </li>
          </ul>
        </div>
      </div>
    </motion.section>
  )
}

export default function HomePage() {
  return (
    <BaseLayout>
      <Hero />
      <WhySection />
      <SpotlightSection />
      <PlansSection />
      <ConsultationTeaser />
    </BaseLayout>
  )
}
