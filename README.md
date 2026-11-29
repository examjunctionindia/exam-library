# EXAM LIBRARY

Independent student-facing physical library portal frontend.

## Frontend scope
- Responsive student portal for mobile, tablet, laptop, and desktop
- Student home dashboard and overview cards
- My Library information section with local search
- Illustrative seat availability map and seat summary
- Attendance overview and history placeholder
- Membership details placeholder
- Fees and payment summary, plus payment history placeholder
- Notifications list with local read/unread state
- General library rules page
- Help and support form preview
- Student profile form preview
- Light and dark appearance setting
- Student login, registration, and password-reset request page layouts
- Loading and not-found states

## Technology
- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- Framer Motion
- Lucide React

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Important: current limitations
This is a frontend-only preview. It does not yet authenticate users, create real accounts, send password-reset emails, store profile changes, reserve seats, record attendance, calculate fees, accept payments, send support requests, or load live notifications. The sample seat map and all dashboard values are illustrative only. Do not use this preview to make payments or assume a seat is reserved.

Database choice, backend services, payment provider, and role/access policies are intentionally deferred until separately reviewed and approved.

## Project separation
EXAM LIBRARY is independent. Do not connect this repository to EXAM JUNCTION's database, credentials, or deployment. Never commit real secrets or student personal data.
