import PropTypes from 'prop-types'
import {
  CheckCircleIcon,
  PencilSquareIcon,
  TrashIcon,
  ClockIcon,
} from '@heroicons/react/24/outline'
import { formatDueDate, getBadges } from '../utils/taskUtils.js'

const PRIORITY_STYLES = {
  High: 'bg-priority-high/20 text-priority-high border border-priority-high/30',
  Medium: 'bg-priority-medium/20 text-priority-medium border border-priority-medium/30',
  Low: 'bg-priority-low/20 text-priority-low border border-priority-low/30',
}

export default function TaskItem({ task, onToggleComplete, onEdit, onDelete }) {
  const dueLabel = formatDueDate(task.dueDate)
  const badges = getBadges(task)

  return (
    <article
      className={`relative flex flex-col gap-4 rounded-3xl border border-brand-border bg-white/90 p-5 shadow-card transition hover:-translate-y-1 hover:shadow-lg focus-within:ring-2 focus-within:ring-brand-accent/40 ${
        task.completed ? 'opacity-75' : ''
      }`}
    >
      <div className="flex items-start gap-4">
        <button
          type="button"
          onClick={() => onToggleComplete(task.id)}
          aria-label={task.completed ? 'Mark task as active' : 'Mark task as completed'}
          className={`mt-1 flex h-9 w-9 items-center justify-center rounded-full border-2 transition ${
            task.completed
              ? 'border-brand-accent bg-brand-accent text-white'
              : 'border-slate-300 bg-white text-slate-400 hover:border-brand-accent hover:text-brand-accent'
          }`}
        >
          <CheckCircleIcon className="h-5 w-5" />
        </button>
        <div className="flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <h3
              className={`text-lg font-semibold ${
                task.completed ? 'text-slate-400 line-through decoration-2' : 'text-brand-base'
              }`}
            >
              {task.title}
            </h3>
            <span
              className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${
                PRIORITY_STYLES[task.priority]
              }`}
            >
              {task.priority} priority
            </span>
            {badges.map((badge) => (
              <span
                key={badge.label}
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${
                  badge.tone === 'overdue'
                    ? 'bg-priority-high/20 text-priority-high'
                    : 'bg-brand-accent/15 text-brand-accent-dark'
                }`}
              >
                <ClockIcon className="h-4 w-4" />
                {badge.label}
              </span>
            ))}
          </div>
          {task.notes ? (
            <p className="whitespace-pre-line text-sm text-slate-600">{task.notes}</p>
          ) : null}
          {dueLabel ? (
            <p className="flex items-center gap-2 text-sm font-medium text-slate-500">
              <ClockIcon className="h-4 w-4 text-brand-accent" />
              Due {dueLabel}
            </p>
          ) : null}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => onEdit(task)}
            className="rounded-full border border-transparent p-2 text-slate-400 transition hover:-translate-y-0.5 hover:border-brand-accent hover:bg-brand-surface/80 hover:text-brand-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
          >
            <PencilSquareIcon className="h-5 w-5" />
            <span className="sr-only">Edit task</span>
          </button>
          <button
            type="button"
            onClick={() => onDelete(task)}
            className="rounded-full border border-transparent p-2 text-slate-400 transition hover:-translate-y-0.5 hover:border-priority-high hover:bg-priority-high/10 hover:text-priority-high focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-priority-high"
          >
            <TrashIcon className="h-5 w-5" />
            <span className="sr-only">Delete task</span>
          </button>
        </div>
      </div>
    </article>
  )
}

export const TaskShape = PropTypes.shape({
  id: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  notes: PropTypes.string,
  dueDate: PropTypes.string,
  priority: PropTypes.oneOf(['High', 'Medium', 'Low']).isRequired,
  completed: PropTypes.bool.isRequired,
})

TaskItem.propTypes = {
  task: TaskShape.isRequired,
  onToggleComplete: PropTypes.func.isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
}
