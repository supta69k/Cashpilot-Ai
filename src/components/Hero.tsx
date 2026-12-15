import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import chevronRight from '../assets/icons/chevron-right.svg'
import objectLogo from '../assets/icons/object.webp'
import Dashboard from './Dashboard'
import FitScale from './FitScale'
import { getLenis, scrollToSection } from '../lib/scroll'

const NAV_LINKS = [
  { label: 'Product', left: 0, href: '#product' },
  { label: 'How it works', left: 83, href: '#how-it-works' },
  { label: 'AI copilot', left: 199, href: '#ai-copilot' },
  { label: 'FAQ', left: 291, href: '#faq' },
]

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const navRef = useRef<HTMLElement>(null)
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const descRef = useRef<HTMLParagraphElement>(null)
  const actionsRef = useRef<HTMLDivElement>(null)
  const taglineRef = useRef<HTMLParagraphElement>(null)
  const dashboardRef = useRef<HTMLDivElement>(null)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    // gsap.context scoped to the section; autoAlpha handles visibility too.
    // set() first, then animate to visible — revert() on unmount restores cleanly.
    const ctx = gsap.context(() => {
      gsap.set(navRef.current, { autoAlpha: 0, y: -12 })
      gsap.set(headlineRef.current, { autoAlpha: 0, y: 24 })
      gsap.set(descRef.current, { autoAlpha: 0, y: 20 })
      gsap.set(actionsRef.current, { autoAlpha: 0, y: 20 })
      gsap.set(taglineRef.current, { autoAlpha: 0, y: 16 })
      gsap.set(dashboardRef.current, { autoAlpha: 0, y: 48 })

      const tl = gsap.timeline({ defaults: { ease: 'power3.out', force3D: true } })

      tl.to(navRef.current, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power2.out' }, 0)
        .to(headlineRef.current, { autoAlpha: 1, y: 0, duration: 1 }, 0.15)
        .to(descRef.current, { autoAlpha: 1, y: 0, duration: 0.8 }, 0.45)
        .to(actionsRef.current, { autoAlpha: 1, y: 0, duration: 0.7 }, 0.6)
        .to(taglineRef.current, { autoAlpha: 1, y: 0, duration: 0.6 }, 0.8)
        .to(
          dashboardRef.current,
          { autoAlpha: 1, y: 0, duration: 1.1, ease: 'power2.out' },
          0.55
        )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    const lenis = getLenis()
    if (!menuOpen) {
      lenis?.start()
      return
    }

    lenis?.stop()
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize, { passive: true })
    return () => {
      lenis?.start()
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
    }
  }, [menuOpen])

  return (
    <section ref={sectionRef} className="relative w-full bg-[#f7f6f4]">
      {/* Inset rounded image card — Figma: 1413×964 at page (14,13), so 14px left / 13px right+top.
          Below lg the card flows naturally with copy height while the mobile dashboard bleeds past
          the bottom edge by a fixed amount and is cropped by overflow-hidden — matching the desktop
          composition (desktop shows 336 of 676px) consistently on every phone and tablet width. */}
      <div className="relative mx-2.5 mt-2.5 h-auto overflow-hidden rounded-2xl sm:ml-[14px] sm:mr-[13px] sm:mt-[13px] lg:h-[964px]">
        <img
          src="/hero-bg.webp"
          srcSet="/hero-bg-960.webp 960w, /hero-bg.webp 1536w"
          sizes="100vw"
          width={1536}
          height={1024}
          alt=""
          fetchPriority="high"
          decoding="sync"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/15" />

        {/* Navigation — Figma node 14:7977, 96px tall, content inset 106/107px on 1413px card. */}
        <nav
          ref={navRef}
          aria-label="Primary"
          className="absolute inset-x-0 top-0 z-30"
        >
          <div className="relative mx-auto flex h-[68px] w-full max-w-[1413px] items-center justify-between px-4 sm:h-[76px] sm:px-6 lg:h-[96px] lg:px-10 xl:pl-[106px] xl:pr-[107px]">
            <a href="#" className="flex items-center gap-[9px]">
              <span className="flex h-8 w-8 items-center justify-center rounded-[9px] bg-[#cbfc58] px-1 py-2">
                <img src={objectLogo} alt="" width={61} height={40} decoding="async" className="h-full w-full object-contain" />
              </span>
              <span className="whitespace-nowrap font-satoshi text-[19px] leading-none text-white sm:text-[20px] lg:text-[23px]">
                CashPilot AI
              </span>
            </a>

            {/* Page links — block center sits 22px left of card center in Figma. */}
            <div className="absolute left-1/2 top-1/2 hidden h-[21px] w-[318px] -translate-x-1/2 -translate-y-1/2 font-satoshi text-[14px] leading-[1.5] text-white [text-shadow:0px_1px_3px_rgba(3,10,26,0.8)] lg:block xl:left-[calc(50%-22px)]">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="absolute top-0 whitespace-nowrap transition-opacity hover:opacity-70"
                  style={{ left: `${link.left}px` }}
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Desktop actions — exact Figma placement. */}
            <div className="relative hidden h-[52px] w-[212px] lg:block">
              <a
                href="#get-started"
                className="absolute left-0 top-[15.5px] font-satoshi text-[14px] font-medium leading-[1.5] text-[#191c19] transition-opacity hover:opacity-70"
              >
                Log in
              </a>
              <button
                type="button"
                onClick={() => scrollToSection('#get-started')}
                className="absolute left-[63px] top-0 flex h-[52px] cursor-pointer items-center justify-center gap-[10px] rounded-[10px] bg-[#cbfc58] px-5 py-[14px] transition-colors hover:bg-[#b8e845]"
              >
                <span className="font-satoshi text-[16px] leading-[1.7] text-black">Get started</span>
                <img src={chevronRight} alt="" decoding="async" className="h-4 w-4" />
              </button>
            </div>

            {/* Compact actions — below lg. */}
            <div className="flex items-center gap-2 lg:hidden">
              <a href="#get-started" className="hidden px-2 font-satoshi text-[14px] font-medium text-white sm:block">
                Log in
              </a>
              <button
                type="button"
                onClick={() => scrollToSection('#get-started')}
                className="hidden h-[42px] cursor-pointer items-center gap-2 rounded-[10px] bg-[#cbfc58] px-4 sm:flex"
              >
                <span className="whitespace-nowrap font-satoshi text-[14px] leading-[1.7] text-black">
                  Get started
                </span>
                <img src={chevronRight} alt="" decoding="async" className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={menuOpen}
                aria-controls="mobile-nav-menu"
                onClick={() => setMenuOpen((open) => !open)}
                className="flex size-[42px] cursor-pointer flex-col items-center justify-center gap-[5px] rounded-[10px] border border-white/25 bg-white/10 backdrop-blur-sm"
              >
                <span
                  className={`h-px w-[18px] bg-white transition-transform ${menuOpen ? 'translate-y-[6px] rotate-45' : ''}`}
                />
                <span className={`h-px w-[18px] bg-white transition-opacity ${menuOpen ? 'opacity-0' : ''}`} />
                <span
                  className={`h-px w-[18px] bg-white transition-transform ${menuOpen ? '-translate-y-[6px] -rotate-45' : ''}`}
                />
              </button>
            </div>
          </div>
        </nav>

        {/* Mobile menu panel */}
        {menuOpen && (
          <div
            id="mobile-nav-menu"
            className="absolute inset-x-4 top-[76px] z-40 rounded-2xl bg-[#f7f6f4] p-2 shadow-2xl sm:top-[84px] lg:hidden"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => {
                  getLenis()?.start()
                  setMenuOpen(false)
                }}
                className="block rounded-xl px-4 py-3 font-satoshi text-[16px] text-[#191c19] hover:bg-black/5"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#get-started"
              onClick={() => {
                getLenis()?.start()
                setMenuOpen(false)
              }}
              className="block rounded-xl px-4 py-3 font-satoshi text-[16px] font-medium text-[#191c19] hover:bg-black/5"
            >
              Log in
            </a>
          </div>
        )}

        {/* Hero content — headline top at y=211 inside the card (Figma 14:7970 at y=155 + 56). */}
        <div className="relative z-10 flex flex-col items-center px-6 pt-[128px] sm:px-6 sm:pt-[132px] lg:px-8 lg:pt-[211px]">
          <h1
            ref={headlineRef}
            className="max-w-[658px] text-center font-recoleta text-[clamp(30px,7.5vw,66px)] font-medium leading-[1.08] text-white"
          >
            <span className="block">Know your cash.</span>
            <span className="block text-[rgba(255,255,255,0.85)]">Plan your next move.</span>
          </h1>

          <p
            ref={descRef}
            className="mt-[22px] max-w-[300px] text-center font-satoshi text-[16px] leading-[1.55] tracking-[-0.2px] text-white/90 sm:mt-[24px] sm:max-w-[787px] sm:text-[clamp(15px,2vw,18px)] sm:leading-[1.5] sm:tracking-[-0.27px] sm:text-white"
          >
            {/* Phones get one short line; the full copy returns from sm up. */}
            <span className="sm:hidden">See what&rsquo;s coming and act with confidence.</span>
            <span className="hidden sm:inline">
              See what&rsquo;s coming, understand what needs attention, and act with confidence.
              Your dashboard, AI chat, and Telegram&mdash;all working from the same financial picture.
            </span>
          </p>

          <div
            ref={actionsRef}
            className="mt-[32px] flex w-auto flex-row items-center justify-center gap-2.5 sm:mt-[24px] sm:gap-[18.5px]"
          >
            {/* Primary CTA */}
            <button
              type="button"
              onClick={() => scrollToSection('#dashboard-preview', -40)}
              className="flex h-[44px] w-auto cursor-pointer items-center justify-center gap-[6px] rounded-[10px] bg-[#cbfc58] px-4 transition-colors hover:bg-[#b8e845] sm:h-[52px] sm:gap-[10px] sm:px-5"
            >
              <span className="whitespace-nowrap font-satoshi text-[15px] leading-[1.7] text-black sm:text-[16px]">
                <span className="sm:hidden">Explore</span>
                <span className="hidden sm:inline">Explore the dashboard</span>
              </span>
              <img src={chevronRight} alt="" decoding="async" className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </button>

            {/* Secondary CTA */}
            <button
              type="button"
              onClick={() => scrollToSection('#how-it-works')}
              className="flex h-[44px] w-auto cursor-pointer items-center justify-center rounded-[10px] border border-[rgba(255,255,255,0.46)] bg-[rgba(255,255,255,0.22)] px-4 transition-colors hover:bg-[rgba(255,255,255,0.3)] sm:h-[50px] sm:w-[190px] sm:px-0"
            >
              <span className="whitespace-nowrap font-satoshi text-[15px] leading-[1.7] text-[#fcfdfb] sm:text-[16px]">
                <span className="hidden sm:inline">See </span>
                <span className="sm:hidden">H</span>
                <span className="hidden sm:inline">h</span>ow it works
              </span>
            </button>
          </div>

          <p
            ref={taglineRef}
            className="mt-[20px] hidden text-center font-satoshi text-[12px] leading-[1.5] text-[#201e34] sm:mt-[24px] sm:block"
          >
            Clear forecasts · Actionable alerts · You approve the next step
          </p>
        </div>

        {/* Dashboard mockup — responsive native preview on mobile/tablet (in flow, bleeding
            smoothly off the bottom edge), exact 1200px Figma layout absolutely placed on desktop */}
        <div
          id="dashboard-preview"
          className="relative z-20 -mb-[52px] mt-[72px] sm:-mb-[68px] sm:mt-10 lg:absolute lg:inset-x-0 lg:top-[628px] lg:mb-0 lg:mt-0"
        >
          <div className="mx-auto w-full max-w-[calc(100%-16px)] min-[390px]:max-w-[calc(100%-24px)] sm:max-w-[calc(100%-40px)] lg:max-w-[min(1200px,calc(100%-48px))]">
            <div ref={dashboardRef}>
              {/* Desktop view (>= 1024px): Uses FitScale for exact 1200px Figma layout */}
              <div className="hidden lg:block">
                <FitScale width={1200} height={676}>
                  <Dashboard />
                </FitScale>
              </div>

              {/* Mobile / Tablet view (< 1024px): Fully responsive native dashboard that fits 100% of the screen */}
              <div className="block lg:hidden">
                <Dashboard isMobile />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
