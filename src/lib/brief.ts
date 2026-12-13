// Rule-based requirement analyzer. This is a DEMO: simple keyword rules, NOT an AI model.
// It never invents requirements: every item carries the exact quote it came from,
// and "missing" items are only gaps, never assumptions.

export type Status = 'confirmed' | 'unclear' | 'missing'

export interface Requirement {
  id: string
  status: Status
  label: string
  quote: string // original text from the client message ('' for missing items)
  note: string // why it has this status
  question: string // clarification question to ask
}

const VAGUE: { re: RegExp; label: string; question: string }[] = [
  { re: /\bmodern\b/i, label: 'Modern design', question: 'What does "modern" mean to you? Can you share 2–3 websites you like?' },
  { re: /\b(quick(ly)?|fast|asap|urgent(ly)?|soon)\b/i, label: 'Speed / timeline', question: 'What is the exact deadline date for delivery?' },
  { re: /\b(nice|good|beautiful|attractive|cool|clean|simple|professional|premium)\b/i, label: 'Visual quality', question: 'Which style or examples define "good looking" for this project?' },
  { re: /\b(cheap|affordable|low[- ]cost)\b/i, label: 'Budget expectation', question: 'What is your budget range for this project?' },
  { re: /\b(user[- ]friendly|easy to use|intuitive)\b/i, label: 'Ease of use', question: 'Who are the main users and what should they be able to do easily?' },
  { re: /\b(few|some|several|many|lots of)\b/i, label: 'Vague quantity', question: 'Can you give an exact number or list for this?' },
]

const CONFIRMED: { re: RegExp; label: (m: RegExpMatchArray) => string }[] = [
  { re: /\b(\d+)\s*(pages?|screens?|sections?|features?|languages?)\b/i, label: (m) => `${m[1]} ${m[2].toLowerCase()}` },
  { re: /\bmobile[- ]friendly\b|\bresponsive\b/i, label: () => 'Mobile friendly / responsive' },
  { re: /\b(e-?commerce|online store|payment gateway|login|sign ?up|admin panel|blog|contact form|dashboard)\b/i, label: (m) => `Includes: ${m[1].toLowerCase()}` },
  { re: /\b(react|wordpress|shopify|flutter|django|node|next\.?js|vue|angular)\b/i, label: (m) => `Technology: ${m[1]}` },
  { re: /\b(by|before|on)\s+(\d{1,2}(st|nd|rd|th)?\s+\w+|\w+\s+\d{1,2}(st|nd|rd|th)?|next\s+\w+|\d{1,2}[/-]\d{1,2}([/-]\d{2,4})?)/i, label: (m) => `Deadline: ${m[0]}` },
  { re: /(₹|rs\.?|inr|\$|usd|€)\s?\d[\d,]*(\.\d+)?|\b\d[\d,]*\s?(rupees|dollars|usd|inr)\b/i, label: (m) => `Budget: ${m[0]}` },
]

const GAPS: { key: string; label: string; re: RegExp; question: string }[] = [
  { key: 'content', label: 'Content responsibility', re: /\b(content|copy|text|images?|photos?|logo|branding|assets?)\b/i, question: 'Who will provide the text, images and logo — you or the freelancer?' },
  { key: 'deadline', label: 'Exact deadline', re: /\b(deadline|by\s+\w+|before\s+\w+|\d{1,2}[/-]\d{1,2}|within\s+\d+\s+(days?|weeks?))\b/i, question: 'What is the exact deadline date for delivery?' },
  { key: 'budget', label: 'Budget', re: /(₹|rs\.?|inr|\$|usd|€|budget|price|cost|pay)/i, question: 'What is the total budget, and how should payments be split?' },
  { key: 'reference', label: 'Design references', re: /\b(reference|example|like\s+\w+\.com|inspired|similar to|figma|mockup)\b/i, question: 'Can you share reference websites or a design file?' },
  { key: 'hosting', label: 'Hosting & domain', re: /\b(host(ing)?|domain|server|deploy)\b/i, question: 'Do you already have hosting and a domain, or should the freelancer arrange them?' },
  { key: 'revisions', label: 'Number of revisions', re: /\b(revisions?|changes|edits)\b/i, question: 'How many rounds of revisions are included?' },
]

function splitClauses(text: string): string[] {
  return text
    .split(/[.;\n!?]+|,\s*(?:and\s+)?|\band\b/i)
    .map((s) => s.trim())
    .filter((s) => s.length > 2)
}

export function analyzeMessage(message: string): Requirement[] {
  const text = message.trim()
  if (!text) return []
  const out: Requirement[] = []
  const seen = new Set<string>()
  const add = (r: Omit<Requirement, 'id'>) => {
    const k = `${r.status}:${r.label.toLowerCase()}`
    if (seen.has(k)) return
    seen.add(k)
    out.push({ ...r, id: `r${out.length + 1}` })
  }

  for (const clause of splitClauses(text)) {
    for (const c of CONFIRMED) {
      const m = clause.match(c.re)
      if (m) {
        add({
          status: 'confirmed',
          label: c.label(m),
          quote: clause,
          note: 'Stated explicitly by the client.',
          question: '',
        })
      }
    }
    for (const v of VAGUE) {
      if (v.re.test(clause)) {
        add({
          status: 'unclear',
          label: v.label,
          quote: clause,
          note: 'Subjective or not measurable. Needs clarification before work starts.',
          question: v.question,
        })
      }
    }
  }

  for (const g of GAPS) {
    if (!g.re.test(text)) {
      add({
        status: 'missing',
        label: g.label,
        quote: '',
        note: 'Not mentioned anywhere in the client message.',
        question: g.question,
      })
    }
  }
  return out
}

export function questionsFrom(reqs: Requirement[]): string[] {
  return Array.from(new Set(reqs.filter((r) => r.question).map((r) => r.question)))
}

export function briefAsText(message: string, reqs: Requirement[]): string {
  const block = (s: Status, title: string) => {
    const items = reqs.filter((r) => r.status === s)
    if (!items.length) return ''
    return `${title}\n${items.map((r) => `- ${r.label}${r.quote ? ` (client said: "${r.quote}")` : ''}`).join('\n')}\n`
  }
  return [
    'PROJECT BRIEF',
    '',
    'Original client message:',
    `"${message}"`,
    '',
    block('confirmed', 'CONFIRMED'),
    block('unclear', 'UNCLEAR — needs clarification'),
    block('missing', 'MISSING — not mentioned'),
  ]
    .filter((s) => s !== '')
    .join('\n')
}
