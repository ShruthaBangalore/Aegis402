import { useEffect, useRef, useState } from 'react'
import './App.css'

const fullLogo = new URL('../Metadata/Aegis402OfficialFullLogo.jpg', import.meta.url).href
const shieldIcon = new URL('../Metadata/Aegis402smallIcon.jpg', import.meta.url).href

const pieceOffsets = [
  [-1, -1],
  [1, -1],
  [-1, 1],
  [1, 1],
]

const segmentCenters = [
  [0.37, 0.32],
  [0.63, 0.32],
  [0.37, 0.605],
  [0.63, 0.605],
]

const pieceClipPaths = [
  'M.24 .14 H.5 C.46 .20 .55 .23 .51 .29 C.47 .34 .56 .39 .5 .44 C.48 .47 .52 .48 .5 .5 C.47 .55 .43 .46 .39 .5 C.34 .54 .29 .47 .24 .5 Z',
  'M.5 .14 H.76 V.5 H.62 C.57 .46 .53 .53 .5 .5 C.52 .48 .48 .47 .5 .44 C.56 .39 .47 .34 .51 .29 C.55 .23 .46 .20 .5 .14 Z',
  'M.24 .5 H.39 C.43 .46 .47 .55 .5 .5 C.54 .52 .47 .56 .52 .6 C.57 .64 .45 .67 .5 .71 H.24 Z',
  'M.5 .5 C.53 .53 .57 .46 .62 .5 H.76 V.71 H.5 C.45 .67 .57 .64 .52 .6 C.47 .56 .54 .52 .5 .5 Z',
]

const pieceEdgePaths = [
  ['M50 14 C46 20 55 23 51 29 C47 34 56 39 50 44 C48 47 52 48 50 50', 'M50 50 C47 55 43 46 39 50 C34 54 29 47 24 50'],
  ['M50 14 C55 20 46 23 51 29 C56 34 47 39 50 44 C52 47 48 48 50 50', 'M50 50 C53 53 57 46 62 50 C67 55 71 47 76 50'],
  ['M24 50 C29 47 34 54 39 50 C43 46 47 55 50 50', 'M50 50 C54 52 47 56 52 60 C57 64 45 67 50 71'],
  ['M50 50 C53 53 57 46 62 50 C67 55 71 47 76 50', 'M50 71 C45 67 57 64 52 60 C47 56 54 52 50 50'],
]

function springPulse(progress) {
  return Math.sin(progress * Math.PI * 4) * Math.exp(-4.5 * progress)
}

const pillars = [
  {
    number: '01',
    name: 'HTTP 402 escrow lock',
    description:
      'A payment challenge puts funds into LOCKED escrow. Value never moves on a raw upfront transfer.',
    signal: 'FUNDS / LOCKED',
  },
  {
    number: '02',
    name: 'Zero-trust middle-man',
    description:
      'A neutral guardrail sits between the buyer agent and the seller or service provider.',
    signal: 'POSITION / NEUTRAL',
  },
  {
    number: '03',
    name: 'Automated verification',
    description:
      'Delivery and execution proof are checked before the escrow releases value.',
    signal: 'PROOF / REQUIRED',
  },
  {
    number: '04',
    name: 'Atomic settlement or refund',
    description:
      'A verified success settles. A failure or dispute returns funds—one atomic outcome.',
    signal: 'OUTCOME / ATOMIC',
  },
]

function BrandMark({ className = '' }) {
  const [unavailable, setUnavailable] = useState(false)

  if (unavailable) {
    return <span className={`brand-mark-fallback ${className}`} aria-hidden="true">A</span>
  }

  return (
    <img
      className={`brand-mark ${className}`}
      src={shieldIcon}
      alt=""
      onError={() => setUnavailable(true)}
    />
  )
}

