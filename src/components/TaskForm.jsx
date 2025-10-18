import { useEffect, useState } from 'react'
import PropTypes from 'prop-types'
import { FunnelIcon } from '@heroicons/react/24/outline'
import { PRIORITY_LABELS } from '../utils/taskUtils.js'

const EMPTY_FORM = {
  title: '',
  notes: '',
  dueDate: '',
  priority: 'Medium',
  completed: false,
}

export default function TaskForm({
  initialTask = EMPTY_FORM,
  onSubmit,
  onCancel,
  variant = 'inline',
  submitLabel = 'Add task',
  autoFocus = true,
  idPrefix = 'task',
}) {
  const [formValues, setFormValues] = useState(() => ({
    ...EMPTY_FORM,
    ...initialTask,
  }))
  const [showAdvanced, setShowAdvanced] = useState(variant === 'modal')
  const [error, setError] = useState('')

  useEffect(() => {
    setFormValues({ ...EMPTY_FORM, ...initialTask })
    setShowAdvanced(variant === 'modal')
  }, [initialTask, variant])

  const handleChange = (field, value) => {
    setFormValues((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const trimmedTitle = formValues.title.trim()
    const trimmedNotes = formValues.notes.trim()

    if (!trimmedTitle) {
      setError('Let’s give this task a title.')
      return
    }

    const safeTitle = trimmedTitle.slice(0, 100)
    const safeNotes = trimmedNotes.slice(0, 500)
    const payload = {
      ...formValues,
      title: safeTitle,
      notes: safeNotes,
    }

    onSubmit(payload)

    if (variant === 'inline') {
      setFormValues(EMPTY_FORM)
      setShowAdvanced(false)
    }
    setError('')
  }

  const { title, notes, dueDate, priority } = formValues

  const titleId = `${idPrefix}-title`
  const notesId = `${idPrefix}-notes`
  const dueDateId = `${idPrefix}-due-date`
  const advancedId = `${idPrefix}-advanced`

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl bg-white/80 p-5 shadow-card ring-1 ring-brand-border/60 backdrop-blur-md transition focus-within:ring-brand-accent/60 md:p-6"
    >
      <div className="flex flex-col gap-3 md:flex-row md:items-start">
        <div className="flex-1">
          <label htmlFor={titleId} className="sr-only">
            Task title
          </label>
          <input
            id={titleId}
            name="title"
            value={title}
            onChange={(event) => handleChange('title', event.target.value)}
            placeholder="What’s the next move?"
            maxLength={100}
            autoFocus={autoFocus}
            className="w-full rounded-2xl border border-brand-border bg-white px-4 py-3 text-base font-medium text-brand-base shadow-sm outline-none transition focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/30"
          />
          {error ? <p className="mt-2 text-sm text-priority-high">{error}</p> : null}
        </div>
        <div className="flex items-center gap-3">
          {variant === 'inline' ? (
            <button
              type="button"
              onClick={() => setShowAdvanced((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-full border border-transparent bg-slate-100/80 px-4 py-2 text-sm font-medium text-slate-600 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-accent hover:bg-white hover:text-brand-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
              aria-expanded={showAdvanced}
              aria-controls={advancedId}
            >
              <FunnelIcon className="h-4 w-4" />
              More options
            </button>
          ) : null}
          <button
            type="submit"
            className="rounded-full bg-brand-gradient px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-accent/40 transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent-dark"
          >
            {submitLabel}
          </button>
        </div>
      </div>

      <div
        id={advancedId}
        className={`${showAdvanced ? 'mt-5 grid grid-cols-1 gap-4 md:grid-cols-3' : 'hidden'}`}
      >
        <div className="space-y-2">
          <label htmlFor={notesId} className="text-sm font-medium text-slate-600">
            Notes <span className="text-slate-400">(optional)</span>
          </label>
          <textarea
            id={notesId}
            name="notes"
            value={notes}
            onChange={(event) => handleChange('notes', event.target.value)}
            maxLength={500}
            rows={variant === 'modal' ? 4 : 3}
            className="w-full rounded-2xl border border-brand-border bg-white px-4 py-3 text-sm text-slate-700 shadow-sm outline-none transition focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/30"
            placeholder="Add colour, links, or supporting ideas…"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor={dueDateId} className="text-sm font-medium text-slate-600">
            Due date
          </label>
          <input
            id={dueDateId}
            name="dueDate"
            type="date"
            value={dueDate}
            onChange={(event) => handleChange('dueDate', event.target.value)}
            className="w-full rounded-2xl border border-brand-border bg-white px-4 py-3 text-sm text-slate-700 shadow-sm outline-none transition focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/30"
          />
          <p className="text-xs text-slate-400">Keep it realistic — due soon tasks will be flagged.</p>
        </div>
        <div className="space-y-2">
          <span className="text-sm font-medium text-slate-600">Priority</span>
          <div className="grid grid-cols-3 gap-2">
            {PRIORITY_LABELS.map((label) => (
              <label
                key={label}
                className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border px-3 py-3 text-sm font-medium shadow-sm transition ${
                  priority === label
                    ? 'border-transparent bg-brand-gradient text-white shadow-md'
                    : 'border-brand-border bg-white text-slate-600 hover:border-brand-accent hover:text-brand-accent'
                }`}
              >
                <input
                  type="radio"
                  name="priority"
                  value={label}
                  checked={priority === label}
                  onChange={(event) => handleChange('priority', event.target.value)}
                  className="sr-only"
                />
                {label}
              </label>
            ))}
          </div>
        </div>
      </div>

      {variant === 'modal' && onCancel ? (
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-full border border-brand-border px-4 py-2 text-sm font-medium text-slate-600 transition hover:-translate-y-0.5 hover:border-brand-accent hover:text-brand-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-full bg-brand-gradient px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-accent/40 transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent-dark"
          >
            {submitLabel}
          </button>
        </div>
      ) : null}
    </form>
  )
}

TaskForm.propTypes = {
  initialTask: PropTypes.shape({
    id: PropTypes.string,
    title: PropTypes.string,
    notes: PropTypes.string,
    dueDate: PropTypes.string,
    priority: PropTypes.oneOf(PRIORITY_LABELS),
    completed: PropTypes.bool,
  }),
  onSubmit: PropTypes.func.isRequired,
  onCancel: PropTypes.func,
  variant: PropTypes.oneOf(['inline', 'modal']),
  submitLabel: PropTypes.string,
  autoFocus: PropTypes.bool,
  idPrefix: PropTypes.string,
}
