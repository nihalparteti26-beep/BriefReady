import { useState } from 'react'
import { Badge, Card, PageHead, Stars } from '../components/ui'
import { reviews as seed } from '../lib/data'

export default function Reviews() {
  const [list, setList] = useState(seed)
  const [rating, setRating] = useState(0)
  const [text, setText] = useState('')
  const [reported, setReported] = useState<string[]>([])
  const [tab, setTab] = useState<'all' | 'client' | 'freelancer'>('all')

  const submit = () => {
    if (!rating || text.trim().length < 5) return
    setList([{ id: 'n' + Date.now(), from: 'You', to: 'Your collaborator', rating, text: text.trim(), date: new Date().toISOString().slice(0, 10), side: 'client' }, ...list])
    setRating(0)
    setText('')
  }
  const shown = list.filter((r) => tab === 'all' || r.side === tab)

  return (
    <>
      <PageHead title="Review Board" sub="Honest feedback from both sides builds trust." />
      <div className="grid-2">
        <Card spotlight={false}>
          <h3>Leave a review</h3>
          <Stars value={rating} onChange={setRating} />
          <label className="field">Written feedback<textarea rows={4} value={text} onChange={(e) => setText(e.target.value)} /></label>
          <button className="btn primary sm" onClick={submit} disabled={!rating || text.trim().length < 5}>Submit review</button>
        </Card>
        <Card spotlight={false}>
          <div className="row between"><h3 style={{ margin: 0 }}>Review history</h3>
            <div className="tabs">
              {(['all', 'client', 'freelancer'] as const).map((t) => <button key={t} className={tab === t ? 'on' : ''} onClick={() => setTab(t)}>{t}</button>)}
            </div>
          </div>
          <ul className="reviews">
            {shown.map((r) => (
              <li key={r.id}>
                <div className="row between"><strong>{r.from}</strong><Stars value={r.rating} /></div>
                <p>{r.text}</p>
                <div className="row between"><span className="muted small">to {r.to} · {r.date}</span>
                  {reported.includes(r.id) ? <Badge tone="amber">Reported</Badge> : <button className="link-btn" onClick={() => setReported((x) => [...x, r.id])}>Report</button>}
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  )
}