function Header() {
  return (
    <header className="site-header">
      <a className="wordmark" href="/" aria-label="Aegis402 home">
        <BrandMark />
        <span>AEGIS<span className="wordmark-number">402</span></span>
      </a>
      <nav className="main-nav" aria-label="Main navigation">
        <a href="#protocol">Protocol</a>
        <a href="#principles">Principles</a>
        <a className="nav-cta" href="/demo">
          <span>Open demo</span><span aria-hidden="true">↗</span>
        </a>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="intro" aria-labelledby="intro-title">
      <div className="intro-grid">
        <div className="intro-copy">
          <div className="eyebrow"><span className="status-dot" /> PAYMENT PROTOCOL / 402</div>
          <h1 id="intro-title">Value moves<br />when <span>proof does.</span></h1>
          <p>
            A neutral settlement layer for autonomous commerce.
            Funds stay guarded until the work is verified.
          </p>
          <a className="text-link" href="#protocol">
            Explore the protocol <span aria-hidden="true">↓</span>
          </a>
        </div>
        <div className="orbital-figure" aria-hidden="true">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit orbit-three" />
          <div className="orbit-core"><BrandMark /></div>
          <span className="orbit-label orbit-label-top">TRUST BOUNDARY / 01</span>
          <span className="orbit-label orbit-label-bottom">AGENT ↔ SERVICE</span>
          <span className="orbit-coordinate">37° 46' 49.3" N<br />122° 25' 09.6" W</span>
        </div>
      </div>
      <div className="intro-foot">
        <span>BUILT FOR MACHINE-TO-MACHINE COMMERCE</span>
        <span>SCROLL TO TRACE THE SETTLEMENT <span aria-hidden="true">↓</span></span>
      </div>
    </section>
  )
}

