import { useState } from 'react'
import { Card, DemoNote, PageHead } from '../components/ui'
import { messages as seed } from '../lib/data'

export default function Messages() {
  const [list, setList] = useState(seed)
  const [text, setText] = useState('')
  const [playing, setPlaying] = useState<string | null>(null)

  const send = () => {
    if (!text.trim()) return
    const t = new Date().toTimeString().slice(0, 5)
    setList((l) => [...l, { id: 'n' + Date.now(), from: 'You', mine: true, kind: 'text', text: text.trim(), time: t }])
    setText('')
  }

  return (
    <>
      <PageHead title="Messages" sub={`${'Aarav Studio Website'} · conversation`} />
      <DemoNote>Sample conversation stored only in this page. Messages are not sent to anyone. Use the glowing orb (bottom right) for the demo assistant.</DemoNote>
      <Card spotlight={false} className="chat mt">
        <div className="chat-log">
          {list.map((m) => (
            <div key={m.id} className={`bubble ${m.mine ? 'mine' : ''}`}>
              {m.kind === 'voice' ? (
                <div className="voice">
                  <button className="play" onClick={() => setPlaying(playing === m.id ? null : m.id)} aria-label={playing === m.id ? 'Pause' : 'Play'}>{playing === m.id ? '❚❚' : '▶'}</button>
                  <div className={`mini-wave ${playing === m.id ? 'on' : ''}`} aria-hidden="true">{Array.from({ length: 22 }).map((_, i) => <i key={i} style={{ height: `${6 + ((i * 7) % 16)}px`, animationDelay: `${(i % 5) * 80}ms` }} />)}</div>
                  <span className="small muted">0:24</span>
                </div>
              ) : m.kind === 'file' ? (
                <div>📎 {m.text}</div>
              ) : (
                m.text
              )}
              <span className="time">{m.time}</span>
            </div>
          ))}
        </div>
        <form className="chat-input" onSubmit={(e) => { e.preventDefault(); send() }}>
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type a message…" aria-label="Message" />
          <button className="btn primary sm" type="submit">Send</button>
        </form>
      </Card>
    </>
  )
}
