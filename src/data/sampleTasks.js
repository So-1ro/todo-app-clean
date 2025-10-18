const DAYS = 86_400_000

const makeDate = (offset) => {
  const date = new Date()
  date.setHours(0, 0, 0, 0)
  date.setTime(date.getTime() + offset * DAYS)
  return date.toISOString().slice(0, 10)
}

const safeRandomId = () => {
  try {
    if (typeof globalThis.crypto?.randomUUID === 'function') {
      return globalThis.crypto.randomUUID()
    }
  } catch {
    // no-op; fallback below
  }
  return `task-${Math.random().toString(36).slice(2, 11)}`
}

export function getSampleTasks() {
  const now = new Date()
  const isoNow = now.toISOString()

  return [
    {
      id: safeRandomId(),
      title: 'Plan the day with intention',
      notes: 'Review key outcomes and pick one highlight activity.',
      dueDate: makeDate(0),
      priority: 'High',
      completed: false,
      createdAt: isoNow,
    },
    {
      id: safeRandomId(),
      title: 'Deep focus block',
      notes: '60-minute focus sprint on the toughest task.',
      dueDate: makeDate(1),
      priority: 'Medium',
      completed: false,
      createdAt: isoNow,
    },
    {
      id: safeRandomId(),
      title: 'Gratitude note',
      notes: 'Send a quick thank-you message to someone who helped recently.',
      dueDate: makeDate(-2),
      priority: 'Low',
      completed: true,
      createdAt: isoNow,
    },
  ]
}
