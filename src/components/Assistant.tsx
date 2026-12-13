import { useRef, useState } from 'react'
import { progressOf, tasks } from '../lib/data'
import { questionsFrom } from '../lib/brief'
import type { Requirement } from '../lib/brief'

type Mode = 'idle' | 'listening' | 'thinking' | 'speaking'

interface Msg {
  who: 'you' | 'ai'
  text: string
}

const COMMANDS = ['Show my project progress.', 'Find missing requirements.', 'Generate clarification questions.', 'Show pending tasks.']

function loadBrief(): Requirement[] {
  try {
    const raw = localStorage.getItem('br_brief')
    return raw ? (JSON.parse(raw).reqs as Requirement[]) : []
  } catch {
    return []
  }
}

// Scripted answers built from the app's own data. This is NOT a language model.
function answer(cmd: string): string {
  const c = cmd.toLowerCase()
  if (c.includes('progress')) {
    const p = progressOf(tasks)
    return `${p.done} of ${p.total} tasks are done (${p.pct}%). ${p.delayed} delayed.`
  }
  if (c.includes('pending')) {
    const list = tasks.filter((t) => t.status !== 'done').map((t) => `• ${t.title}`)
    return `Pending tasks:\n${list.join('\n')}`
  }
  const reqs = loadBrief()
  if (c.includes('missing')) {
    if (!reqs.length) return 'No saved brief yet. Generate a brief first, then ask again.'
    const m = reqs.filter((r) => r.status === 'missing').map((r) => `• ${r.label}`)
    return m.length ? `Missing requirements:\n${m.join('\n')}` : 'No missing requirements were detected in the saved brief.'
  }
  if (c.includes('question')) {
    if (!reqs.length) return 'No saved brief yet. Generate a brief first, then ask again.'
    return questionsFrom(reqs).map((q, i) => `${i + 1}. ${q}`).join('\n') || 'No questions needed.'
  }
  return 'I can only answer the four sample commands in this demo.'
}

export default function Assistant() {
  const [open, setOpen] = useState(false)
  const [mode, setMode] = useState<Mode>('idle')
  const [log, setLog] = useState<Msg[]>([{ who: 'ai', text: 'Hi! Try one of the sample commands below. (Demo assistant: scripted, not a real AI model.)' }])
  const timers = useRef<number[]>([])

  const run = (cmd: string) => {
    timers.current.forEach(clearTimeout)
    setLog((l) => [...l, { who: 'you', text: cmd }])
    setMode('listening')
    timers.current = [
      window.setTimeout(() => setMode('thinking'), 700),
      window.setTimeout(() => {
        setLog((l) => [...l, { who: 'ai', text: answer(cmd) }])
        setMode('speaking')
      }, 1500),
      window.setTimeout(() => setMode('idle'), 3000),
    ]
  }

  return (
    <>
      <button className={`orb orb-${mode}`} onClick={() => setOpen((o) => !o)} aria-label="Open AI assistant" aria-expanded={open}>
        <span className="orb-core" />
      </button>
      {open && (
        <div className="assistant" role="dialog" aria-label="AI assistant">
          <div className="assistant-head">
            <div className={`orb-mini orb-${mode}`} />
            <div>
              <strong>Brief Assistant</strong>
              <div className="muted small">{mode === 'idle' ? 'Ready' : mode === 'listening' ? 'Listening…' : mode === 'thinking' ? 'Thinking…' : 'Speaking…'}</div>
            </div>
            <button className="icon-btn" onClick={() => setOpen(false)} aria-label="Close assistant">✕</button>
          </div>
          <div className="assistant-log">
            {log.map((m, i) => (
              <div key={i} className={`bubble ${m.who === 'you' ? 'mine' : ''}`}>{m.text}</div>
            ))}
            {mode === 'listening' && <Wave />}
            {mode === 'thinking' && <div className="dots"><i /><i /><i /></div>}
            {mode === 'speaking' && <Wave speaking />}
          </div>
          <div className="chips">
            {COMMANDS.map((c) => (
              <button key={c} className="chip" onClick={() => run(c)} disabled={mode !== 'idle'}>{c}</button>
            ))}
          </div>
        </div>
      )}
    </>
  )
}

export function Wave({ speaking = false }: { speaking?: boolean }) {
  return (
    <div className={`wave ${speaking ? 'speaking' : ''}`} aria-hidden="true">
      {Array.from({ length: 18 }).map((_, i) => (
        <i key={i} style={{ animationDelay: `${(i % 6) * 90}ms` }} />
      ))}
    </div>
  )
}
