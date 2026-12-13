import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { DemoNote, Logo } from '../components/ui'
import { useRole } from '../lib/hooks'

export default function Auth({ mode }: { mode: 'login' | 'signup' }) {
  const [role, setRole] = useRole()
  const nav = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [pw, setPw] = useState('')
  const [show, setShow] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const signup = mode === 'signup'

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const er: Record<string, string> = {}
    if (signup && name.trim().length < 2) er.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) er.email = 'Enter a valid email address.'
    if (pw.length < 8) er.pw = 'Password must be at least 8 characters.'
    setErrors(er)
    if (Object.keys(er).length === 0) nav('/app/dashboard')
  }

  return (
    <div className="auth">
      <div className="auth-art">
        <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
        <Logo />
        <div className="auth-art-copy">
          <h2>Turn Unclear Ideas Into Clear Projects.</h2>
          <p className="muted">Structured briefs, transparent progress, and trust on both sides.</p>
        </div>
      </div>
      <div className="auth-form-side">
        <form className="auth-form" onSubmit={submit} noValidate>
          <h1>{signup ? 'Create your account' : 'Welcome back'}</h1>
          <p className="muted">{signup ? 'Choose how you will use BriefReady.' : 'Log in to your workspace.'}</p>

          <div className="role-pick" role="radiogroup" aria-label="Role">
            {(['client', 'freelancer'] as const).map((r) => (
              <button type="button" key={r} role="radio" aria-checked={role === r} className={role === r ? 'on' : ''} onClick={() => setRole(r)}>
                <strong>{r === 'client' ? 'Client' : 'Freelancer'}</strong>
                <span className="small muted">{r === 'client' ? 'I need work done' : 'I deliver projects'}</span>
              </button>
            ))}
          </div>

          {signup && (
            <label className="field">
              Full name
              <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" aria-invalid={!!errors.name} />
              {errors.name && <span className="err">{errors.name}</span>}
            </label>
          )}
          <label className="field">
            Email
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" aria-invalid={!!errors.email} />
            {errors.email && <span className="err">{errors.email}</span>}
          </label>
          <label className="field">
            Password
            <div className="pw">
              <input type={show ? 'text' : 'password'} value={pw} onChange={(e) => setPw(e.target.value)} autoComplete={signup ? 'new-password' : 'current-password'} aria-invalid={!!errors.pw} />
              <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? 'Hide password' : 'Show password'}>{show ? 'Hide' : 'Show'}</button>
            </div>
            {errors.pw && <span className="err">{errors.pw}</span>}
          </label>

          <button className="btn primary full" type="submit">{signup ? 'Create account' : 'Log in'}</button>
          <DemoNote>Frontend demo only. No real authentication happens — any valid-looking details open the sample workspace.</DemoNote>
          <p className="muted small center">
            {signup ? 'Already have an account?' : 'New here?'}{' '}
            <Link to={signup ? '/login' : '/signup'}>{signup ? 'Log in' : 'Sign up'}</Link>
          </p>
        </form>
      </div>
    </div>
  )
}
