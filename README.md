# Momentum Tasks

Momentum Tasks is a calming, motivation-forward daily planner built with React, Vite, and Tailwind CSS. Capture plans, keep focus with priority cues, and celebrate progress with smooth micro-interactions — all stored locally in your browser.

## Getting Started
- Install dependencies: `npm install`
- Start the dev server: `npm run dev`
- Build for production: `npm run build`
- Preview the production build: `npm run preview`
- Lint the project: `npm run lint`

The app persists state in `localStorage`, so your list survives refreshes. Clear storage or use the Import / Export tools to reset.

## Feature Highlights
- ✨ Motivational header with greeting, today’s date, and animating progress bar
- ⚡ Quick add form with optional notes, due date, and priority controls
- ✅ Complete, edit (modal), and delete tasks with confirmation feedback
- 🎯 Filters for status & priority plus sorting by due date, priority, or recency
- 🔔 Overdue & due-soon badges to surface what matters next
- 💾 Local persistence with debounced saves, plus Import / Export JSON backups
- 📱 Responsive layout with comfortable touch targets and keyboard shortcuts

## Keyboard Support
- `Enter` while focused on the “What’s the next move?” field adds the task
- `Esc` closes modals (edit, import/export)
- Tab/Shift+Tab traverse all controls with visible focus indicators

## Import / Export JSON
Open the **Import JSON** button in the header to:
1. Download or copy your current tasks as prettified JSON
2. Paste a JSON array of tasks (id, title, notes, dueDate, priority, completed, createdAt) to restore or share

Importing replaces the existing list, so export first if you need a backup.

## Sample Data
Three starter tasks (varying priority and due dates) help demonstrate overdue and due-soon badges the first time you open the app. You can remove them or clear storage at any point.

## Tech Stack
- React 19 + Vite tooling
- Tailwind CSS (utility-first styling)
- Heroicons for UI glyphs
- LocalStorage for persistence

Enjoy the momentum boost and tailor the experience to your routine!
