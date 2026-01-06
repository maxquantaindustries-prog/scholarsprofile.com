import { type ReactNode, useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate, useLocation } from 'react-router-dom'

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/#why', label: 'Why Portfolio' },
  { href: '/#plans', label: 'Plans' },
  { href: '/sample-profile', label: 'Sample Profile' },
]

type BaseLayoutProps = {
  children: ReactNode
}

const linkStyles =
  'text-sm font-semibold text-[#0f4c5c] transition-colors hover:text-[#0c3c49] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a3b18a]'

const primaryButtonStyles =
  'rounded-md bg-[#0f4c5c] px-4 py-2 text-sm font-semibold text-white! shadow-sm transition hover:bg-[#0c3c49]'

type BrandMarkProps = {
  onClick: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void
}

function BrandMark({ onClick }: BrandMarkProps) {
  return (
    <a 
      href="/" 
      className="flex flex-col"
      onClick={(e) => onClick(e, '/')}
    >
      <span className="text-2xl font-bold tracking-tight text-[#0f4c5c] serif">ScholarsProfile</span>
      <span className="text-[10px] uppercase tracking-[0.2em] text-amber-600 font-medium -mt-1">Academic Identity Partners</span>
    </a>
  )
}

export default function BaseLayout({ children }: BaseLayoutProps) {
  const navigate = useNavigate()
  const location = useLocation()
  const [showMobileMenu, setShowMobileMenu] = useState(false)

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setShowMobileMenu(false)

    // Check if it's a hash link
    if (href.startsWith('/#')) {
      const hash = href.substring(2) // Remove '/#' to get the id
      
      // If we're not on the home page, navigate there first
      if (location.pathname !== '/') {
        navigate('/')
        // Wait for navigation and then scroll
        setTimeout(() => {
          const element = document.getElementById(hash)
          if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' })
          }
        }, 100)
      } else {
        // We're already on the home page, just scroll
        const element = document.getElementById(hash)
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      }
    } else {
      // Regular navigation
      navigate(href)
    }
  }

  const handleMenuClick = (path: string) => {
    navigate(path)
    setShowMobileMenu(false)
  }

  return (
    <div className="min-h-screen bg-[#f9faf9] text-[#4b5563]">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <BrandMark onClick={handleNavClick} />

          <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
            {navItems.map((item) => (
              <a 
                key={item.href} 
                href={item.href} 
                className={linkStyles}
                onClick={(e) => handleNavClick(e, item.href)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex gap-3">
            <a 
              href="/consultation" 
              className={primaryButtonStyles}
              onClick={(e) => handleNavClick(e, '/consultation')}
            >
              Request a Consultation
            </a>
            {/* Portal Links */}
            <button
              onClick={() => navigate('/client-login')}
              className="rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
              title="Client Portal"
            >
              Client
            </button>
            <button
              onClick={() => navigate('/admin-login')}
              className="rounded-md bg-amber-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-amber-700"
              title="Admin Portal"
            >
              Admin
            </button>
          </div>

          {/* Hamburger Menu for Mobile */}
          <button
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            className="md:hidden p-2"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6 text-[#0f4c5c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {showMobileMenu && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-slate-200"
          >
            <div className="px-4 py-4 space-y-3">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="block text-sm font-semibold text-[#0f4c5c] hover:text-[#0c3c49]"
                  onClick={(e) => handleNavClick(e, item.href)}
                >
                  {item.label}
                </a>
              ))}
              <button
                onClick={() => handleMenuClick('/consultation')}
                className="w-full text-left rounded-md bg-[#0f4c5c] px-4 py-2 text-sm font-semibold text-white"
              >
                Request a Consultation
              </button>
              <div className="border-t border-slate-200 pt-3 space-y-2">
                <button
                  onClick={() => handleMenuClick('/client-login')}
                  className="w-full rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white"
                >
                  Client Portal
                </button>
                <button
                  onClick={() => handleMenuClick('/admin-login')}
                  className="w-full rounded-md bg-amber-600 px-4 py-2 text-sm font-semibold text-white"
                >
                  Admin Portal
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </header>

      {/* Page content animation */}
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="mx-auto max-w-6xl px-4 pb-16 pt-10 md:pt-14"
      >
        {children}
      </motion.main>

      <footer className="border-t border-slate-200 bg-white/70">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-slate-700 md:flex-row md:items-center md:justify-between">
          <p className="text-slate-800">
            ScholarsProfile crafts dignified academic profiles through consultation-led care.
          </p>
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
            <a href="mailto:contact@scholarsprofile.in" className={linkStyles}>
              contact@scholarsprofile.in
            </a>
            <p className="text-slate-500">© {new Date().getFullYear()} ScholarsProfile</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
