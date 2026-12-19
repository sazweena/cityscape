import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  Award,
  Clock,
  Trees,
  Sprout,
  Flower2,
  Fence,
  Droplets,
  Building2,
  Menu,
  X,
  Upload,
  ArrowRight,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

/* ----------------------------------------------------------------
   Content — replace placeholders before going live
---------------------------------------------------------------- */
const COMPANY = {
  name: 'CityScape',
  phone: '+60 3-0000 0000',
  phoneHref: 'tel:+60300000000',
  email: 'hello@cityscape.example',
  area: 'Kuala Lumpur & Klang Valley',
  hours: 'Mon–Sat · 8am–6pm',
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Approach', href: '#approach' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
]

const SERVICES_FULL = [
  {
    icon: Trees,
    title: 'Garden Design & Build',
    text: 'Bespoke landscapes drawn around how you live — from first sketch and 3D plan to the final stone laid.',
  },
  {
    icon: Sprout,
    title: 'Lawn Care & Turfing',
    text: 'New turf, levelling and a regular mowing, feeding and edging schedule that keeps the lawn dense year-round.',
  },
  {
    icon: Flower2,
    title: 'Planting & Softscape',
    text: 'Climate-smart plant palettes chosen for shade, sun and tropical rain, so beds look full and stay healthy.',
  },
  {
    icon: Fence,
    title: 'Hardscape & Paving',
    text: 'Decks, pathways, pergolas, retaining walls and water features — built with drainage and longevity in mind.',
  },
  {
    icon: Droplets,
    title: 'Irrigation & Lighting',
    text: 'Smart drip and sprinkler systems that save water, plus low-voltage lighting that brings the garden alive at night.',
  },
  {
    icon: Building2,
    title: 'Commercial Maintenance',
    text: 'Scheduled care for condominiums, offices, hotels and developer landscapes, with clear monthly reporting.',
  },
]

/* ----------------------------------------------------------------
   Small leaf SVG used across the site
---------------------------------------------------------------- */
function LeafShape({ className = '', style, fill = '#3F6B4A', vein = '#F6F4EE', id }) {
  return (
    <svg className={className} style={style} viewBox="0 0 24 36" aria-hidden="true">
      {id && (
        <defs>
          <linearGradient id={id} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={fill} stopOpacity="0.85" />
            <stop offset="100%" stopColor={fill} />
          </linearGradient>
        </defs>
      )}
      <path d="M12 2 C 21 10, 21 25, 12 34 C 3 25, 3 10, 12 2 Z" fill={id ? `url(#${id})` : fill} />
      <path d="M12 6 L12 31 M12 14 L16 11 M12 19 L8 16 M12 24 L16 21" stroke={vein} strokeOpacity="0.55" strokeWidth="1" strokeLinecap="round" fill="none" />
    </svg>
  )
}

/* ----------------------------------------------------------------
   Navbar
---------------------------------------------------------------- */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <nav
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ${
          scrolled ? 'glass shadow-lg shadow-primary/10' : 'bg-transparent'
        } rounded-full px-4 sm:px-6 py-2.5 w-[calc(100%-2rem)] max-w-5xl`}
      >
        <div className="flex items-center justify-between gap-6">
          <a href="#home" className="flex items-center gap-2 group">
            <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-primary">
              <Trees className="h-5 w-5 text-white" strokeWidth={2} />
              <span className="absolute inset-0 rounded-full ring-2 ring-primary/30 group-hover:ring-primary/50 transition" />
            </span>
            <span
              className={`font-display font-semibold tracking-tight text-lg ${
                scrolled ? 'text-ink' : 'text-white'
              } transition-colors`}
            >
              CityScape
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-medium tracking-tight lift-on-hover ${
                  scrolled ? 'text-ink/70 hover:text-primary' : 'text-white/90 hover:text-white'
                } transition-colors`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <a
            href="#contact"
            className="hidden lg:inline-flex magnetic-btn items-center gap-1.5 bg-primary text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg shadow-primary/30"
          >
            Book a site visit
            <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
          </a>

          <button
            onClick={() => setOpen(true)}
            className={`lg:hidden p-2 rounded-full ${scrolled ? 'text-ink' : 'text-white'}`}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-[60] transition-all duration-500 lg:hidden ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="absolute inset-0 bg-deep/90 backdrop-blur-2xl" onClick={() => setOpen(false)} />
        <div
          className={`absolute top-0 left-0 right-0 bg-background rounded-b-5xl px-6 pt-8 pb-12 transition-transform duration-500 ${
            open ? 'translate-y-0' : '-translate-y-full'
          }`}
        >
          <div className="flex items-center justify-between mb-10">
            <span className="font-display font-semibold text-xl text-ink">CityScape</span>
            <button onClick={() => setOpen(false)} className="p-2 rounded-full bg-divider/60" aria-label="Close menu">
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-display text-3xl font-medium text-ink py-3 border-b border-divider"
              >
                {link.label}
              </a>
            ))}
          </div>
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-8 magnetic-btn flex items-center justify-center gap-2 bg-primary text-white px-6 py-4 rounded-full font-semibold w-full"
          >
            Book a site visit
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </>
  )
}

