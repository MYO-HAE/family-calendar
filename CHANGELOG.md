# Family Scheduler - Nightly Build Night 1

## What I Changed
Built the Family Scheduler MVP scaffold with:

### Core Files
- `package.json` — Next.js 14 + Framer Motion + Tailwind + date-fns
- `tailwind.config.ts` — Custom colors for each family member, dark mode, animations
- `src/app/layout.tsx` — App layout with Inter font, PWA-ready
- `src/app/globals.css` — Glass effects, custom scrollbar, hover glow
- `src/app/page.tsx` — Main calendar page with state management

### Components
- `Header.tsx` — Navigation, view toggle (일/주/월), add event button
- `WeekView.tsx` — 7-day grid view with hour slots, animated events
- `MemberAvatar.tsx` — Color-coded family member avatars with selection

### Design Features ✨
- **Dark mode** — Slate/indigo color palette
- **Glass morphism** — Cards with backdrop blur
- **Smooth animations** — Framer Motion on all interactions
- **Family colors** — David (blue), Seoyoung (pink), Kaitlyn (purple), Aaron (green)
- **Responsive** — Works on mobile and desktop
- **Korean + English** — 김씨네 캘린더 / Kim Family Calendar

## How to Run
```bash
cd /Users/davidkim/.openclaw/workspace/family-scheduler
npm run dev
```
Then open http://localhost:3000

## What to Expect
- Header with "김씨네 캘린더" logo and navigation
- Week view showing Mon-Sun with hour slots (6am-10pm)
- Family member avatars with click-to-filter
- Sample events (school, meetings, activities) with animations
- Smooth page transitions between views
- Day/Month views show "coming soon" placeholder

## Sample Data
Includes demo events:
- Kaitlyn & Aaron: 학교 (school) 8:00-15:00
- David: 미팅 (meeting) 10:00-11:00
- Kaitlyn: 학원 (hagwon) 16:00-18:00
- Seoyoung: 요가 (yoga) 9:00-10:00

## Night 2 Plan
- Add event modal (form with member picker, time picker)
- Day view
- Local storage for events (before Supabase)

## Night 3 Plan
- Recurring events (RRule support)
- Month view
- Edit/delete events

## Night 4 Plan
- Supabase backend
- Availability finder

## Night 5 Plan
- PWA setup (installable)
- Deploy to Vercel