function useStoryProgress(stageRef) {
  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return undefined

    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const bounds = stage.getBoundingClientRect()
        const scrollable = Math.max(bounds.height - window.innerHeight, 1)
        const progress = Math.min(1, Math.max(0, -bounds.top / scrollable))
        const phase =
          progress < 0.18 ? 'impact'
            : progress < 0.32 ? 'rubble'
              : progress < 0.48 ? 'emerge'
                : progress < 0.77 ? 'split'
                  : progress < 0.94 ? 'reassemble'
                    : 'final'

        stage.style.setProperty('--progress', progress.toFixed(4))
        stage.dataset.phase = phase

        const meteor = stage.querySelector('.meteor')
        if (meteor) {
          const travel = Math.min(1, progress / 0.18)
          meteor.style.opacity = String(Math.max(0, 1 - Math.max(0, (progress - 0.12) / 0.09)))
          meteor.style.transform =
            `translate3d(${(1 - travel) * 55 - travel * 37}vw, ${(1 - travel) * -60 + travel * 43}vh, 0) rotate(-35deg)`
        }

        const smoke = stage.querySelector('.smoke-cloud')
        if (smoke) {
          const fadeIn = Math.min(1, Math.max(0, (progress - 0.15) / 0.11))
          const fadeOut = Math.min(1, Math.max(0, (0.53 - progress) / 0.18))
          smoke.style.opacity = String(fadeIn * fadeOut * 0.85)
        }

        const camera = stage.querySelector('.camera-plane')
        if (camera) {
          const pan = Math.min(1, Math.max(0, (progress - 0.22) / 0.26))
          const impact = Math.max(0, 1 - Math.abs(progress - 0.155) / 0.045)
          const shakeX = Math.sin(progress * 900) * impact * 8
          const shakeY = Math.cos(progress * 740) * impact * 6
          camera.style.transform =
            `translate3d(calc(${pan * -3}vw + ${shakeX}px), calc(${pan * -5}vh + ${shakeY}px), 0) scale(${1 + pan * 0.12})`
          const ground = stage.querySelector('.impact-ground')
          if (ground) {
            ground.style.opacity = String(impact * 0.95)
            ground.style.transform = `translate(-50%, -50%) scale(${0.72 + impact * 0.72})`
          }
        }

        const shield = stage.querySelector('.shield-parts')
        if (shield) {
          const reveal = Math.min(1, Math.max(0, (progress - 0.3) / 0.18)) *
            Math.min(1, Math.max(0, (0.96 - progress) / 0.025))
          shield.style.opacity = String(reveal)
          shield.style.transform =
            `translate3d(-50%, ${-53 + (1 - reveal) * 4}%, 0) scale(${0.88 + reveal * 0.12})`
        }

        const lockup = stage.querySelector('.final-lockup')
        const cta = stage.querySelector('.stage-cta')
        const finalReveal = Math.min(1, Math.max(0, (progress - 0.96) / 0.04))
        if (lockup) {
          lockup.style.opacity = String(finalReveal)
          lockup.style.transform =
            `translate3d(-50%, ${-45 + (1 - finalReveal) * 4}%, 0) scale(${0.96 + finalReveal * 0.04})`
        }
        if (cta) {
          cta.style.opacity = String(finalReveal)
          cta.style.transform = `translate3d(-50%, ${(1 - finalReveal) * 12}px, 0)`
          cta.style.pointerEvents = finalReveal > 0.9 ? 'auto' : 'none'
        }

        const focusStart = 0.49
        const focusDuration = 0.07
        const focusIndex = phase === 'split'
          ? Math.min(3, Math.floor((progress - focusStart) / focusDuration))
          : -1
        stage.dataset.focus = String(focusIndex)

        stage.querySelectorAll('[data-pillar]').forEach((card, index) => {
          const start = focusStart + index * focusDuration - 0.01
          const end = focusStart + (index + 1) * focusDuration + 0.01
          const fadeIn = Math.min(1, Math.max(0, (progress - start) / 0.01))
          const fadeOut = Math.min(1, Math.max(0, (end - progress) / 0.01))
          const reveal = phase === 'split' && index === focusIndex ? fadeIn * fadeOut : 0
          card.style.setProperty('--card-reveal', String(reveal))
          card.dataset.active = String(index === focusIndex && reveal > 0.35)
        })

        let connectionRipple = 0
        stage.querySelectorAll('[data-piece]').forEach((piece, index) => {
          const joinAt = 0.78 + index * 0.035
          const join = Math.min(1, Math.max(0, (progress - joinAt) / 0.05))
          piece.dataset.joining = String(join > 0 && join < 1)
          piece.style.setProperty('--edge-join-opacity', String(1 - join))
          const splitAt = focusStart + index * 0.025
          const split = Math.min(1, Math.max(0, (progress - splitAt) / 0.1))
          const offsets = pieceOffsets[index]
          const scatter = split * (1 - join)
          const splitSpring = springPulse(split)
          const joinSpring = springPulse(join)
          connectionRipple = Math.max(connectionRipple, Math.abs(joinSpring))
          const segmentStart = focusStart + index * focusDuration
          const localProgress = (progress - segmentStart) / focusDuration
          const focusProgress = focusIndex === index
            ? Math.min(1, Math.max(0, localProgress * 5), Math.max(0, (1 - localProgress) * 5))
            : 0
          const [centerX, centerY] = segmentCenters[index]
          const zoom = 2.25
          const focusX = (0.5 - centerX) * zoom * piece.offsetWidth
          const focusY = (0.5 - centerY) * zoom * piece.offsetHeight
          const splitX = offsets[0] * (split * 42 + splitSpring * 14) * (1 - join)
          const splitY = offsets[1] * (split * 34 + splitSpring * 12) * (1 - join)
          const translateX = splitX + (focusX - splitX) * focusProgress
            + offsets[0] * joinSpring * 20
          const translateY = splitY + (focusY - splitY) * focusProgress
            + offsets[1] * joinSpring * 17
          const springStretch = splitSpring * 0.06 + joinSpring * 0.18
          const scale = 1 + (zoom - 1) * focusProgress + springStretch
          const rotation =
            offsets[0] * scatter * 2.5 + offsets[1] * splitSpring * 4 + offsets[0] * joinSpring * 8
          piece.style.transform =
            `translate3d(${translateX}px, ${translateY}px, 0) rotate(${rotation}deg) scale(${scale + springStretch * 0.55}, ${scale - springStretch * 0.35})`
          piece.style.opacity = String(index === focusIndex ? 1 : focusIndex < 0 ? 1 : 0.07)
        })
        const sheen = stage.querySelector('.liquid-sheen')
        if (sheen) sheen.style.transform = `scale(${1 + connectionRipple * 0.1})`
      })
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [stageRef])
}

