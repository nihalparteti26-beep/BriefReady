# BriefReady (website redesign)

React + TypeScript + Vite. Run:

    npm install
    npm run dev

Production check: `npm run build`

## Pages
/ (landing) · /login · /signup · /app/dashboard (client + freelancer views, switch in sidebar)
/app/brief (Smart Brief Generator) · /app/project · /app/progress · /app/payments
/app/reviews · /app/messages (+ floating assistant orb) · /app/settings

## What is real vs demo
- Brief analysis: simple keyword rules in `src/lib/brief.ts`. NOT an AI model. Never invents requirements; every item shows its source quote.
- Assistant: scripted answers from the sample data, not an LLM.
- Login/signup: frontend only, no real authentication.
- Payments: tracking UI with sample data, no payment processing or escrow.
- Voice recording works in the browser (mic permission); recordings are not transcribed.
- Language setting is saved but the UI is not translated yet.
- Sample data lives in `src/lib/data.ts`. Progress is computed from task statuses.

## Design resources
Motion Sites (no Studio plan on the account), React Bits and 21st.dev were not reachable from the build environment.
The Split Text, Spotlight Card and Aurora effects in `src/components/ui.tsx` and `index.css` are
original implementations in the style of React Bits, not copied library source. To use the real ones:
    npx shadcn@latest add https://reactbits.dev/ts/tailwind/<Component>   (see reactbits.dev/get-started/installation)
    npx shadcn@latest add "https://21st.dev/r/<author>/<component>"       (needs Tailwind + shadcn set up)
