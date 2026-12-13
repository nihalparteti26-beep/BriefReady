import { Badge, Bar, Card, PageHead, Ring } from '../components/ui'
import { activity, files, milestones, progressOf, project, tasks } from '../lib/data'
import type { TaskStatus } from '../lib/data'

const TONE: Record<TaskStatus, 'green' | 'purple' | 'grey' | 'red'> = { done: 'green', progress: 'purple', todo: 'grey', delayed: 'red' }
const LABEL: Record<TaskStatus, string> = { done: 'Done', progress: 'In progress', todo: 'To do', delayed: 'Delayed' }

export function Project() {
  return (
    <>
      <PageHead title={project.name} sub={project.overview} />
      <div className="grid-2">
        <Card spotlight={false}>
          <h3>People</h3>
          <ul className="list">
            <li><span>Client</span><span>{project.client.name}<br /><span className="muted small">{project.client.email}</span></span></li>
            <li><span>Freelancer</span><span>{project.freelancer.name}<br /><span className="muted small">{project.freelancer.email}</span></span></li>
            <li><span>Deadline</span><span>{project.deadline}</span></li>
          </ul>
        </Card>
        <Card spotlight={false}>
          <h3>Approved brief</h3>
          <ul className="checks">{project.approvedBrief.map((b) => <li key={b}>{b}</li>)}</ul>
        </Card>
      </div>
      <div className="grid-2 mt">
        <Card spotlight={false}>
          <h3>Tasks</h3>
          <ul className="list">
            {tasks.map((t) => (
              <li key={t.id}><span>{t.title}<br /><span className="muted small">{t.owner} · due {t.due}</span></span><Badge tone={TONE[t.status]}>{LABEL[t.status]}</Badge></li>
            ))}
          </ul>
        </Card>
        <div className="stack">
          <Card spotlight={false}>
            <h3>Milestones</h3>
            {milestones.map((m) => {
              const pct = progressOf(tasks.filter((t) => m.taskIds.includes(t.id))).pct
              return (
                <div key={m.id} className="ms"><div className="row between"><span>{m.title}</span><span className="muted small">{pct}%</span></div><Bar pct={pct} tone={pct === 100 ? 'green' : 'purple'} /></div>
              )
            })}
          </Card>
          <Card spotlight={false}>
            <h3>Files</h3>
            <ul className="list">{files.map((f) => <li key={f.name}><span>📄 {f.name}</span><span className="muted small">{f.size} · {f.by}</span></li>)}</ul>
          </Card>
        </div>
      </div>
      <Card spotlight={false} className="mt">
        <h3>Activity timeline</h3>
        <ul className="timeline">{activity.map((a) => <li key={a.id}><span>{a.text}</span><em className="muted small">{a.time}</em></li>)}</ul>
      </Card>
    </>
  )
}

export function Scoreboard() {
  const p = progressOf(tasks)
  return (
    <>
      <PageHead title="Progress Scoreboard" sub="Calculated live from the task statuses below." />
      <div className="grid-2">
        <Card spotlight={false} className="center-card">
          <Ring pct={p.pct} size={170} />
          <div className="muted small">Deadline: {project.deadline}</div>
        </Card>
        <Card spotlight={false}>
          <div className="score-grid">
            <div><div className="big">{p.total}</div><div className="muted small">Total tasks</div></div>
            <div><div className="big green">{p.done}</div><div className="muted small">Completed</div></div>
            <div><div className="big amber">{p.pending}</div><div className="muted small">Pending</div></div>
            <div><div className="big red">{p.delayed}</div><div className="muted small">Delayed</div></div>
          </div>
        </Card>
      </div>
      <Card spotlight={false} className="mt">
        <h3>Milestone progress</h3>
        {milestones.map((m) => {
          const pct = progressOf(tasks.filter((t) => m.taskIds.includes(t.id))).pct
          return (
            <div key={m.id} className="ms"><div className="row between"><span>{m.title}</span><span className="muted small">{pct}%</span></div><Bar pct={pct} tone={pct === 100 ? 'green' : 'cyan'} /></div>
          )
        })}
      </Card>
    </>
  )
}
