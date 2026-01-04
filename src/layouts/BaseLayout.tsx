import { type ReactNode } from 'react'
import { motion } from 'framer-motion'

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

function BrandMark() {
  return (
    <a href="/" className="flex flex-col">
      <span className="text-2xl font-bold tracking-tight text-[#0f4c5c] serif">ScholarsProfile</span>
      <span className="text-[10px] uppercase tracking-[0.2em] text-amber-600 font-medium -mt-1">Academic Identity Partners</span>
    </a>
  )
}

export default function BaseLayout({ children }: BaseLayoutProps) {
  return (
    <div className="min-h-screen bg-[#f9faf9] text-[#4b5563]">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <BrandMark />

          <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className={linkStyles}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex">
            <a href="/consultation" className={primaryButtonStyles}>
              Request a Consultation
            </a>
          </div>
        </div>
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
