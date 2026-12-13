import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import objectLogo from '../assets/icons/object.webp'
import arrowDown from '../assets/icons/sec2/arrow-down.svg'
import arrowDropDown from '../assets/icons/sec2/icon-arrow-drop-down.svg'
import addPhotoIcon from '../assets/icons/sec2/icon-add-photo.svg'
import addVideoIcon from '../assets/icons/sec2/icon-add-video.svg'
import iphoneFrame from '../assets/icons/sec2/iphone-frame.webp'
import statusLeft from '../assets/icons/sec2/status-left.svg'
import statusRight from '../assets/icons/sec2/status-right.svg'
import FitScale from './FitScale'

gsap.registerPlugin(ScrollTrigger)

const BARS = [
  { month: 'Jan', height: 147.297, color: '#191c19' },
  { month: 'Feb', height: 91.685, color: '#191c19' },
  { month: 'Mar', height: 147.297, color: '#191c19' },
  { month: 'Apr', height: 199.903, color: '#333333' },
  { month: 'May', height: 91.685, color: '#333333' },
  { month: 'Jun', height: 147.297, color: '#333333' },
]

export default function FeatureWays() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set('[data-reveal-head]', { autoAlpha: 0, y: 28 })

      const headTl = gsap.timeline({
        scrollTrigger: { trigger: '[data-head]', start: 'top 80%', once: true },
      })
      headTl.to('[data-reveal-head]', {
        autoAlpha: 1,
        y: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
      })

      const mm = gsap.matchMedia()

      // Desktop (>= 1024px): all 3 cards sit side-by-side in the staggered Figma canvas.
      mm.add('(min-width: 1024px)', () => {
        gsap.set('[data-cards-desktop] [data-card]', { autoAlpha: 0, y: 56 })
        gsap.set('[data-cards-desktop] [data-bar]', { scaleY: 0, transformOrigin: 'bottom center' })
        gsap.set('[data-cards-desktop] [data-phone]', { autoAlpha: 0, y: 40 })

        gsap.to('[data-cards-desktop] [data-card]', {
          autoAlpha: 1,
          y: 0,
          duration: 1,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: { trigger: '[data-cards-desktop]', start: 'top 82%', once: true },
        })

        gsap.to('[data-cards-desktop] [data-bar]', {
          scaleY: 1,
          duration: 1,
          stagger: 0.07,
          ease: 'power3.out',
          scrollTrigger: { trigger: '[data-cards-desktop]', start: 'top 78%', once: true },
          delay: 0.35,
        })

        gsap.to('[data-cards-desktop] [data-phone]', {
          autoAlpha: 1,
          y: 0,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: '[data-cards-desktop]', start: 'top 78%', once: true },
          delay: 0.3,
        })
      })

      // Mobile/tablet (< 1024px): cards stack vertically / 2-col grid, so each card and its
      // internal illustration triggers when that specific card enters the viewport.
      mm.add('(max-width: 1023px)', () => {
        const mobileCards = gsap.utils.toArray<HTMLElement>('[data-cards-mobile] [data-card]')
        gsap.set(mobileCards, { autoAlpha: 0, y: 44 })
        gsap.set('[data-cards-mobile] [data-bar]', { scaleY: 0, transformOrigin: 'bottom center' })
        gsap.set('[data-cards-mobile] [data-phone]', { autoAlpha: 0, y: 36 })

        mobileCards.forEach((card) => {
          gsap.to(card, {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: { trigger: card, start: 'top 88%', once: true },
          })
        })

        if (mobileCards[0]) {
          gsap.to('[data-cards-mobile] [data-bar]', {
            scaleY: 1,
            duration: 0.95,
            stagger: 0.07,
            ease: 'power3.out',
            delay: 0.2,
            scrollTrigger: { trigger: mobileCards[0], start: 'top 85%', once: true },
          })
        }

        if (mobileCards[2]) {
          gsap.to('[data-cards-mobile] [data-phone]', {
            autoAlpha: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            delay: 0.2,
            scrollTrigger: { trigger: mobileCards[2], start: 'top 85%', once: true },
          })
        }
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="product" ref={sectionRef} className="relative w-full bg-[#f7f6f4]">
      <div className="mx-auto w-full max-w-[1440px]">
        {/* Heading block — Figma 14:7990 at page (460,1088), 520×156. */}
        <div
          data-head
          className="mx-auto flex w-[520px] max-w-[calc(100%-32px)] flex-col items-center gap-[18px] pt-[72px] text-center sm:max-w-[calc(100%-40px)] sm:gap-[21px] sm:pt-[96px] lg:pt-[111px]"
        >
          <p
            data-reveal-head
            className="w-full font-satoshi text-[15px] leading-[1.5] tracking-[-0.27px] text-[#4c4e4a] sm:text-[18px]"
          >
            ONE AGENT. THREE WAYS IN.
          </p>
          <h2
            data-reveal-head
            className="w-full font-satoshi text-[clamp(28px,5vw,46px)] leading-[1.18] tracking-[-0.043em] text-[#191c19]"
          >
            Same financial picture.
            <br />
            Wherever you work.
          </h2>
        </div>

        {/* Mobile / Tablet cards (< 1024px): 1-col stack on phones, matched-scale 2-col grid on tablets */}
        <div
          data-cards-mobile
          className="mx-auto mt-[48px] flex w-full max-w-[824px] flex-col items-center gap-6 px-4 sm:mt-[72px] sm:px-6 md:grid md:grid-cols-2 md:justify-items-center lg:hidden"
        >
          <div data-card className="w-full max-w-[380px]">
            <FitScale width={380} height={451}>
              <GlimpseCard />
            </FitScale>
          </div>
          <div data-card className="w-full max-w-[380px]">
            <FitScale width={380} height={451}>
              <ChatCard />
            </FitScale>
          </div>
          <div data-card className="w-full max-w-[380px] md:col-span-2 md:w-[calc((100%-24px)/2)] md:justify-self-center">
            <FitScale width={380} height={451}>
              <PhoneCard />
            </FitScale>
          </div>
        </div>

        {/* Desktop staggered cards (>= 1024px) — Figma 14:7996 at page (98,1363), 1236×599.
            Proportionally scaled on 1024px–1284px laptops so Card 3 never clips off-screen,
            and 1:1 exact Figma coordinates at 1440px+. */}
        <div
          data-cards-desktop
          className="mx-auto mt-[96px] hidden w-[calc(100%-48px)] max-w-[1236px] lg:block xl:mt-[119px] min-[1440px]:ml-[98px] min-[1440px]:mr-0 min-[1440px]:w-[1236px]"
        >
          <FitScale width={1236} height={599}>
            <div className="relative h-[599px] w-[1236px]">
              <div data-card className="absolute left-0 top-[148px] w-[380px]">
                <GlimpseCard />
              </div>
              <div data-card className="absolute left-[428px] top-[70px] w-[380px]">
                <ChatCard />
              </div>
              <div data-card className="absolute left-[856px] top-0 w-[380px]">
                <PhoneCard />
              </div>
            </div>
          </FitScale>
        </div>
      </div>
    </section>
  )
}

