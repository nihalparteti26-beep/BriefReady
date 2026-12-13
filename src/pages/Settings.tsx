import { useState } from 'react'
import { Card, DemoNote, PageHead } from '../components/ui'
import { languages } from '../lib/data'
import { useStored } from '../lib/hooks'

const TABS = ['Profile', 'Account', 'Language', 'Notifications', 'Security', 'Accessibility'] as const
type Tab = (typeof TABS)[number]

export default function Settings() {
  const [tab, setTab] = useState<Tab>('Profile')
  const [lang, setLang] = useStored('br_lang', 'English')
  const [notif, setNotif] = useStored('br_notif', { email: true, deadlines: true, messages: false })
  const [a11y, setA11y] = useStored('br_a11y', { largeText: false, contrast: false })
  const [name, setName] = useStored('br_name', 'Aarav Mehta')

  const toggle = (on: boolean, set: (v: boolean) => void, label: string) => (
    <label className="switch"><input type="checkbox" checked={on} onChange={(e) => set(e.target.checked)} /><span>{label}</span></label>
  )

  return (
    <>
      <PageHead title="Settings" />
      <div className="tabs wide" role="tablist">
        {TABS.map((t) => <button key={t} role="tab" aria-selected={tab === t} className={tab === t ? 'on' : ''} onClick={() => setTab(t)}>{t}</button>)}
      </div>
      <Card spotlight={false} className="mt settings-card">
        {tab === 'Profile' && (
          <>
            <label className="field">Display name<input value={name} onChange={(e) => setName(e.target.value)} /></label>
            <p className="muted small">Saved on this device only.</p>
          </>
        )}
        {tab === 'Account' && <p className="muted">Account management needs a backend. This demo has no real accounts.</p>}
        {tab === 'Language' && (
          <>
            <label className="field">Preferred language
              <select value={lang} onChange={(e) => setLang(e.target.value)}>{languages.map((l) => <option key={l}>{l}</option>)}</select>
            </label>
            <DemoNote>Your choice is saved, but the interface text has not been translated yet — it is still English.</DemoNote>
          </>
        )}
        {tab === 'Notifications' && (
          <>
            {toggle(notif.email, (v) => setNotif({ ...notif, email: v }), 'Email updates')}
            {toggle(notif.deadlines, (v) => setNotif({ ...notif, deadlines: v }), 'Deadline reminders')}
            {toggle(notif.messages, (v) => setNotif({ ...notif, messages: v }), 'New message alerts')}
            <p className="muted small">Preferences are saved; no notifications are actually sent in the demo.</p>
          </>
        )}
        {tab === 'Security' && <p className="muted">Password and two-factor settings need a real authentication backend, which this demo does not have.</p>}
        {tab === 'Accessibility' && (
          <>
            {toggle(a11y.largeText, (v) => { setA11y({ ...a11y, largeText: v }); document.documentElement.classList.toggle('large-text', v) }, 'Larger text')}
            {toggle(a11y.contrast, (v) => { setA11y({ ...a11y, contrast: v }); document.documentElement.classList.toggle('hi-contrast', v) }, 'Higher contrast')}
            <p className="muted small">Animations automatically follow your system “reduce motion” setting.</p>
          </>
        )}
      </Card>
    </>
  )
}