function StoryStage() {
  const stageRef = useRef(null)
  const [logoAvailable, setLogoAvailable] = useState(true)
  useStoryProgress(stageRef)

  return (
    <section className="story" id="protocol" ref={stageRef} aria-label="How Aegis402 works">
      <div className="stage">
        <svg className="svg-definitions" aria-hidden="true" focusable="false">
          <defs>
            <filter id="chrome-background-removal" colorInterpolationFilters="sRGB">
              <feColorMatrix
                type="matrix"
                values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0.65 0.65 0.65 0 -0.22"
              />
            </filter>
            {pieceClipPaths.map((path, index) => (
              <clipPath id={`chrome-piece-clip-${index + 1}`} clipPathUnits="objectBoundingBox" key={path}>
                <path d={path} />
              </clipPath>
            ))}
            <linearGradient id="chrome-edge-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8293a5" />
              <stop offset="24%" stopColor="#f8fcff" />
              <stop offset="50%" stopColor="#9aabba" />
              <stop offset="74%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>
            <filter id="chrome-edge-blur" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="1.4" />
            </filter>
            <filter id="chrome-edge-ripple" x="-20%" y="-20%" width="140%" height="140%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.035 0.12"
                numOctaves="1"
                seed="4"
                result="edge-noise"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="edge-noise"
                scale="1.2"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>
        <div className="stage-grid" aria-hidden="true" />
        <div className="stage-heading">
          <span className="eyebrow"><span className="status-dot" /> SETTLEMENT SEQUENCE</span>
          <span className="frame-counter">AEGIS / 402 <i>—</i> LIVE TRACE</span>
        </div>

        <div className="camera-plane">
          <div className="impact-ground" aria-hidden="true">
            <span className="impact-ring ring-a" /><span className="impact-ring ring-b" />
            <span className="debris debris-a" /><span className="debris debris-b" />
            <span className="debris debris-c" /><span className="debris debris-d" />
            <span className="debris debris-e" /><span className="debris debris-f" />
            <span className="debris debris-g" />
          </div>
          <div className="meteor" aria-hidden="true"><span /></div>
          <div className="smoke-cloud" aria-hidden="true">
            <span className="smoke smoke-a" /><span className="smoke smoke-b" />
            <span className="smoke smoke-c" /><span className="smoke smoke-d" />
          </div>
          {logoAvailable && (
            <div className="shield-parts">
              <div className="shield-image">
                {[0, 1, 2, 3].map((part) => (
                  <div className={`shield-piece piece-${part + 1}`} data-piece key={part}>
                    <img
                      src={fullLogo}
                      alt=""
                      onError={() => setLogoAvailable(false)}
                    />
                    <svg className="fragment-edge" viewBox="0 0 100 100" aria-hidden="true">
                      {pieceEdgePaths[part].map((path) => (
                        <g key={path}>
                          <path className="fragment-edge-glow" d={path} />
                          <path className="fragment-edge-glint" d={path} />
                        </g>
                      ))}
                    </svg>
                  </div>
                ))}
              </div>
              <div className="liquid-sheen" aria-hidden="true" />
            </div>
          )}
          {!logoAvailable && (
            <div className="shield-placeholder" role="img" aria-label="Aegis402 shield">
              <BrandMark />
            </div>
          )}
          {logoAvailable && (
            <div className="final-lockup">
              <div className="final-logo-crop">
                <img src={fullLogo} alt="Aegis402" onError={() => setLogoAvailable(false)} />
              </div>
              <p>Zero-trust payment guardrails for agentic systems</p>
            </div>
          )}
        </div>

        <div className="pillar-cards" id="principles">
          {pillars.map((pillar, index) => (
            <article className={`pillar-card pillar-${index + 1}`} data-pillar key={pillar.number}>
              <div className="pillar-meta">
                <span>{pillar.number} / 04</span>
                <span className="pillar-signal">{pillar.signal}</span>
              </div>
              <h2>{pillar.name}</h2>
              <p>{pillar.description}</p>
              {index === 3 && (
                <div className="outcome-states">
                  <span className="state-settled"><i /> SETTLED</span>
                  <span className="state-refunded"><i /> REFUNDED</span>
                </div>
              )}
            </article>
          ))}
        </div>

        <div className="stage-footer">
          <span className="stage-caption" aria-live="polite">
            <span className="caption-impact">01 — IMPACT / INITIATE CHALLENGE</span>
            <span className="caption-rubble">02 — TRACE / THROUGH THE TRUST BOUNDARY</span>
            <span className="caption-emerge">03 — GUARD / NEUTRAL BY DESIGN</span>
            <span className="caption-split">04 — VERIFY / PROOF BEFORE RELEASE</span>
            <span className="caption-reassemble">05 — SETTLE / ONE ATOMIC OUTCOME</span>
            <span className="caption-final">SEQUENCE COMPLETE / VALUE PROTECTED</span>
          </span>
          <span className="scroll-indicator">SCROLL TO ADVANCE <span aria-hidden="true">↓</span></span>
        </div>

        <div className="stage-cta">
          <a className="chrome-button" href="/demo">
            Enter the live escrow demo <span aria-hidden="true">↗</span>
          </a>
          <span>PAGE 02 / INTERACTIVE SETTLEMENT</span>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <a className="wordmark" href="/" aria-label="Aegis402 home">
        <BrandMark />
        <span>AEGIS<span className="wordmark-number">402</span></span>
      </a>
      <span>PROOF BEFORE PAYMENT. EVERY TIME.</span>
      <span className="footer-mono">PROTOCOL / 402 / 001</span>
    </footer>
  )
}