function GlimpseCard() {
  return (
    <div
      className="relative h-[451px] w-[380px] overflow-hidden bg-white"
    >
      <div className="absolute left-[46px] top-[29px] flex w-[296px] flex-col gap-[16px]">
        <h3 className="font-recoleta text-[32px] leading-[1.15] tracking-[-0.64px] text-[#191c19]">
          Your finances, at a glance
        </h3>
        <p className="font-satoshi text-[15px] leading-[1.34] tracking-[-0.045px] text-[#73776f]">
          Your balances, forecast, invoices, and alerts in one calm workspace.
        </p>
      </div>

      {/* Graph — Figma 14:7998 at card (48,203), 284×247.97, columns bottom-aligned. */}
      <div className="absolute left-1/2 top-[203px] flex -translate-x-1/2 items-end gap-[16px]">
        {BARS.map((bar) => (
          <div key={bar.month} className="flex w-[34px] flex-col items-center">
            <div
              data-bar
              className="w-full bg-[#333] will-change-transform"
              style={{ height: `${bar.height}px` }}
            />
            <span
              className="mt-[12.07px] block w-full text-center font-satoshi text-[14px] leading-[1.7] tracking-[-0.3px]"
              style={{ color: bar.color }}
            >
              {bar.month}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function ChatCard() {
  return (
    <div
      className="relative h-[451px] w-[380px] overflow-hidden bg-white"
    >
      <div className="absolute left-[20px] top-[25px] flex w-[339px] flex-col gap-[16px]">
        <h3 className="font-recoleta text-[32px] leading-[1.15] tracking-[-0.64px] text-[#191c19]">
          Ask. Understand. Decide.
        </h3>
        <p className="font-satoshi text-[15px] leading-[1.34] tracking-[-0.045px] text-[#73776f]">
          Get clear answers and actionable financial insights.
        </p>
      </div>

      {/* Chat composer mock — Figma 14:8021 at card (21,175), 336×257, p-18. */}
      <div className="absolute left-[21px] top-[175px] flex h-[257px] w-[336px] flex-col gap-[16px] bg-white p-[18px]">
        <div className="flex flex-col gap-[15px]">
          <div className="flex flex-col gap-[14px]">
            <div className="flex w-[300px] items-start justify-between">
              <span className="font-satoshi text-[16px] font-medium leading-[1.7] text-[#4d4d4d]">
                CashPilot Ai
              </span>
              <span className="flex h-[28px] items-center gap-[8px] rounded-[3px] bg-[#f5f6f4] px-[8px] py-[6px]">
                <img src={arrowDropDown} alt="" decoding="async" className="h-4 w-4" />
                <span className="font-satoshi text-[12px] leading-[14px] tracking-[-0.4px] text-[#98a2b3]">
                  Choose
                </span>
              </span>
            </div>

            <div className="flex items-center gap-[16px]">
              <span className="font-satoshi text-[12px] leading-[1.7] text-[#02140d]">Media</span>
              <span className="flex items-center gap-[8px]">
                <span className="flex h-[28px] items-center gap-[8px] rounded-[3px] bg-[#f5f6f4] px-[8px] py-[6px]">
                  <img src={addPhotoIcon} alt="" decoding="async" className="h-4 w-4" />
                  <span className="font-satoshi text-[12px] leading-[14px] tracking-[-0.4px] text-[#98a2b3]">
                    Add photo
                  </span>
                </span>
                <span className="flex h-[28px] items-center gap-[8px] rounded-[3px] bg-[#f5f6f4] px-[8px] py-[6px]">
                  <img src={addVideoIcon} alt="" decoding="async" className="h-4 w-4" />
                  <span className="font-satoshi text-[12px] leading-[14px] tracking-[-0.4px] text-[#98a2b3]">
                    Add video
                  </span>
                </span>
              </span>
            </div>
          </div>

          <div className="relative h-[68px] w-[300px] overflow-hidden rounded-[4px] border-[0.5px] border-solid border-[#dbdcda]">
            <p className="absolute left-[16.5px] top-[28.5px] whitespace-nowrap font-satoshi mini [--fs:10px] font-light leading-[1.45] text-[#98a2b3]">
              Make sense of my numbers.
            </p>
          </div>
        </div>

        <button
          type="button"
          className="flex h-[52px] w-[300px] cursor-pointer items-center justify-center rounded-[4px] bg-[#333] px-[24px] py-[12px] transition-colors hover:bg-[#222]"
        >
          <span className="font-satoshi text-[16px] leading-[1.7] text-white">Ask Our Chatbot</span>
        </button>
      </div>
    </div>
  )
}

function PhoneCard() {
  return (
    <div
      className="relative h-[451px] w-[380px] overflow-hidden bg-[#cbfc58]"
    >
      <div className="absolute left-[30px] top-[19px] flex w-[321px] flex-col gap-[16px]">
        <h3 className="font-recoleta text-[32px] leading-[1.15] tracking-[-0.64px] text-[#191c19]">
          Your finances on the go
        </h3>
        <p className="font-satoshi text-[15px] leading-[1.32] tracking-[-0.045px] text-[#50564a]">
          Check cash flow and review actions from Telegram.
        </p>
      </div>

      {/* iPhone mock — Figma 14:8049 at card (59,181), 262.66×537 (clipped at card bottom). */}
      <div data-phone className="absolute left-[59px] top-[181px] h-[537px] w-[262.663px] will-change-transform">
        <div className="absolute left-[11.573px] top-[10.416px] h-[270.815px] w-[239.567px] overflow-hidden rounded-t-[30.091px] bg-[#f9faf7]">
          {/* Status bar + header row */}
          <img
            src={statusLeft}
            alt=""
            decoding="async"
            className="absolute left-[23.146px] top-[13.888px] h-[9.44px] w-[23.203px]"
          />
          <img
            src={statusRight}
            alt=""
            decoding="async"
            className="absolute left-[163.24px] top-[14.016px] h-[9.184px] w-[53.996px]"
          />

          <div className="absolute left-[12.73px] top-[37.03px] size-[20.832px] rotate-90">
            <img src={arrowDown} alt="" decoding="async" className="size-full" />
          </div>

          <div className="absolute left-[43.978px] top-[35.877px] flex items-center gap-[6.944px]">
            <span className="flex h-[19.509px] w-[19.67px] items-center justify-center rounded-[5.532px] bg-[#cbfc58] px-[2.459px] py-[4.918px]">
              <img src={objectLogo} alt="" width={61} height={40} decoding="async" className="w-full" />
            </span>
            <span className="whitespace-nowrap font-recoleta text-[13.888px] leading-[1.7] text-black">
              Cashpilot Assistant
            </span>
          </div>

          {/* Conversation */}
          <div className="absolute left-[2.314px] top-[67.125px] h-[203.69px] w-[234.938px] overflow-hidden bg-[#f1f1ef]">
            <div className="absolute left-1/2 top-[21.989px] flex h-[28.933px] w-[153.346px] -translate-x-1/2 items-center justify-center rounded-[5.787px] bg-[#333]">
              <span className="whitespace-nowrap text-center font-satoshi mini [--fs:9.403px] [--o:50%_0] leading-[1.2] tracking-[-1.157px] text-white">
                Show me my overdue invoices
              </span>
            </div>

            <div className="absolute left-1/2 top-[65.968px] h-[76.384px] w-[207.864px] -translate-x-1/2 rounded-[8.765px] bg-white">
              <p className="absolute left-[7.51px] top-[11.27px] w-[772px] font-satoshi mini [--fs:8.139px] font-medium leading-[1.7] tracking-[-1.002px] text-[#333]">
                You have 3 overdue invoices totaling $3,321.59.
                <span className="mt-[2px] block">
                  <span className="inline-block w-[48.8px]">•</span>
                  INV-1042 &ndash; $1,458.89 (12 days)
                </span>
                <span className="block">
                  <span className="inline-block w-[48.8px]">•</span>
                  INV-1076 &ndash; $1,215.07 (8 days)
                </span>
                <span className="block">
                  <span className="inline-block w-[48.8px]">•</span>
                  INV-1091 &ndash; $647.63 (5 days)
                </span>
              </p>
            </div>

            <div className="absolute left-1/2 top-[153.006px] flex -translate-x-1/2 gap-[12.549px]">
              <span className="flex h-[23.549px] w-[97.885px] items-center justify-center rounded-[3.765px] bg-[#3c88d5]">
                <span className="whitespace-nowrap font-satoshi mini [--fs:9.412px] [--o:50%_0] leading-[1.2] tracking-[-1.506px] text-white">
                  Prepare reminders
                </span>
              </span>
              <span className="flex h-[23.549px] w-[97.885px] items-center justify-center rounded-[3.765px] bg-white">
                <span className="whitespace-nowrap font-satoshi mini [--fs:9.412px] [--o:50%_0] leading-[1.2] tracking-[-1.506px] text-[#191c19]">
                  View Invoices
                </span>
              </span>
            </div>
          </div>
        </div>

        <img
          src={iphoneFrame}
          alt=""
          width={540}
          height={1104}
          decoding="async"
          className="pointer-events-none absolute left-0 top-[2px] h-[537px] w-[262.663px] object-cover"
        />
      </div>
    </div>
  )
}
