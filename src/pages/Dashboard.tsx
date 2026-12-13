import { useOutletContext } from 'react-router-dom'
import { Badge, Bar, Card, PageHead, Stat } from '../components/ui'
import { activity, inr, payments, progressOf, project, tasks } from '../lib/data'
import type { Role } from '../lib/data'

export default function Dashboard() {
  const { role } = useOutletContext<{ role: Role }>()
  const p = progressOf(tasks)
  const paid = payments.filter((x) => x.status === 'Paid').reduce((s, x) => s + x.amount, 0)
  const isClient = role === 'client'
  const approvals = isClient
    ? ['Approve visual design — Home', 'Approve milestone 2 payment']
    : ['Client approval: Home design', 'Client approval: wireframes v2']

  return (
    <>
      <PageHead title={isClient ? `Welcome back, ${project.client.name.split(' ')[0]}` : `Welcome back, ${project.freelancer.name.split(' ')[0]}`} sub={isClient ? 'Here is where your projects stand.' : 'Your work, deadlines and earnings at a glance.'} />
      <div className="grid-4">
        <Stat label="Active projects" value={1} tone="purple" />
        <Stat label="Completed projects" value={3} tone="green" />
        <Stat label="Pending tasks" value={p.pending} tone="amber" hint={`${p.delayed} delayed`} />
        <Stat label={isClient ? 'Total payments' : 'Earnings'} value={paid} prefix="₹" tone="cyan" hint={`of ${inr(project.value)}`} />
      </div>

      <div className="grid-2 mt">
        <Card spotlight={false}>
          <h3>{isClient ? 'Recent projects' : 'Active project'}</h3>
          <div className="proj-row">
            <div>
              <strong>{project.name}</strong>
              <div className="muted small">{isClient ? `Freelancer: ${project.freelancer.name}` : `Client: ${project.client.name}`}</div>
            </div>
            <Badge tone="purple">In progress</Badge>
          </div>
          <Bar pct={p.pct} />
          <div className="muted small">{p.pct}% complete · {p.done}/{p.total} tasks</div>
        </Card>

        <Card spotlight={false}>
          <h3>{isClient ? 'Pending approvals' : 'Pending client approvals'}</h3>
          <ul className="list">
            {approvals.map((a) => (
              <li key={a}><span>{a}</span><Badge tone="amber">Waiting</Badge></li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="grid-2 mt">
        {!isClient && (
          <Card spotlight={false}>
            <h3>Upcoming deadlines</h3>
            <ul className="list">
              {tasks.filter((t) => t.status !== 'done').slice(0, 4).map((t) => (
                <li key={t.id}><span>{t.title}</span><span className="muted small">{t.due}</span></li>
              ))}
            </ul>
          </Card>
        )}
        <Card spotlight={false} className={isClient ? 'span-2' : ''}>
          <h3>Recent activity</h3>
          <ul className="timeline">
            {activity.map((a) => (
              <li key={a.id}><span>{a.text}</span><em className="muted small">{a.time}</em></li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  )
}
