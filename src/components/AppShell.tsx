import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { Logo } from './ui'
import Assistant from './Assistant'
import { useRole } from '../lib/hooks'

const COMMON = [
  { to: '/app/brief', label: 'Smart Brief', icon: '✦' },
  { to: '/app/project', label: 'Project', icon: '▣' },
  { to: '/app/progress', label: 'Scoreboard', icon: '◔' },
  { to: '/app/payments', label: 'Payments', icon: '₹' },
  { to: '/app/reviews', label: 'Reviews', icon: '★' },
  { to: '/app/messages', label: 'Messages', icon: '✉' },
  { to: '/app/settings', label: 'Settings', icon: '⚙' },
]

export default function AppShell() {
  const [role, setRole] = useRole()
  const [open, setOpen] = useState(false)
  const nav = useNavigate()

  const items =
    role === 'client'
      ? [{ to: '/app/dashboard', label: 'Client Home', icon: '⌂' }, ...COMMON]
      : [
          { to: '/app/dashboard', label: 'Freelancer Home', icon: '⌂' },
          { to: '/app/brief', label: 'Smart Brief', icon: '✦' },
          { to: '/app/project', label: 'My Projects', icon: '▣' },
          { to: '/app/progress', label: 'Task Board', icon: '◔' },
          { to: '/app/payments', label: 'Earnings', icon: '₹' },
          { to: '/app/reviews', label: 'Reviews', icon: '★' },
          { to: '/app/messages', label: 'Messages', icon: '✉' },
          { to: '/app/settings', label: 'Settings', icon: '⚙' },
        ]

  return (
    <div className="shell">
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <Logo to="/app/dashboard" />
        <div className="role-switch" role="group" aria-label="Switch demo role">
          {(['client', 'freelancer'] as const).map((r) => (
            <button key={r} className={role === r ? 'on' : ''} onClick={() => { setRole(r); nav('/app/dashboard') }}>
              {r === 'client' ? 'Client' : 'Freelancer'}
            </button>
          ))}
        </div>
        <nav>
          {items.map((i) => (
            <NavLink key={i.to + i.label} to={i.to} onClick={() => setOpen(false)} className={({ isActive }) => (isActive ? 'active' : '')}>
              <span aria-hidden="true">{i.icon}</span>
              {i.label}
            </NavLink>
          ))}
        </nav>
        <button className="ghost-link" onClick={() => nav('/')}>← Back to website</button>
      </aside>
      {open && <div className="scrim" onClick={() => setOpen(false)} />}
      <div className="main">
        <header className="topbar">
          <button className="icon-btn menu-btn" onClick={() => setOpen(true)} aria-label="Open menu">☰</button>
          <span className="muted small">Demo workspace · sample data</span>
        </header>
        <main className="content">
          <Outlet context={{ role }} />
        </main>
      </div>
      <Assistant />
    </div>
  )
}