/* ----------------------------------------------------------------
   Hero
---------------------------------------------------------------- */
function Hero() {
  const heroRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-line-1', { y: 40, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.3 })
      gsap.from('.hero-line-2', { y: 60, opacity: 0, duration: 1.2, ease: 'power3.out', delay: 0.5 })
      gsap.from('.hero-cta, .hero-meta', {
        y: 24,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.8,
        stagger: 0.12,
      })
    }, heroRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="home" ref={heroRef} className="relative min-h-[100dvh] w-full overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2400&q=80"
          alt="Modern home with a landscaped lawn and mature tree at dusk"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-deep/85 via-deep/50 to-primary/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-deep via-deep/30 to-transparent" />
      </div>

      {/* Floating leaves (top-right) */}
      <div className="absolute inset-0 pointer-events-none">
        <LeafShape className="absolute top-[22%] right-[18%] h-5 w-4 animate-float" fill="#9CC1A2" vein="#0F1712" style={{ animationDelay: '0s' }} />
        <LeafShape className="absolute top-[52%] right-[9%] h-4 w-3 animate-float opacity-70" fill="#B4582F" vein="#0F1712" style={{ animationDelay: '1.5s' }} />
        <LeafShape className="absolute top-[38%] right-[27%] h-3 w-2 animate-float opacity-60" fill="#F6F4EE" vein="#3F6B4A" style={{ animationDelay: '3s' }} />
      </div>

      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      <div className="relative z-10 flex min-h-[100dvh] flex-col items-center justify-center text-center">
        <div className="px-6 sm:px-10 lg:px-16 max-w-4xl">
          <span className="hero-meta inline-block font-mono text-[11px] uppercase tracking-[0.3em] text-white/70 mb-6">
            Landscape design · build · care
          </span>
          <h1 className="font-display font-medium text-white leading-[0.95] tracking-tight">
            <span className="hero-line-1 block text-4xl sm:text-5xl md:text-6xl">
              Gardens designed for city living.
            </span>
            <span
              className="hero-line-2 block font-serif italic font-medium text-primary-light text-6xl sm:text-7xl md:text-8xl lg:text-9xl mt-3"
              style={{ lineHeight: '0.92' }}
            >
              Grown to last.
            </span>
          </h1>

          <p className="hero-meta mx-auto max-w-xl text-white/75 text-base sm:text-lg mt-8 leading-relaxed">
            We design, build and care for gardens, rooftops and courtyards across {COMPANY.area}.
            <span className="text-white"> One team, from first sketch to every season after.</span>
          </p>

          <div className="hero-cta mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#contact"
              className="magnetic-btn group inline-flex items-center justify-center gap-2 bg-primary text-white font-semibold px-7 py-4 rounded-full shadow-2xl shadow-primary/40"
            >
              Book a site visit
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href={COMPANY.phoneHref}
              className="lift-on-hover inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-md text-white border border-white/20 font-medium px-7 py-4 rounded-full"
            >
              <Phone className="h-4 w-4" />
              {COMPANY.phone}
            </a>
          </div>
        </div>

        <div className="absolute bottom-8 right-6 sm:right-12 hidden md:flex flex-col items-center gap-2 text-white/50">
          <span className="font-mono uppercase text-[10px] tracking-[0.3em]">Scroll</span>
          <div className="h-8 w-px bg-gradient-to-b from-white/50 to-transparent" />
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Feature Card 1 — Design Shuffler
---------------------------------------------------------------- */
function DesignShuffler() {
  const items = [
    { tag: 'Courtyard', label: 'Shaded terrace with native ferns', size: '48 m²' },
    { tag: 'Rooftop', label: 'Wind-ready sky garden & deck', size: '120 m²' },
    { tag: 'Estate', label: 'Lawn, water feature & tree avenue', size: '0.4 ac' },
  ]
  const [stack, setStack] = useState(items)

  useEffect(() => {
    const interval = setInterval(() => {
      setStack((prev) => {
        const next = [...prev]
        next.unshift(next.pop())
        return next
      })
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative h-44 w-full">
      {stack.map((item, offset) => (
        <div
          key={item.tag}
          style={{
            transform: `translate(${offset * 14}px, ${offset * 14}px) scale(${1 - offset * 0.05})`,
            zIndex: stack.length - offset,
            opacity: 1 - offset * 0.25,
            transition: 'transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.6s ease',
          }}
          className="absolute inset-0 bg-white border border-divider rounded-3xl p-5 shadow-md"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-widest text-primary-dark bg-primary/10 px-2 py-1 rounded-full">
              {item.tag}
            </span>
            <span className="font-mono text-xs text-muted">{item.size}</span>
          </div>
          <div className="mt-4 font-display text-lg font-medium text-ink leading-tight">{item.label}</div>
          <div className="mt-3 flex items-center gap-1.5">
            {Array.from({ length: 24 }).map((_, idx) => (
              <span
                key={idx}
                className="h-1 w-1 rounded-full"
                style={{ background: idx < 24 - offset * 6 ? '#3F6B4A' : '#E3E0D6' }}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

/* ----------------------------------------------------------------
   Feature Card 2 — Signature: falling leaves onto a lawn
---------------------------------------------------------------- */
const CARE_STATUSES = [
  { text: 'Lawn edging · Bangsar', label: 'Tending', tone: 'primary' },
  { text: 'Hedge shaping · Mont Kiara', label: 'Pruning', tone: 'accent' },
  { text: 'New beds · Damansara', label: 'Planting', tone: 'primary' },
  { text: 'Visit complete · all healthy', label: 'Thriving', tone: 'emerald' },
]

function SeasonalLeaves() {
  const [statusIdx, setStatusIdx] = useState(0)
  const [count, setCount] = useState(11)

  useEffect(() => {
    const interval = setInterval(() => {
      setStatusIdx((idx) => {
        const next = (idx + 1) % CARE_STATUSES.length
        if (CARE_STATUSES[next].label === 'Thriving') setCount((c) => c + 1)
        return next
      })
    }, 2300)
    return () => clearInterval(interval)
  }, [])

  const leaves = [
    { left: '14%', delay: '0.0s', dur: '3.2s', size: 14, color: '#3F6B4A' },
    { left: '26%', delay: '1.4s', dur: '3.6s', size: 12, color: '#B4582F' },
    { left: '39%', delay: '0.7s', dur: '3.4s', size: 16, color: '#6E9A76' },
    { left: '51%', delay: '2.0s', dur: '3.0s', size: 12, color: '#2E5138' },
    { left: '63%', delay: '1.0s', dur: '3.7s', size: 15, color: '#C9773F' },
    { left: '75%', delay: '2.3s', dur: '3.3s', size: 12, color: '#3F6B4A' },
    { left: '86%', delay: '0.4s', dur: '3.5s', size: 14, color: '#6E9A76' },
  ]

  const blooms = [
    { left: '22%', delay: '0.2s', color: '#B4582F' },
    { left: '48%', delay: '1.1s', color: '#F2C14E' },
    { left: '76%', delay: '1.9s', color: '#E9A8B5' },
  ]

  const status = CARE_STATUSES[statusIdx]
  const toneText =
    status.tone === 'emerald' ? 'text-emerald-700' : status.tone === 'accent' ? 'text-accent-dark' : 'text-primary-dark'
  const toneDot = status.tone === 'emerald' ? 'bg-emerald-500' : status.tone === 'accent' ? 'bg-accent' : 'bg-primary'

  return (
    <div
      className="relative h-44 w-full rounded-3xl overflow-hidden border border-primary/15"
      style={{ background: 'linear-gradient(180deg, #F1F6EC 0%, #DDECD2 70%, #C3DDB1 100%)' }}
    >
      <div className="absolute -top-8 -left-6 h-20 w-32 rounded-full bg-white/60 blur-2xl" />
      <div className="absolute top-2 right-10 h-14 w-24 rounded-full bg-white/50 blur-xl" />

      {/* Header strip */}
      <div className="absolute top-3 left-4 right-4 flex items-center justify-between z-20">
        <div className="flex items-center gap-2">
          <Sprout className="h-3.5 w-3.5 text-primary-dark" strokeWidth={2.2} />
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary-dark">Care crew · live</span>
        </div>
        <div className="flex items-baseline gap-1">
          <span className="font-display font-semibold text-sm text-ink tabular-nums">{String(count).padStart(2, '0')}</span>
          <span className="font-mono text-[9px] uppercase tracking-widest text-muted">gardens today</span>
        </div>
      </div>

      {/* Branch */}
      <svg className="absolute left-0 top-8 h-6 w-[calc(100%-0.75rem)]" viewBox="0 0 400 24" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 10 C 80 6, 160 14, 240 9 S 360 7, 400 12" stroke="#6B4A33" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M0 10 C 80 6, 160 14, 240 9 S 360 7, 400 12" stroke="#8A6346" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        {[40, 110, 175, 250, 320, 380].map((x, i) => (
          <ellipse
            key={x}
            cx={x}
            cy={i % 2 ? 16 : 5}
            rx="9"
            ry="4"
            fill={i % 3 === 1 ? '#6E9A76' : '#3F6B4A'}
            transform={`rotate(${i % 2 ? 25 : -25} ${x} ${i % 2 ? 16 : 5})`}
          />
        ))}
      </svg>

      {/* Leaf field */}
      <div className="absolute inset-x-0 top-14 bottom-11 overflow-hidden">
        {leaves.map((l, i) => (
          <div
            key={i}
            className="absolute top-0"
            style={{
              left: l.left,
              width: `${l.size}px`,
              height: `${Math.round(l.size * 1.5)}px`,
              animation: `leaf-fall ${l.dur} ease-in-out ${l.delay} infinite`,
              filter: 'drop-shadow(0 1px 2px rgba(46,81,56,0.25))',
            }}
          >
            <LeafShape className="h-full w-full" fill={l.color} id={`leaf-${i}`} />
          </div>
        ))}
      </div>

      {/* Grass line */}
      <svg className="absolute bottom-9 left-0 h-4 w-full" viewBox="0 0 200 16" preserveAspectRatio="none" aria-hidden="true">
        <path
          d={`M0 16 ${Array.from({ length: 40 })
            .map((_, i) => `L${i * 5 + 2.5} ${i % 3 === 0 ? 2 : i % 2 ? 7 : 4} L${i * 5 + 5} 16`)
            .join(' ')} Z`}
          fill="#5E8F5A"
          fillOpacity="0.55"
        />
        <rect x="0" y="14" width="200" height="2" fill="#3F6B4A" fillOpacity="0.5" />
      </svg>

      {/* Blooms */}
      <div className="absolute bottom-[38px] left-3 right-3 h-3">
        {blooms.map((b, i) => (
          <span
            key={i}
            className="absolute top-0 h-2 w-2 rounded-full"
            style={{
              left: b.left,
              background: b.color,
              boxShadow: `0 0 0 2px ${b.color}55`,
              animation: `leaf-bloom 2.6s ease-out ${b.delay} infinite`,
            }}
          />
        ))}
      </div>

      {/* Bottom status */}
      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between z-20">
        <div className="flex items-center gap-2 min-w-0">
          <span className={`relative h-2 w-2 rounded-full ${toneDot}`}>
            {status.tone === 'accent' && <span className={`absolute inset-0 rounded-full ${toneDot} animate-ping`} />}
          </span>
          <span key={status.text} className={`font-mono text-[10px] truncate ${toneText}`} style={{ animation: 'leaf-fadein 0.35s ease-out' }}>
            {status.text}
          </span>
        </div>
        <span className={`font-mono text-[9px] uppercase tracking-[0.2em] whitespace-nowrap pl-2 ${toneText}`}>{status.label}</span>
      </div>

      <style>{`
        @keyframes leaf-fall {
          0%   { transform: translate(-50%, -12px) rotate(-20deg); opacity: 0; }
          12%  { opacity: 1; }
          35%  { transform: translate(calc(-50% + 10px), 30px) rotate(25deg); }
          65%  { transform: translate(calc(-50% - 8px), 62px) rotate(-15deg); }
          85%  { opacity: 1; }
          100% { transform: translate(calc(-50% + 4px), 92px) rotate(40deg); opacity: 0; }
        }
        @keyframes leaf-bloom {
          0%   { transform: translateX(-50%) scale(0); opacity: 0; }
          30%  { transform: translateX(-50%) scale(1.3); opacity: 1; }
          70%  { transform: translateX(-50%) scale(1); opacity: 1; }
          100% { transform: translateX(-50%) scale(0.6); opacity: 0; }
        }
        @keyframes leaf-fadein {
          from { opacity: 0; transform: translateY(2px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}

/* ----------------------------------------------------------------
   Feature Card 3 — Site Visit Scheduler
---------------------------------------------------------------- */
function VisitScheduler() {
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
  const [step, setStep] = useState(0)
  const activeDay = 2

  useEffect(() => {
    const interval = setInterval(() => setStep((prev) => (prev + 1) % 5), 1400)
    return () => clearInterval(interval)
  }, [])

  const cursorPos = (() => {
    switch (step) {
      case 1:
        return { x: 60, y: 60, opacity: 1 }
      case 2:
      case 3:
        return { x: 60 + activeDay * 36, y: 60, opacity: 1 }
      case 4:
        return { x: 130, y: 130, opacity: 1 }
      default:
        return { x: 8, y: 110, opacity: 0 }
    }
  })()

  return (
    <div className="relative h-44 w-full bg-white border border-divider rounded-3xl p-5 overflow-hidden">
      <div className="flex items-center justify-between mb-3">
        <span className="font-mono text-[10px] uppercase tracking-widest text-muted">Week 14 · April</span>
        <span className="font-mono text-[10px] uppercase tracking-widest text-primary-dark bg-primary/10 px-2 py-0.5 rounded-full">
          Site visit
        </span>
      </div>

      <div className="grid grid-cols-7 gap-2 mb-4">
        {days.map((d, idx) => (
          <div
            key={idx}
            className={`flex flex-col items-center justify-center h-9 rounded-xl text-xs font-medium transition-all duration-300 ${
              step >= 3 && idx === activeDay ? 'bg-primary text-white scale-110 shadow-lg shadow-primary/30' : 'bg-background text-ink'
            }`}
          >
            <span className={`font-mono text-[9px] ${step >= 3 && idx === activeDay ? 'text-white/70' : 'text-muted'}`}>{d}</span>
            <span className="font-display font-semibold text-sm">{idx + 7}</span>
          </div>
        ))}
      </div>

      <button
        tabIndex={-1}
        className={`w-full py-2.5 rounded-2xl font-medium text-xs transition-all duration-300 ${
          step === 4 ? 'bg-accent text-white scale-[1.02] shadow-md shadow-accent/30' : 'bg-divider/50 text-muted'
        }`}
      >
        {step >= 3 ? '✓ Visit confirmed · 10:00' : 'Pick a day'}
      </button>

      <div
        className="absolute pointer-events-none transition-all duration-500 ease-out"
        style={{
          left: `${cursorPos.x}px`,
          top: `${cursorPos.y}px`,
          opacity: cursorPos.opacity,
          transform: step === 3 ? 'scale(0.85)' : 'scale(1)',
        }}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5 3L19 12L12 13L9 20L5 3Z" fill="#18201A" stroke="white" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  )
}

/* ----------------------------------------------------------------
   Features Section
---------------------------------------------------------------- */
function Features() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.feature-card', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 90%', once: true },
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.15,
      })
      gsap.from('.feature-heading > *', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 95%', once: true },
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.08,
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const cards = [
    {
      eyebrow: '01 / Design',
      heading: 'Spaces drawn for you',
      sub: 'Courtyards to estates',
      text: 'Every garden starts with how you use it. We plan light, shade, privacy and flow, then show you a full 3D plan before anything is dug.',
      Component: DesignShuffler,
    },
    {
      eyebrow: '02 / Care',
      heading: 'Seasonal care',
      sub: 'Every visit, every season',
      text: 'Our care crews prune, feed and tidy on a fixed schedule, so your garden keeps looking the way it did on handover day.',
      Component: SeasonalLeaves,
    },
    {
      eyebrow: '03 / Booking',
      heading: 'Easy site visits',
      sub: 'Pick a day, we do the rest',
      text: 'Choose a time that suits you. A designer walks the space with you, listens, and sends a written proposal within the week.',
      Component: VisitScheduler,
    },
  ]

  return (
    <section id="services" ref={sectionRef} className="relative py-28 sm:py-40 px-6 sm:px-10 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="feature-heading max-w-3xl mb-16 sm:mb-24">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary-dark">╱ What we do best</span>
          <h2 className="font-display font-medium text-4xl sm:text-5xl md:text-6xl text-ink mt-4 leading-[1.05] tracking-tight">
            Design. Build. Care.
            <span className="block font-serif italic font-medium text-primary-dark mt-1">One living landscape.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {cards.map((card, idx) => (
            <article
              key={idx}
              className="feature-card group relative bg-surface border border-divider rounded-5xl p-7 hover:border-primary/40 transition-colors duration-500 shadow-sm hover:shadow-xl hover:shadow-primary/10"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{card.eyebrow}</span>
                <ArrowUpRight
                  className="h-5 w-5 text-ink/30 group-hover:text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all"
                  strokeWidth={1.8}
                />
              </div>
              <card.Component />
              <div className="mt-6">
                <h3 className="font-display font-medium text-2xl text-ink leading-tight">{card.heading}</h3>
                <p className="font-serif italic text-primary-dark text-base mt-1">{card.sub}</p>
                <p className="text-muted text-[15px] mt-4 leading-relaxed">{card.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   CountUp
---------------------------------------------------------------- */
function CountUp({ target, duration = 1800 }) {
  const [count, setCount] = useState(0)
  const elemRef = useRef(null)
  const startedRef = useRef(false)

  useEffect(() => {
    const el = elemRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !startedRef.current) {
            startedRef.current = true
            const startTime = performance.now()
            const animate = (now) => {
              const progress = Math.min((now - startTime) / duration, 1)
              const eased = 1 - Math.pow(1 - progress, 3)
              setCount(Math.floor(target * eased))
              if (progress < 1) requestAnimationFrame(animate)
              else setCount(target)
            }
            requestAnimationFrame(animate)
          }
        })
      },
      { threshold: 0.35 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [target, duration])

  return <span ref={elemRef}>{count}</span>
}

/* ----------------------------------------------------------------
   Pillars
---------------------------------------------------------------- */
function Pillars() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const pillars = [
    {
      n: '01',
      title: 'Experience',
      target: 12,
      suffix: '+',
      label: 'years shaping the city',
      desc: 'Over a decade designing for tropical heat, heavy rain and tight urban plots. We know what thrives here.',
    },
    {
      n: '02',
      title: 'Portfolio',
      target: 450,
      suffix: '+',
      label: 'gardens completed',
      desc: 'Homes, condominiums, rooftops and offices — each one still on our books for care and advice.',
    },
    {
      n: '03',
      title: 'Warranty',
      target: 12,
      suffix: 'mo',
      label: 'plant guarantee',
      desc: 'If a plant we installed fails within a year under our care plan, we replace it. No questions asked.',
    },
  ]

  return (
    <section id="approach" ref={ref} className="relative py-28 sm:py-40 px-6 sm:px-10 lg:px-16 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-64 w-[44rem] rounded-full bg-primary/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-accent/10 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        <div
          className={`flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 sm:mb-24 transition-all duration-1000 ease-out ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="max-w-2xl">
            <span className="inline-block font-mono text-xs uppercase tracking-[0.3em] text-primary-dark mb-5">╱ Our approach</span>
            <h2 className="font-display font-medium text-4xl sm:text-5xl md:text-6xl text-ink leading-[1.05] tracking-tight">
              The numbers behind
              <span className="block font-serif italic font-medium text-primary-dark">every garden.</span>
            </h2>
          </div>
          <p className="text-muted text-lg leading-relaxed max-w-md lg:text-right">
            Three promises that shape how we work. Not marketing — just what we deliver on every project.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-divider rounded-5xl overflow-hidden border border-divider shadow-xl shadow-primary/5">
          {pillars.map((p, i) => (
            <article
              key={i}
              style={{ transitionDelay: visible ? `${i * 150}ms` : '0ms' }}
              className={`relative bg-surface p-9 sm:p-12 group overflow-hidden transition-all duration-1000 ease-out ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              <div className="flex items-center justify-between mb-10">
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">
                  {p.n} / {p.title}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-primary/40 group-hover:bg-primary group-hover:scale-150 transition-all duration-500" />
              </div>

              <div className="flex items-end gap-1 leading-none">
                <span className="font-display font-medium text-[6rem] sm:text-[7rem] md:text-[8rem] leading-[0.85] text-ink tabular-nums tracking-tight">
                  <CountUp target={p.target} duration={1800 + i * 200} />
                </span>
                <span className="font-serif italic font-medium text-4xl sm:text-5xl text-primary-dark mb-3 sm:mb-4">{p.suffix}</span>
              </div>

              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary-dark mt-5">{p.label}</p>
              <p className="text-muted text-[15px] mt-6 leading-relaxed max-w-xs">{p.desc}</p>

              <div className="absolute bottom-0 left-9 right-9 sm:left-12 sm:right-12 h-px bg-divider overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-transparent via-primary to-transparent"
                  style={{ animation: `pillar-sweep 4s ease-in-out ${i * 0.4}s infinite` }}
                />
              </div>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes pillar-sweep {
          0%   { transform: translateX(-100%); }
          50%  { transform: translateX(100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </section>
  )
}

/* ----------------------------------------------------------------
   Protocol — Sticky Stacking Cards
---------------------------------------------------------------- */
function Protocol() {
  const containerRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.protocol-card')
      cards.forEach((card, i) => {
        if (i === cards.length - 1) return
        gsap.to(card, {
          scrollTrigger: {
            trigger: card,
            start: 'top top+=100',
            endTrigger: cards[cards.length - 1],
            end: 'top top+=120',
            scrub: 1,
          },
          scale: 0.92,
          filter: 'blur(6px) saturate(0.7)',
          opacity: 0.5,
          ease: 'none',
        })
      })
    }, containerRef)
    return () => ctx.revert()
  }, [])

  const steps = [
    {
      num: '01',
      title: 'Walk & Listen',
      tagline: 'We start on site.',
      text: 'A designer visits, walks the space with you and learns how you want to use it — morning coffee, kids’ play, entertaining or pure calm. Then you get a clear, fixed-price proposal.',
      image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1200&q=80',
      alt: 'Garden path lined with clipped hedges and flowering shrubs',
      meta: 'Step 1 / Listen',
    },
    {
      num: '02',
      title: 'Design & Build',
      tagline: 'Rooted in detail.',
      text: 'We turn the plan into reality: soil preparation, drainage, hardscape and planting, all by our own crew. You see progress photos every day until handover.',
      image: 'https://images.unsplash.com/photo-1611843467160-25afb8df1074?auto=format&fit=crop&w=1200&q=80',
      alt: 'Gardener’s hands planting seedlings in prepared soil',
      meta: 'Step 2 / Build',
    },
    {
      num: '03',
      title: 'Care & Grow',
      tagline: 'We stay with it.',
      text: 'A landscape is never finished. Our care plans keep pruning, feeding and irrigation on schedule, so the garden gets better every season.',
      image: 'https://images.unsplash.com/photo-1617576683096-00fc8eecb3af?auto=format&fit=crop&w=1200&q=80',
      alt: 'Gardener pruning an evergreen shrub with secateurs',
      meta: 'Step 3 / Grow',
    },
  ]

  return (
    <section id="process" ref={containerRef} className="relative px-4 sm:px-6 py-20">
      <div className="max-w-7xl mx-auto mb-16 px-2 sm:px-10">
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary-dark">╱ How we work</span>
        <h2 className="font-display font-medium text-4xl sm:text-5xl md:text-6xl text-ink mt-4 leading-[1.05] tracking-tight max-w-3xl">
          Three steps.
          <span className="block font-serif italic font-medium text-primary-dark">No surprises.</span>
        </h2>
      </div>

      <div className="space-y-8">
        {steps.map((step, idx) => (
          <article
            key={idx}
            className="protocol-card sticky top-24 sm:top-28 mx-auto max-w-6xl bg-gradient-to-br from-surface to-background border border-divider rounded-6xl overflow-hidden shadow-2xl shadow-primary/5"
          >
            <div className="grid lg:grid-cols-5 gap-0 min-h-[60vh] lg:min-h-[70vh]">
              <div className="lg:col-span-3 p-8 sm:p-12 lg:p-16 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-[0.25em] text-muted">{step.meta}</span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-primary-dark bg-primary/10 px-2.5 py-1 rounded-full">
                    CityScape Method
                  </span>
                </div>
                <div className="my-12">
                  <span className="font-display font-medium text-[7rem] sm:text-[10rem] leading-none text-primary/15 -mb-4 block">
                    {step.num}
                  </span>
                  <h3 className="font-display font-medium text-4xl sm:text-5xl md:text-6xl text-ink leading-[1.02] tracking-tight">
                    {step.title}
                  </h3>
                  <p className="font-serif italic text-primary-dark text-2xl sm:text-3xl mt-3">{step.tagline}</p>
                </div>
                <p className="text-muted text-base sm:text-lg leading-relaxed max-w-lg">{step.text}</p>
              </div>

              <div className="lg:col-span-2 relative overflow-hidden min-h-[300px] lg:min-h-full bg-deep">
                <img src={step.image} alt={step.alt} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-deep/60 via-transparent to-deep/15" />
                <div className="absolute top-5 left-5 flex items-center gap-2 bg-white/90 backdrop-blur-sm rounded-full pl-3 pr-4 py-1.5 shadow-lg">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  <span className="font-mono text-[10px] uppercase tracking-widest text-ink">Step {step.num}</span>
                </div>
                <div className="absolute bottom-4 right-4 font-mono text-[10px] uppercase tracking-widest text-white/70">
                  {step.num} / CityScape
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Services Grid
---------------------------------------------------------------- */
function ServicesGrid() {
  const ref = useRef(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.svc-tile', {
        scrollTrigger: { trigger: ref.current, start: 'top 90%', once: true },
        y: 30,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        stagger: 0.06,
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="relative py-24 px-6 sm:px-10 lg:px-16 bg-deep text-white overflow-hidden rounded-t-6xl">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute -top-20 -right-20 h-96 w-96 rounded-full bg-primary/25 blur-3xl" />
      <div className="absolute bottom-0 -left-20 h-72 w-72 rounded-full bg-accent/15 blur-3xl" />

      <div className="relative max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 mb-14">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary-light">╱ Everything we offer</span>
            <h2 className="font-display font-medium text-4xl sm:text-5xl md:text-6xl mt-4 leading-[1.05] tracking-tight">
              Every outdoor need,
              <span className="block font-serif italic font-medium text-primary-light">one trusted team.</span>
            </h2>
          </div>
          <p className="text-white/60 max-w-md text-base leading-relaxed">
            Residential and commercial projects of every size, across {COMPANY.area}.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 rounded-4xl overflow-hidden">
          {SERVICES_FULL.map((svc, i) => {
            const Icon = svc.icon
            return (
              <div key={i} className="svc-tile group bg-deep p-7 sm:p-9 hover:bg-white/[0.03] transition-colors duration-500 relative">
                <div className="flex items-start justify-between mb-6">
                  <div className="h-12 w-12 rounded-2xl bg-primary/20 border border-primary-light/30 flex items-center justify-center group-hover:bg-primary-light group-hover:scale-110 transition-all duration-500">
                    <Icon className="h-5 w-5 text-primary-light group-hover:text-deep" strokeWidth={2} />
                  </div>
                  <span className="font-mono text-[10px] text-white/30 uppercase tracking-widest">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="font-display font-medium text-xl sm:text-2xl mb-3">{svc.title}</h3>
                <p className="text-white/55 text-sm leading-relaxed">{svc.text}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Trust Signals
---------------------------------------------------------------- */
function TrustSignals() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const badges = [
    {
      Icon: ShieldCheck,
      title: 'Licensed & insured',
      text: 'Fully registered contractor with public liability cover on every job, so your property is protected from day one.',
    },
    {
      Icon: Award,
      title: 'Climate-smart planting',
      text: 'We favour native and hardy species that cope with heat and monsoon rain, and need less water to stay lush.',
    },
    {
      Icon: Clock,
      title: 'On time, on budget',
      text: 'Fixed written quotes and agreed start dates. If the weather moves us, we tell you first.',
    },
  ]

  return (
    <section ref={ref} className="relative py-14 sm:py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary-dark">╱ Why clients trust us</span>
          <h2 className="font-display font-medium text-3xl sm:text-4xl md:text-5xl text-ink mt-3 tracking-tight">More than a quote.</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {badges.map(({ Icon, title, text }, i) => (
            <div
              key={i}
              style={{ transitionDelay: visible ? `${i * 120}ms` : '0ms' }}
              className={`bg-white border border-divider rounded-4xl p-6 hover:border-primary/40 transition-all duration-700 ease-out shadow-sm ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <Icon className="h-6 w-6 text-primary mb-3" strokeWidth={1.8} />
              <h3 className="font-display font-medium text-lg text-ink mb-1.5">{title}</h3>
              <p className="text-muted text-sm leading-relaxed">{text}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a
            href="#contact"
            className="magnetic-btn inline-flex items-center gap-2 bg-primary text-white font-semibold px-7 py-3.5 rounded-full shadow-xl shadow-primary/30"
          >
            Book a site visit
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Contact Form
---------------------------------------------------------------- */
function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', zip: '', message: '' })
  const [files, setFiles] = useState([])
  const [status, setStatus] = useState('idle') // idle | sending | sent
  const dropRef = useRef(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    setStatus('sending')
    // Simulated submission — connect to a form service or email API before launch
    setTimeout(() => setStatus('sent'), 1200)
  }

  const handleFiles = (newFiles) => setFiles((prev) => [...prev, ...Array.from(newFiles)].slice(0, 5))

  const contactRows = [
    { Icon: Phone, label: 'Call us', value: COMPANY.phone, href: COMPANY.phoneHref },
    { Icon: Mail, label: 'Email', value: COMPANY.email, href: `mailto:${COMPANY.email}` },
    { Icon: MapPin, label: 'Service area', value: COMPANY.area },
    { Icon: Clock, label: 'Hours', value: COMPANY.hours },
  ]

  return (
    <section id="contact" className="relative py-24 sm:py-32 px-6 sm:px-10 lg:px-16 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary-dark">╱ Contact</span>
            <h2 className="font-display font-medium text-4xl sm:text-5xl md:text-6xl text-ink mt-4 leading-[1.05] tracking-tight">
              Let’s shape
              <span className="block font-serif italic font-medium text-primary-dark">your space.</span>
            </h2>
            <p className="text-muted text-lg mt-6 leading-relaxed max-w-md">
              Tell us a little about your garden or property. We’ll reply within one working day to arrange a site visit.
            </p>

            <div className="mt-10 space-y-4">
              {contactRows.map(({ Icon, label, value, href }) => {
                const Wrapper = href ? 'a' : 'div'
                return (
                  <Wrapper key={label} {...(href ? { href } : {})} className={`flex items-center gap-4 group ${href ? 'lift-on-hover' : ''}`}>
                    <span
                      className={`h-12 w-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center ${
                        href ? 'group-hover:bg-primary transition' : ''
                      }`}
                    >
                      <Icon className={`h-5 w-5 text-primary ${href ? 'group-hover:text-white' : ''}`} />
                    </span>
                    <span>
                      <span className="block font-mono text-[10px] uppercase tracking-widest text-muted">{label}</span>
                      <span className="font-display font-medium text-ink text-lg">{value}</span>
                    </span>
                  </Wrapper>
                )
              })}
            </div>

            <div className="mt-10 p-5 rounded-3xl bg-primary/5 border border-primary/15">
              <p className="font-mono text-[10px] uppercase tracking-widest text-primary-dark mb-2">Your privacy</p>
              <p className="text-sm text-muted leading-relaxed">
                We only use your details to reply to this enquiry. We never share them or use them for third-party marketing.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="bg-surface border border-divider rounded-5xl p-7 sm:p-10 shadow-xl shadow-primary/5">
              {status !== 'sent' ? (
                <>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <Field label="Name" required value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
                    <Field label="Email" type="email" required value={form.email} onChange={(v) => setForm({ ...form, email: v })} />
                    <Field label="Phone" type="tel" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} />
                    <Field label="Postcode" value={form.zip} onChange={(v) => setForm({ ...form, zip: v })} />
                  </div>

                  <div className="mt-5">
                    <label htmlFor="message" className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted mb-2 block">
                      Your project *
                    </label>
                    <textarea
                      id="message"
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      required
                      rows={5}
                      placeholder="e.g. Redesign of a 60 m² back garden with a deck and low-maintenance planting…"
                      className="w-full bg-background border border-divider rounded-2xl px-4 py-3.5 text-ink placeholder-muted/60 focus:border-primary focus:ring-4 focus:ring-primary/15 outline-none transition resize-none font-body"
                    />
                  </div>

                  <div
                    ref={dropRef}
                    onDragOver={(e) => {
                      e.preventDefault()
                      dropRef.current?.classList.add('!border-primary', '!bg-primary/5')
                    }}
                    onDragLeave={() => dropRef.current?.classList.remove('!border-primary', '!bg-primary/5')}
                    onDrop={(e) => {
                      e.preventDefault()
                      dropRef.current?.classList.remove('!border-primary', '!bg-primary/5')
                      handleFiles(e.dataTransfer.files)
                    }}
                    className="mt-5 border-2 border-dashed border-divider rounded-3xl p-6 text-center hover:border-primary/50 transition-colors cursor-pointer"
                  >
                    <input type="file" multiple id="file-up" className="hidden" onChange={(e) => handleFiles(e.target.files)} accept="image/*" />
                    <label htmlFor="file-up" className="cursor-pointer block">
                      <Upload className="h-6 w-6 mx-auto text-primary-dark mb-2" />
                      <p className="font-display font-medium text-ink text-sm">Add photos of your space</p>
                      <p className="text-xs text-muted mt-1">Click or drag files here (up to 5 images)</p>
                      {files.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-2 justify-center">
                          {files.map((f, i) => (
                            <span key={i} className="inline-flex items-center gap-1.5 bg-primary/10 text-primary-dark text-xs px-3 py-1.5 rounded-full font-mono">
                              <CheckCircle2 className="h-3 w-3" />
                              {f.name.length > 22 ? f.name.slice(0, 22) + '…' : f.name}
                            </span>
                          ))}
                        </div>
                      )}
                    </label>
                  </div>

                  <div className="mt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <p className="text-xs text-muted">We reply within one working day. Fields marked * are required.</p>
                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="magnetic-btn inline-flex items-center gap-2 bg-primary text-white font-semibold px-7 py-3.5 rounded-full shadow-lg shadow-primary/30 disabled:opacity-50"
                    >
                      {status === 'sending' ? 'Sending…' : 'Send enquiry'}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </>
              ) : (
                <div className="text-center py-12">
                  <div className="h-16 w-16 mx-auto rounded-full bg-primary/15 flex items-center justify-center mb-6">
                    <CheckCircle2 className="h-8 w-8 text-primary-dark" />
                  </div>
                  <h3 className="font-display font-medium text-2xl text-ink mb-3">Thank you, {form.name.split(' ')[0]}.</h3>
                  <p className="text-muted max-w-md mx-auto">
                    Your enquiry is with our design team. We’ll be in touch within one working day to arrange your site visit.
                  </p>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

function Field({ label, type = 'text', required, value, onChange }) {
  const id = `f-${label.toLowerCase()}`
  return (
    <div>
      <label htmlFor={id} className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted mb-2 block">
        {label} {required && '*'}
      </label>
      <input
        id={id}
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-background border border-divider rounded-2xl px-4 py-3.5 text-ink placeholder-muted/60 focus:border-primary focus:ring-4 focus:ring-primary/15 outline-none transition font-body"
      />
    </div>
  )
}

/* ----------------------------------------------------------------
   Footer
---------------------------------------------------------------- */
function Footer() {
  return (
    <footer className="relative bg-deep text-white rounded-t-6xl mt-12 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-15" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-64 w-[40rem] rounded-full bg-primary/25 blur-3xl" />

      <div className="relative px-6 sm:px-10 lg:px-16 pt-20 pb-10 max-w-7xl mx-auto">
        <div className="border-b border-white/10 pb-12 mb-12">
          <h2 className="font-display font-medium text-5xl sm:text-7xl md:text-8xl leading-[0.92] tracking-tight">
            Gardens that
            <span className="font-serif italic font-medium text-primary-light block">grow with you.</span>
          </h2>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mt-8 gap-6">
            <p className="text-white/50 max-w-md">CityScape — landscape design, build and care across {COMPANY.area}.</p>
            <a
              href="#contact"
              className="magnetic-btn inline-flex items-center gap-2 bg-primary-light text-deep font-semibold px-7 py-3.5 rounded-full self-start sm:self-auto"
            >
              Book a site visit
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="h-9 w-9 rounded-full bg-primary flex items-center justify-center">
                <Trees className="h-5 w-5 text-white" strokeWidth={2} />
              </span>
              <span className="font-display font-semibold text-lg">CityScape</span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              Landscape designers and gardeners creating calm, green spaces for homes and businesses in the city.
            </p>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary-light mb-4">Services</p>
            <ul className="space-y-2.5">
              {SERVICES_FULL.slice(0, 4).map((s) => (
                <li key={s.title}>
                  <a href="#services" className="text-white/65 hover:text-primary-light transition text-sm">{s.title}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary-light mb-4">Company</p>
            <ul className="space-y-2.5">
              <li><a href="#approach" className="text-white/65 hover:text-primary-light transition text-sm">Approach</a></li>
              <li><a href="#process" className="text-white/65 hover:text-primary-light transition text-sm">Process</a></li>
              <li><a href="#contact" className="text-white/65 hover:text-primary-light transition text-sm">Contact</a></li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary-light mb-4">Contact</p>
            <ul className="space-y-2.5">
              <li><a href={COMPANY.phoneHref} className="text-white/65 hover:text-primary-light transition text-sm">{COMPANY.phone}</a></li>
              <li><a href={`mailto:${COMPANY.email}`} className="text-white/65 hover:text-primary-light transition text-sm break-all">{COMPANY.email}</a></li>
              <li className="text-white/65 text-sm">Kuala Lumpur, MY</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping" />
              <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/60">Crews in the field · Booking now</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-white/50 text-xs font-mono">
            <Link to="/privacy" className="hover:text-primary-light transition">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-primary-light transition">Terms</Link>
            <span>© 2026 CityScape</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ----------------------------------------------------------------
   App
---------------------------------------------------------------- */
export default function App() {
  useEffect(() => {
    const t1 = setTimeout(() => ScrollTrigger.refresh(), 200)
    const t2 = setTimeout(() => ScrollTrigger.refresh(), 1000)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [])

  return (
    <div className="relative">
      <div className="noise-overlay" />
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Pillars />
        <Protocol />
        <ServicesGrid />
        <TrustSignals />
        <ContactForm />
      </main>
      <Footer />
    </div>
  )
}
