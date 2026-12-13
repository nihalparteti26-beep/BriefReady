import { useRef, type CSSProperties, type MouseEvent, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { prefersReducedMotion, useCountUp, useInView } from '../lib/hooks'

export function Logo({ to = '/' }: { to?: string }) {
  return (
    <Link to={to} className="logo" aria-label="BriefReady home">
      <span className="logo-mark" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 4h9l5 5v11H5z" />
          <path d="M9 14l2 2 4-4" />
        </svg>
      </span>
      BriefReady
    </Link>
  )
}

/** Word-by-word reveal (React Bits "Split Text" style). Plain text when reduced motion is on. */
export function SplitText({ text, className, delay = 60 }: { text: string; className?: string; delay?: number }) {
  const reduce = prefersReducedMotion()
  return (
    <span className={className} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span
          key={i}
          aria-hidden="true"
          className={reduce ? undefined : 'split-word'}
          style={reduce ? undefined : ({ animationDelay: `${i * delay}ms` } as CSSProperties)}
        >
          {w}&nbsp;
        </span>
      ))}
    </span>
  )
}

/** Card with a cursor-following spotlight (React Bits "Spotlight Card" style). */
export function Card({ children, className = '', spotlight = true, style }: { children: ReactNode; className?: string; spotlight?: boolean; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null)
  const onMove = (e: MouseEvent) => {
    if (!spotlight || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    ref.current.style.setProperty('--mx', `${e.clientX - r.left}px`)
    ref.current.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  return (
    <div ref={ref} onMouseMove={onMove} className={`card ${spotlight ? 'spot' : ''} ${className}`} style={style}>
      {children}
    </div>
  )
}

export function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const { ref, seen } = useInView<HTMLDivElement>()
  return (
    <div ref={ref} className={`reveal ${seen ? 'in' : ''} ${className}`}>
      {children}
    </div>
  )
}

export function Stat({ label, value, prefix = '', suffix = '', tone = 'purple', hint }: { label: string; value: number; prefix?: string; suffix?: string; tone?: 'purple' | 'cyan' | 'green' | 'amber'; hint?: string }) {
  const v = useCountUp(value)
  return (
    <Card className={`stat tone-${tone}`}>
      <div className="stat-label">{label}</div>
      <div className="stat-value">
        {prefix}
        {v.toLocaleString('en-IN')}
        {suffix}
      </div>
      {hint && <div className="stat-hint">{hint}</div>}
    </Card>
  )
}

export function Bar({ pct, tone = 'purple' }: { pct: number; tone?: 'purple' | 'green' | 'amber' | 'cyan' }) {
  return (
    <div className="bar" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
      <div className={`bar-fill fill-${tone}`} style={{ width: `${pct}%` }} />
    </div>
  )
}

export function Ring({ pct, size = 140 }: { pct: number; size?: number }) {
  const r = (size - 16) / 2
  const c = 2 * Math.PI * r
  const shown = useCountUp(pct)
  return (
    <div className="ring" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <defs>
          <linearGradient id="ringg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#22D3EE" />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={r} stroke="rgba(255,255,255,.08)" strokeWidth="10" fill="none" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke="url(#ringg)"
          strokeWidth="10"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c - (c * pct) / 100}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          style={{ transition: 'stroke-dashoffset 1s cubic-bezier(.2,.8,.2,1)' }}
        />
      </svg>
      <div className="ring-num">{shown}%</div>
    </div>
  )
}

export function Badge({ tone, children }: { tone: 'green' | 'amber' | 'grey' | 'red' | 'purple' | 'cyan'; children: ReactNode }) {
  return <span className={`badge b-${tone}`}>{children}</span>
}

export function Stars({ value, onChange }: { value: number; onChange?: (n: number) => void }) {
  return (
    <span className="stars" role={onChange ? 'radiogroup' : 'img'} aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          disabled={!onChange}
          className={n <= value ? 'on' : ''}
          onClick={() => onChange?.(n)}
          aria-label={`${n} star${n > 1 ? 's' : ''}`}
        >
          ★
        </button>
      ))}
    </span>
  )
}

export function PageHead({ title, sub, actions }: { title: string; sub?: string; actions?: ReactNode }) {
  return (
    <div className="page-head">
      <div>
        <h1>{title}</h1>
        {sub && <p className="muted">{sub}</p>}
      </div>
      {actions && <div className="page-actions">{actions}</div>}
    </div>
  )
}

export function DemoNote({ children }: { children: ReactNode }) {
  return <div className="demo-note">ⓘ {children}</div>
}
