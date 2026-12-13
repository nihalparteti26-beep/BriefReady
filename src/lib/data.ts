// Sample data for the demo. Replace with API calls when a backend exists.

export type Role = 'client' | 'freelancer'
export type TaskStatus = 'done' | 'progress' | 'todo' | 'delayed'

export interface Task {
  id: string
  title: string
  status: TaskStatus
  due: string
  owner: string
}

export const project = {
  name: 'Aarav Studio Website',
  client: { name: 'Aarav Mehta', email: 'aarav@example.com' },
  freelancer: { name: 'Nisha Rao', email: 'nisha@example.com' },
  deadline: '2027-01-20',
  value: 60000,
  overview: 'A 5-page, mobile-friendly marketing website for a design studio.',
  approvedBrief: [
    '5 pages: Home, About, Services, Portfolio, Contact',
    'Mobile friendly',
    'Reference style: 3 websites shared by client',
    'Content: client provides text and images',
  ],
}

export const tasks: Task[] = [
  { id: 't1', title: 'Collect brand assets', status: 'done', due: '2026-12-05', owner: 'Client' },
  { id: 't2', title: 'Wireframes for 5 pages', status: 'done', due: '2026-12-10', owner: 'Freelancer' },
  { id: 't3', title: 'Visual design — Home', status: 'done', due: '2026-12-14', owner: 'Freelancer' },
  { id: 't4', title: 'Visual design — inner pages', status: 'progress', due: '2026-12-20', owner: 'Freelancer' },
  { id: 't5', title: 'Provide portfolio images', status: 'delayed', due: '2026-12-08', owner: 'Client' },
  { id: 't6', title: 'Build responsive layouts', status: 'todo', due: '2027-01-05', owner: 'Freelancer' },
  { id: 't7', title: 'Contact form integration', status: 'todo', due: '2027-01-10', owner: 'Freelancer' },
  { id: 't8', title: 'Final review & launch', status: 'todo', due: '2027-01-20', owner: 'Both' },
]

export const milestones = [
  { id: 'm1', title: 'Discovery & wireframes', taskIds: ['t1', 't2'], amount: 15000 },
  { id: 'm2', title: 'Visual design', taskIds: ['t3', 't4', 't5'], amount: 20000 },
  { id: 'm3', title: 'Development', taskIds: ['t6', 't7'], amount: 20000 },
  { id: 'm4', title: 'Launch', taskIds: ['t8'], amount: 5000 },
]

export const payments = [
  { id: 'p1', milestone: 'Discovery & wireframes', amount: 15000, status: 'Paid', date: '2026-12-11', receipt: 'RCPT-0001' },
  { id: 'p2', milestone: 'Visual design', amount: 20000, status: 'Pending', date: '—', receipt: '—' },
  { id: 'p3', milestone: 'Development', amount: 20000, status: 'Pending', date: '—', receipt: '—' },
  { id: 'p4', milestone: 'Launch', amount: 5000, status: 'Pending', date: '—', receipt: '—' },
]

export const files = [
  { name: 'brand-guidelines.pdf', size: '2.4 MB', by: 'Aarav' },
  { name: 'wireframes-v2.fig', size: '8.1 MB', by: 'Nisha' },
  { name: 'home-design.png', size: '1.2 MB', by: 'Nisha' },
]

export const activity = [
  { id: 'a1', text: 'Nisha completed "Visual design — Home"', time: '2h ago' },
  { id: 'a2', text: 'Aarav approved the brief', time: '1d ago' },
  { id: 'a3', text: 'Payment of ₹15,000 marked as paid', time: '2d ago' },
  { id: 'a4', text: '"Provide portfolio images" is past its due date', time: '4d ago' },
]

export const reviews = [
  { id: 'r1', from: 'Aarav Mehta', to: 'Nisha Rao', rating: 5, text: 'Clear communication and the brief saved us many back-and-forths.', date: '2026-11-02', side: 'client' },
  { id: 'r2', from: 'Nisha Rao', to: 'Aarav Mehta', rating: 4, text: 'Responsive client. Assets arrived a little late but everything was clear.', date: '2026-11-03', side: 'freelancer' },
  { id: 'r3', from: 'Kabir Shah', to: 'Nisha Rao', rating: 5, text: 'Delivered exactly what was agreed in the brief.', date: '2026-09-18', side: 'client' },
]

export const messages = [
  { id: 'c1', from: 'Nisha', mine: false, kind: 'text', text: 'Hi Aarav! Home page design is ready for your review.', time: '10:02' },
  { id: 'c2', from: 'You', mine: true, kind: 'text', text: 'Looks great. I will send the portfolio images today.', time: '10:05' },
  { id: 'c3', from: 'Nisha', mine: false, kind: 'voice', text: 'Voice note · 0:24', time: '10:07' },
  { id: 'c4', from: 'Nisha', mine: false, kind: 'file', text: 'home-design.png · 1.2 MB', time: '10:08' },
]

export const languages = ['English', 'Hindi', 'Hinglish', 'Marathi', 'Gujarati', 'Bengali', 'Tamil', 'Telugu']

export function progressOf(list: Task[]) {
  const total = list.length
  const done = list.filter((t) => t.status === 'done').length
  const delayed = list.filter((t) => t.status === 'delayed').length
  const pending = total - done
  const pct = total === 0 ? 0 : Math.round((done / total) * 100)
  return { total, done, delayed, pending, pct }
}

export const inr = (n: number) => '₹' + n.toLocaleString('en-IN')
