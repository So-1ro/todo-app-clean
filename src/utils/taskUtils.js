const safeRandomId = () => {
  try {
    if (typeof globalThis.crypto?.randomUUID === 'function') {
      return globalThis.crypto.randomUUID()
    }
  } catch (_) {
    // ignore and use fallback
  }
  return `task-${Math.random().toString(36).slice(2, 11)}`
}

const PRIORITY_ORDER = {
  High: 0,
  Medium: 1,
  Low: 2,
}

const SORT_STRATEGIES = {
  dueDateAsc: 'dueDateAsc',
  dueDateDesc: 'dueDateDesc',
  priority: 'priority',
  createdDesc: 'createdDesc',
}

const STATUS_FILTERS = {
  All: 'All',
  Active: 'Active',
  Completed: 'Completed',
}

export const PRIORITY_LABELS = ['High', 'Medium', 'Low']

export function filterTasks(tasks, statusFilter = STATUS_FILTERS.All, priorityFilter = 'All') {
  return tasks.filter((task) => {
    const statusMatch =
      statusFilter === STATUS_FILTERS.All ||
      (statusFilter === STATUS_FILTERS.Active && !task.completed) ||
      (statusFilter === STATUS_FILTERS.Completed && task.completed)

    const priorityMatch = priorityFilter === 'All' || task.priority === priorityFilter

    return statusMatch && priorityMatch
  })
}

export function sortTasks(tasks, strategy = SORT_STRATEGIES.dueDateAsc) {
  const sorted = [...tasks]

  switch (strategy) {
    case SORT_STRATEGIES.dueDateAsc:
      sorted.sort((a, b) => compareDueDates(a, b))
      break
    case SORT_STRATEGIES.dueDateDesc:
      sorted.sort((a, b) => compareDueDates(a, b) * -1)
      break
    case SORT_STRATEGIES.priority:
      sorted.sort((a, b) => {
        const priorityComparison = PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]
        return priorityComparison !== 0 ? priorityComparison : compareDueDates(a, b)
      })
      break
    case SORT_STRATEGIES.createdDesc:
    default:
      sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      break
  }

  return sorted
}

export function getProgress(tasks) {
  if (!tasks.length) return 0
  const completed = tasks.filter((task) => task.completed).length
  return Math.round((completed / tasks.length) * 100)
}

export function getBadges(task) {
  const badges = []
  if (!task.dueDate || task.completed) return badges

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const due = new Date(task.dueDate)
  if (Number.isNaN(due.getTime())) return badges

  const msInDay = 86_400_000
  const diffInDays = Math.floor((due.setHours(0, 0, 0, 0) - today.getTime()) / msInDay)

  if (diffInDays < 0) {
    badges.push({ label: 'Overdue', tone: 'overdue' })
  } else if (diffInDays <= 3) {
    badges.push({ label: diffInDays === 0 ? 'Due today' : 'Due soon', tone: 'due-soon' })
  }

  return badges
}

export function formatDueDate(dateString) {
  if (!dateString) return null
  const date = new Date(dateString)
  if (Number.isNaN(date.getTime())) return null
  return date.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    weekday: 'short',
  })
}

export function clampTaskFields(task) {
  const trimmedTitle = task.title.trim().slice(0, 100)
  const trimmedNotes = task.notes ? task.notes.trim().slice(0, 500) : ''

  return {
    ...task,
    title: trimmedTitle,
    notes: trimmedNotes,
  }
}

export function ensureTaskShape(rawTask) {
  if (!rawTask || typeof rawTask !== 'object') {
    throw new Error('Invalid task format')
  }

  const base = {
    id: typeof rawTask.id === 'string' && rawTask.id ? rawTask.id : safeRandomId(),
    title: typeof rawTask.title === 'string' ? rawTask.title : '',
    notes: typeof rawTask.notes === 'string' ? rawTask.notes : '',
    dueDate: typeof rawTask.dueDate === 'string' ? rawTask.dueDate : '',
    priority: ['High', 'Medium', 'Low'].includes(rawTask.priority) ? rawTask.priority : 'Medium',
    completed: Boolean(rawTask.completed),
    createdAt:
      typeof rawTask.createdAt === 'string' && !Number.isNaN(new Date(rawTask.createdAt).getTime())
        ? rawTask.createdAt
        : new Date().toISOString(),
  }

  if (!base.title.trim()) {
    throw new Error('Task title is required')
  }

  return clampTaskFields(base)
}

function compareDueDates(a, b) {
  if (!a.dueDate && !b.dueDate) return 0
  if (!a.dueDate) return 1
  if (!b.dueDate) return -1
  return new Date(a.dueDate) - new Date(b.dueDate)
}

export const SORT_OPTIONS = [
  { id: SORT_STRATEGIES.createdDesc, label: 'Created (new → old)' },
  { id: SORT_STRATEGIES.dueDateAsc, label: 'Due date (soonest)' },
  { id: SORT_STRATEGIES.dueDateDesc, label: 'Due date (latest)' },
  { id: SORT_STRATEGIES.priority, label: 'Priority (High → Low)' },
]

export const STATUS_OPTIONS = [
  { id: STATUS_FILTERS.All, label: 'All' },
  { id: STATUS_FILTERS.Active, label: 'Active' },
  { id: STATUS_FILTERS.Completed, label: 'Completed' },
]

export const PRIORITY_OPTIONS = [
  { id: 'All', label: 'All' },
  { id: 'High', label: 'High' },
  { id: 'Medium', label: 'Medium' },
  { id: 'Low', label: 'Low' },
]

export { safeRandomId }
