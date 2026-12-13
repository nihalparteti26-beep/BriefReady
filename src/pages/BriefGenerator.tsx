import { useEffect, useRef, useState } from 'react'
import { Badge, Card, DemoNote, PageHead } from '../components/ui'
import { Wave } from '../components/Assistant'
import { analyzeMessage, briefAsText, questionsFrom } from '../lib/brief'
import type { Requirement, Status } from '../lib/brief'

const SAMPLE = 'I need a modern website with 5 pages, complete it quickly, and make it mobile friendly.'

const META: Record<Status, { title: string; tone: 'green' | 'amber' | 'grey'; word: string }> = {
  confirmed: { title: 'Confirmed', tone: 'green', word: 'CONFIRMED' },
  unclear: { title: 'Unclear', tone: 'amber', word: 'UNCLEAR' },
  missing: { title: 'Missing', tone: 'grey', word: 'MISSING' },
}

export default function BriefGenerator() {
  const [message, setMessage] = useState('')
  const [reqs, setReqs] = useState<Requirement[]>([])
  const [original, setOriginal] = useState('')
  const [files, setFiles] = useState<File[]>([])
  const [voice, setVoice] = useState<{ name: string; url?: string }[]>([])
  const [recording, setRecording] = useState(false)
  const [toast, setToast] = useState('')
  const recRef = useRef<MediaRecorder | null>(null)
  const chunks = useRef<Blob[]>([])

  const flash = (t: string) => {
    setToast(t)
    window.setTimeout(() => setToast(''), 1800)
  }

  // restore a saved draft
  useEffect(() => {
    try {
      const raw = localStorage.getItem('br_brief')
      if (raw) {
        const d = JSON.parse(raw)
        setMessage(d.message ?? '')
        setOriginal(d.message ?? '')
        setReqs(d.reqs ?? [])
      }
    } catch {
      /* ignore */
    }
  }, [])

  const generate = () => {
    setOriginal(message)
    setReqs(analyzeMessage(message))
  }

  const copy = async (text: string, what: string) => {
    try {
      await navigator.clipboard.writeText(text)
      flash(`${what} copied`)
    } catch {
      flash('Copy not available in this browser')
    }
  }

  const saveDraft = () => {
    try {
      localStorage.setItem('br_brief', JSON.stringify({ message: original, reqs }))
      flash('Draft saved on this device')
    } catch {
      flash('Could not save draft')
    }
  }

  const startRec = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const mr = new MediaRecorder(stream)
      chunks.current = []
      mr.ondataavailable = (e) => chunks.current.push(e.data)
      mr.onstop = () => {
        stream.getTracks().forEach((t) => t.stop())
        const blob = new Blob(chunks.current, { type: mr.mimeType })
        setVoice((v) => [...v, { name: `Recording ${v.length + 1}`, url: URL.createObjectURL(blob) }])
      }
      mr.start()
      recRef.current = mr
      setRecording(true)
    } catch {
      flash('Microphone unavailable or permission denied')
    }
  }
  const stopRec = () => {
    recRef.current?.stop()
    setRecording(false)
  }

  const updateLabel = (id: string, label: string) => setReqs((r) => r.map((x) => (x.id === id ? { ...x, label } : x)))
  const remove = (id: string) => setReqs((r) => r.filter((x) => x.id !== id))
  const questions = questionsFrom(reqs)
  const counts = (s: Status) => reqs.filter((r) => r.status === s).length

  return (
    <>
      <PageHead title="Smart Brief Generator" sub="Turn a vague client message into a structured, source-backed brief." />
      <DemoNote>The analysis here uses simple keyword rules in your browser. It is not an AI model. Audio and files are attached for reference only and are not transcribed or read.</DemoNote>

      <div className="brief-grid mt">
        <Card spotlight={false} className="input-card">
          <label className="field">
            Client message
            <textarea rows={6} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Paste what the client wrote…" />
          </label>
          <div className="row gap">
            <button className="btn ghost sm" onClick={() => setMessage(SAMPLE)}>Use sample message</button>
            <label className="btn ghost sm file-btn">
              Upload file
              <input type="file" multiple hidden onChange={(e) => setFiles((f) => [...f, ...Array.from(e.target.files ?? [])])} />
            </label>
            <label className="btn ghost sm file-btn">
              Upload voice note
              <input type="file" accept="audio/*" hidden onChange={(e) => { const f = e.target.files?.[0]; if (f) setVoice((v) => [...v, { name: f.name, url: URL.createObjectURL(f) }]) }} />
            </label>
            {recording ? (
              <button className="btn danger sm" onClick={stopRec}>■ Stop recording</button>
            ) : (
              <button className="btn ghost sm" onClick={startRec}>● Record</button>
            )}
          </div>
          {recording && <Wave />}
          {(files.length > 0 || voice.length > 0) && (
            <ul className="list attach">
              {files.map((f, i) => <li key={'f' + i}><span>📎 {f.name}</span><span className="muted small">not analysed</span></li>)}
              {voice.map((v, i) => (
                <li key={'v' + i}><span>🎙 {v.name}</span>{v.url && <audio controls src={v.url} />}<span className="muted small">not transcribed</span></li>
              ))}
            </ul>
          )}
          <button className="btn primary full" onClick={generate} disabled={!message.trim()}>Generate Brief</button>
        </Card>

        <div className="results">
          {reqs.length === 0 ? (
            <Card spotlight={false} className="empty">
              <h3>Your brief will appear here</h3>
              <p className="muted">Each requirement is sorted into Confirmed, Unclear or Missing and linked to the exact words the client used.</p>
            </Card>
          ) : (
            <>
              <Card spotlight={false}>
                <div className="row between wrap-row">
                  <h3 style={{ margin: 0 }}>Original client message</h3>
                  <div className="row gap">
                    <Badge tone="green">{counts('confirmed')} confirmed</Badge>
                    <Badge tone="amber">{counts('unclear')} unclear</Badge>
                    <Badge tone="grey">{counts('missing')} missing</Badge>
                  </div>
                </div>
                <blockquote>{original}</blockquote>
              </Card>

              {(['confirmed', 'unclear', 'missing'] as Status[]).map((s) => {
                const list = reqs.filter((r) => r.status === s)
                if (!list.length) return null
                return (
                  <Card key={s} spotlight={false} className={`req-group g-${s}`}>
                    <h3><Badge tone={META[s].tone}>{META[s].title}</Badge></h3>
                    {list.map((r) => (
                      <div key={r.id} className="req">
                        <div className="req-main">
                          <input className="req-label" value={r.label} onChange={(e) => updateLabel(r.id, e.target.value)} aria-label="Edit requirement" />
                          <button className="icon-btn" onClick={() => remove(r.id)} aria-label="Remove requirement">✕</button>
                        </div>
                        {r.quote ? <div className="quote">Client said: “{r.quote}”</div> : <div className="quote none">No source — the client did not mention this.</div>}
                        <div className="muted small">{r.note}</div>
                      </div>
                    ))}
                  </Card>
                )
              })}

              <Card spotlight={false}>
                <div className="row between wrap-row">
                  <h3 style={{ margin: 0 }}>Clarification questions</h3>
                  <button className="btn ghost sm" onClick={() => copy(questions.map((q, i) => `${i + 1}. ${q}`).join('\n'), 'Questions')} disabled={!questions.length}>Copy questions</button>
                </div>
                {questions.length ? <ol className="qs">{questions.map((q) => <li key={q}>{q}</li>)}</ol> : <p className="muted">No questions needed.</p>}
              </Card>

              <div className="row gap wrap-row">
                <button className="btn primary" onClick={() => copy(briefAsText(original, reqs), 'Brief')}>Copy brief</button>
                <button className="btn ghost" onClick={saveDraft}>Save draft</button>
              </div>
            </>
          )}
        </div>
      </div>
      {toast && <div className="toast" role="status">{toast}</div>}
    </>
  )
}
