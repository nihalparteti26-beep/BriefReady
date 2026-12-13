import { useState } from 'react'
import { Badge, Card, DemoNote, PageHead, Stat } from '../components/ui'
import { inr, payments, project } from '../lib/data'

export default function Payments() {
  const paid = payments.filter((p) => p.status === 'Paid').reduce((s, p) => s + p.amount, 0)
  const [dispute, setDispute] = useState<string | null>(null)
  const [reason, setReason] = useState('')
  const [sent, setSent] = useState(false)

  return (
    <>
      <PageHead title="Payments" sub="Milestone payments, history and receipts." />
      <DemoNote>This is a tracking screen with sample data. No money is processed, held or escrowed — a real payment provider would need to be integrated.</DemoNote>
      <div className="grid-3 mt">
        <Stat label="Project value" value={project.value} prefix="₹" tone="purple" />
        <Stat label="Paid" value={paid} prefix="₹" tone="green" />
        <Stat label="Pending" value={project.value - paid} prefix="₹" tone="amber" />
      </div>
      <Card spotlight={false} className="mt">
        <h3>Milestone payments &amp; history</h3>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Milestone</th><th>Amount</th><th>Status</th><th>Date</th><th>Receipt</th><th /></tr></thead>
            <tbody>
              {payments.map((p) => (
                <tr key={p.id}>
                  <td>{p.milestone}</td>
                  <td>{inr(p.amount)}</td>
                  <td><Badge tone={p.status === 'Paid' ? 'green' : 'amber'}>{p.status}</Badge></td>
                  <td>{p.date}</td>
                  <td>{p.receipt}</td>
                  <td><button className="btn ghost sm" onClick={() => { setDispute(p.milestone); setSent(false); setReason('') }}>Report issue</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
      {dispute && (
        <Card spotlight={false} className="mt">
          <h3>Report an issue — {dispute}</h3>
          {sent ? (
            <p className="ok">Your report was recorded in this demo. In a real product it would be sent to the other party and support.</p>
          ) : (
            <>
              <label className="field">Describe the problem<textarea rows={3} value={reason} onChange={(e) => setReason(e.target.value)} /></label>
              <div className="row gap">
                <button className="btn primary sm" disabled={reason.trim().length < 5} onClick={() => setSent(true)}>Submit report</button>
                <button className="btn ghost sm" onClick={() => setDispute(null)}>Cancel</button>
              </div>
            </>
          )}
        </Card>
      )}
    </>
  )
}
