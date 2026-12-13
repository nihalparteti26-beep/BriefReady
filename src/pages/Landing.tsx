import { useRef, useState, type MouseEvent } from 'react'
import { Link } from 'react-router-dom'
import { Card, Logo, Reveal, SplitText } from '../components/ui'
import { prefersReducedMotion } from '../lib/hooks'

function HeroDoc() {
  const ref = useRef<HTMLDivElement>(null)
  const onMove = (e: MouseEvent) => {
    if (prefersReducedMotion() || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    ref.current.style.setProperty('--ry', `${x * 14}deg`)
    ref.current.style.setProperty('--rx', `${-y * 10}deg`)
  }
  const reset = () => {
    ref.current?.style.setProperty('--ry', '0deg')
    ref.current?.style.setProperty('--rx', '0deg')
  }
  return (
    <div className="hero-stage" onMouseMove={onMove} onMouseLeave={reset}>
      <div className="doc3d" ref={ref}>
        <div className="doc-top"><i /><i /><i /><span>project-brief.md</span></div>
        <div className="doc-body">
          <div className="doc-quote">“complete it quickly, and make it mobile friendly”</div>
          <div className="doc-row"><span className="dot g" />5 pages<em>Confirmed</em></div>
          <div className="doc-row"><span className="dot g" />Mobile friendly<em>Confirmed</em></div>
          <div className="doc-row"><span className="dot a" />Quickly<em>Unclear</em></div>
          <div className="doc-row"><span className="dot x" />Content owner<em>Missing</em></div>
          <div className="doc-lines"><i /><i /><i /></div>
        </div>
      </div>
      <div className="float-card fc1"><span className="dot g" /> Mobile friendly · quoted</div>
      <div className="float-card fc2"><span className="dot a" /> “Modern” needs detail</div>
      <div className="float-card fc3"><span className="dot x" /> Deadline missing</div>
    </div>
  )
}

const FEATURES = [
  { t: 'Smart Brief Generator', d: 'Paste a client message and see what is confirmed, unclear and missing — each with its original quote.' },
  { t: 'Clarification questions', d: 'Get ready-to-send questions for every vague or missing requirement.' },
  { t: 'Progress scoreboard', d: 'Progress is calculated from real task statuses, not guesses.' },
  { t: 'Milestone payments', d: 'Track milestone amounts, receipts and disputes in one place.' },
  { t: 'Transparent reviews', d: 'Both sides rate each other with written feedback and history.' },
  { t: 'Shared workspace', d: 'Brief, tasks, files and activity live together for both sides.' },
]

const STEPS = [
  { n: '01', t: 'Paste the request', d: 'Drop in the client message, a file or a voice note.' },
  { n: '02', t: 'Review the analysis', d: 'See confirmed, unclear and missing items with sources.' },
  { n: '03', t: 'Clarify & approve', d: 'Send the questions, edit the brief, approve together.' },
  { n: '04', t: 'Track to delivery', d: 'Tasks, milestones and payments stay transparent.' },
]

export default function Landing() {
  const [menu, setMenu] = useState(false)
  return (
    <div className="landing">
      <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
      <header className="nav">
        <Logo />
        <nav className={menu ? 'open' : ''}>
          <a href="#features" onClick={() => setMenu(false)}>Features</a>
          <a href="#how" onClick={() => setMenu(false)}>How it works</a>
          <a href="#trust" onClick={() => setMenu(false)}>Trust</a>
          <Link to="/login" className="btn ghost sm nav-mobile">Log in</Link>
        </nav>
        <div className="nav-cta">
          <Link to="/login" className="btn ghost sm">Log in</Link>
          <Link to="/signup" className="btn primary sm">Get started</Link>
          <button className="icon-btn menu-btn" onClick={() => setMenu((m) => !m)} aria-label="Toggle menu" aria-expanded={menu}>☰</button>
        </div>
      </header>

      <section className="hero wrap">
        <div className="hero-copy">
          <span className="eyebrow">Brief intelligence for freelancers &amp; clients</span>
          <h1><SplitText text="Turn Unclear Ideas Into Clear Projects." /></h1>
          <p className="lead">Stop guessing what your client means. Create clear project briefs, track progress and build trust with every collaboration.</p>
          <div className="hero-btns">
            <Link to="/signup" className="btn primary">Start free</Link>
            <Link to="/app/brief" className="btn ghost" onClick={() => localStorage.setItem('br_role', JSON.stringify('freelancer'))}>Try the Brief Generator</Link>
          </div>
        </div>
        <HeroDoc />
      </section>

      <section className="wrap section">
        <Reveal>
          <h2 className="h2">From guesswork to a shared understanding</h2>
          <div className="grid-2">
            <Card className="pv problem">
              <h3>Without BriefReady</h3>
              <ul>
                <li>“Make it modern and fast” — nobody knows what that means</li>
                <li>Missing details surface after work has started</li>
                <li>Scope disputes and delayed payments</li>
              </ul>
            </Card>
            <Card className="pv solution">
              <h3>With BriefReady</h3>
              <ul>
                <li>Every requirement is tied to the client’s own words</li>
                <li>Unclear and missing items become clear questions</li>
                <li>Progress and payments visible to both sides</li>
              </ul>
            </Card>
          </div>
        </Reveal>
      </section>

      <section id="features" className="wrap section">
        <Reveal>
          <h2 className="h2">Everything a project needs</h2>
          <div className="grid-3">
            {FEATURES.map((f) => (
              <Card key={f.t}><h3>{f.t}</h3><p className="muted">{f.d}</p></Card>
            ))}
          </div>
        </Reveal>
      </section>

      <section id="how" className="wrap section">
        <Reveal>
          <h2 className="h2">How it works</h2>
          <div className="grid-4">
            {STEPS.map((s) => (
              <Card key={s.n}><div className="step-n">{s.n}</div><h3>{s.t}</h3><p className="muted">{s.d}</p></Card>
            ))}
          </div>
        </Reveal>
      </section>

      <section id="trust" className="wrap section">
        <Reveal>
          <Card className="trust" spotlight={false}>
            <h2 className="h2" style={{ margin: 0 }}>Built on transparency</h2>
            <p className="muted">BriefReady never invents requirements or turns assumptions into facts. Every item shows the exact sentence it came from, and the original client message is always preserved.</p>
            <ul className="checks">
              <li>Original message always kept</li>
              <li>Source quote on every requirement</li>
              <li>Unclear stays unclear until clarified</li>
            </ul>
          </Card>
        </Reveal>
      </section>

      <section className="wrap section cta-final">
        <Reveal>
          <h2 className="h2">Ready to make your next project clear?</h2>
          <Link to="/signup" className="btn primary">Create your workspace</Link>
        </Reveal>
      </section>

      <footer className="footer wrap">
        <Logo />
        <span className="muted small">© {new Date().getFullYear()} BriefReady · Demo build: sample data, no real payments or authentication.</span>
      </footer>
    </div>
  )
}