function DemoPage() {
  const [status, setStatus] = useState('LOCKED')

  return (
    <div className="demo-page">
      <Header />
      <main className="demo-main">
        <a className="back-link" href="/">← Back to protocol</a>
        <div className="eyebrow"><span className="status-dot" /> PAGE 02 / LIVE ESCROW DEMO</div>
        <h1>Proof before<br /><span>payment.</span></h1>
        <p className="demo-lede">A transaction state machine, from challenge to outcome.</p>
        <section className="transaction-card" aria-label="Escrow transaction demo">
          <div className="transaction-topline">
            <span>TX / AEG-402-0084</span><span>TEST TRANSACTION</span>
          </div>
          <div className="transaction-amount">$42.00 <span>USDC</span></div>
          <div className="transaction-route">
            <span><BrandMark /> BUYER AGENT</span>
            <span className="route-line" />
            <span><BrandMark /> SERVICE</span>
          </div>
          <div className={`transaction-status status-${status.toLowerCase()}`}>
            <span className="status-dot" /> {status}
          </div>
          <p className="transaction-note">
            {status === 'LOCKED' && 'Funds are held until delivery proof is verified.'}
            {status === 'SETTLED' && 'Delivery verified. Funds released atomically to the service.'}
            {status === 'REFUNDED' && 'Proof not accepted. Funds returned to the buyer agent.'}
          </p>
          <div className="demo-actions">
            <button type="button" onClick={() => setStatus('SETTLED')} disabled={status !== 'LOCKED'}>
              Verify & settle
            </button>
            <button type="button" className="refund-button" onClick={() => setStatus('REFUNDED')} disabled={status !== 'LOCKED'}>
              Reject & refund
            </button>
          </div>
          {status !== 'LOCKED' && (
            <button className="reset-demo" type="button" onClick={() => setStatus('LOCKED')}>
              Reset transaction
            </button>
          )}
        </section>
      </main>
      <Footer />
    </div>
  )
}

function App() {
  useEffect(() => {
    const favicon = document.querySelector('link[rel="icon"]')
    if (favicon) favicon.href = shieldIcon
  }, [])

  if (window.location.pathname.replace(/\/+$/, '') === '/demo') {
    return <DemoPage />
  }

  return (
    <>
      <Header />
      <main>
        <Hero />
        <StoryStage />
      </main>
      <Footer />
    </>
  )
}

export default App
