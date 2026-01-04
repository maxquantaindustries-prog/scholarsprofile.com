import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export interface ChromaItem {
  image: string
  title: string
  subtitle: string
  handle?: string
  location?: string
  borderColor?: string
  gradient?: string
  url?: string
}

export interface ChromaGridProps {
  items?: ChromaItem[]
  className?: string
  radius?: number
  damping?: number
  fadeOut?: number
  ease?: string
}

type SetterFn = (v: number | string) => void

// Soft spotlight grid to preview profile cards without overpowering the page.
const ChromaGrid: React.FC<ChromaGridProps> = ({
  items,
  className = '',
  radius = 260,
  damping = 0.45,
  fadeOut = 0.6,
  ease = 'power3.out',
}) => {
  const rootRef = useRef<HTMLDivElement>(null)
  const fadeRef = useRef<HTMLDivElement>(null)
  const setX = useRef<SetterFn | null>(null)
  const setY = useRef<SetterFn | null>(null)
  const pos = useRef({ x: 0, y: 0 })

  const demo: ChromaItem[] = [
    {
      image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80',
      title: 'Dr. Ananya Rao',
      subtitle: 'Professor of Sociology',
      handle: 'Publications & teaching',
      borderColor: '#1f2937',
      gradient: 'linear-gradient(145deg,#111827,#0f172a)',
    },
    {
      image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=600&q=80',
      title: 'Prof. Vikram Desai',
      subtitle: 'Research Fellow, Policy',
      handle: 'Research & outreach',
      borderColor: '#312e81',
      gradient: 'linear-gradient(165deg,#1e1b4b,#0f172a)',
    },
    {
      image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80',
      title: 'Dr. Meera Kapoor',
      subtitle: 'Dean, Academic Affairs',
      handle: 'Leadership & service',
      borderColor: '#78350f',
      gradient: 'linear-gradient(195deg,#312e2b,#0f172a)',
    },
  ]

  const data = items?.length ? items : demo

  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    setX.current = gsap.quickSetter(el, '--x', 'px') as SetterFn
    setY.current = gsap.quickSetter(el, '--y', 'px') as SetterFn
    const { width, height } = el.getBoundingClientRect()
    pos.current = { x: width / 2, y: height / 2 }
    setX.current(pos.current.x)
    setY.current(pos.current.y)
  }, [])

  const moveTo = (x: number, y: number) => {
    gsap.to(pos.current, {
      x,
      y,
      duration: damping,
      ease,
      onUpdate: () => {
        setX.current?.(pos.current.x)
        setY.current?.(pos.current.y)
      },
      overwrite: true,
    })
  }

  const handleMove = (e: React.PointerEvent) => {
    const r = rootRef.current!.getBoundingClientRect()
    moveTo(e.clientX - r.left, e.clientY - r.top)
    gsap.to(fadeRef.current, { opacity: 0, duration: 0.25, overwrite: true })
  }

  const handleLeave = () => {
    gsap.to(fadeRef.current, {
      opacity: 1,
      duration: fadeOut,
      overwrite: true,
    })
  }

  const handleCardClick = (url?: string) => {
    if (url) window.open(url, '_blank', 'noopener,noreferrer')
  }

  const handleCardMove: React.MouseEventHandler<HTMLElement> = (e) => {
    const c = e.currentTarget as HTMLElement
    const rect = c.getBoundingClientRect()
    c.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`)
    c.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`)
  }

  return (
    <div
      ref={rootRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`relative flex h-full w-full flex-wrap items-start justify-center gap-4 ${className}`}
      style={{ '--r': `${radius}px`, '--x': '50%', '--y': '50%' } as React.CSSProperties}
    >
      {data.map((c, i) => (
        <article
          key={`${c.title}-${i}`}
          onMouseMove={handleCardMove}
          onClick={() => handleCardClick(c.url)}
          className="group relative flex w-70 cursor-pointer flex-col overflow-hidden rounded-[18px] border-2 border-transparent transition-colors duration-300"
          style={{ '--card-border': c.borderColor || 'transparent', background: c.gradient } as React.CSSProperties}
        >
          <div
            className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{
              background:
                'radial-gradient(circle at var(--mouse-x) var(--mouse-y), rgba(255,255,255,0.25), transparent 70%)',
            }}
          />
          <div className="relative z-10 box-border flex-1 p-2.5">
            <img src={c.image} alt={c.title} loading="lazy" className="h-full w-full rounded-[10px] object-cover" />
          </div>
          <footer className="relative z-10 grid grid-cols-[1fr_auto] gap-x-3 gap-y-1 p-3 font-sans text-white">
            <h3 className="m-0 text-[1.05rem] font-semibold leading-tight">{c.title}</h3>
            {c.handle && <span className="text-right text-[0.95rem] opacity-80">{c.handle}</span>}
            <p className="m-0 text-[0.85rem] opacity-85">{c.subtitle}</p>
            {c.location && <span className="text-right text-[0.85rem] opacity-85">{c.location}</span>}
          </footer>
        </article>
      ))}

      <div
        className="pointer-events-none absolute inset-0 z-30"
        style={{
          backdropFilter: 'grayscale(1) brightness(0.85)',
          WebkitBackdropFilter: 'grayscale(1) brightness(0.85)',
          background: 'rgba(0,0,0,0.001)',
          maskImage:
            'radial-gradient(circle var(--r) at var(--x) var(--y),transparent 0%,transparent 15%,rgba(0,0,0,0.10) 30%,rgba(0,0,0,0.22)45%,rgba(0,0,0,0.35)60%,rgba(0,0,0,0.50)75%,rgba(0,0,0,0.68)88%,white 100%)',
          WebkitMaskImage:
            'radial-gradient(circle var(--r) at var(--x) var(--y),transparent 0%,transparent 15%,rgba(0,0,0,0.10) 30%,rgba(0,0,0,0.22)45%,rgba(0,0,0,0.35)60%,rgba(0,0,0,0.50)75%,rgba(0,0,0,0.68)88%,white 100%)',
        }}
      />

      <div
        ref={fadeRef}
        className="pointer-events-none absolute inset-0 z-40 transition-opacity duration-250"
        style={{
          backdropFilter: 'grayscale(1) brightness(0.85)',
          WebkitBackdropFilter: 'grayscale(1) brightness(0.85)',
          background: 'rgba(0,0,0,0.001)',
          maskImage:
            'radial-gradient(circle var(--r) at var(--x) var(--y),white 0%,white 15%,rgba(255,255,255,0.90)30%,rgba(255,255,255,0.78)45%,rgba(255,255,255,0.65)60%,rgba(255,255,255,0.50)75%,rgba(255,255,255,0.32)88%,transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(circle var(--r) at var(--x) var(--y),white 0%,white 15%,rgba(255,255,255,0.90)30%,rgba(255,255,255,0.78)45%,rgba(255,255,255,0.65)60%,rgba(255,255,255,0.50)75%,rgba(255,255,255,0.32)88%,transparent 100%)',
          opacity: 1,
        }}
      />
    </div>
  )
}

export default ChromaGrid
