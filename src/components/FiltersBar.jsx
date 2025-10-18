import PropTypes from 'prop-types'
import { FunnelIcon } from '@heroicons/react/24/outline'
import { PRIORITY_OPTIONS, SORT_OPTIONS, STATUS_OPTIONS } from '../utils/taskUtils.js'

export default function FiltersBar({
  statusFilter,
  priorityFilter,
  sortOption,
  onStatusChange,
  onPriorityChange,
  onSortChange,
  onClear,
}) {
  const hasActiveFilter = statusFilter !== 'All' || priorityFilter !== 'All' || sortOption !== 'createdDesc'

  return (
    <section className="flex flex-col gap-4 rounded-3xl border border-dashed border-brand-border/70 bg-white/70 px-5 py-4 shadow-sm backdrop-blur">
      <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
        <FunnelIcon className="h-5 w-5 text-brand-accent" />
        Refine focus
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <fieldset>
          <legend className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500">
            Status
          </legend>
          <div className="flex flex-wrap gap-2">
            {STATUS_OPTIONS.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => onStatusChange(option.id)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  statusFilter === option.id
                    ? 'bg-brand-gradient text-white shadow-md shadow-brand-accent/40'
                    : 'border border-brand-border bg-white/90 text-slate-600 hover:border-brand-accent hover:text-brand-accent'
                }`}
                aria-pressed={statusFilter === option.id}
              >
                {option.label}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500">
            Priority
          </legend>
          <div className="flex flex-wrap gap-2">
            {PRIORITY_OPTIONS.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => onPriorityChange(option.id)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  priorityFilter === option.id
                    ? 'bg-brand-gradient text-white shadow-md shadow-brand-accent/40'
                    : 'border border-brand-border bg-white/90 text-slate-600 hover:border-brand-accent hover:text-brand-accent'
                }`}
                aria-pressed={priorityFilter === option.id}
              >
                {option.label}
              </button>
            ))}
          </div>
        </fieldset>
        <div className="space-y-2">
          <label htmlFor="sort-option" className="text-xs font-medium uppercase tracking-wide text-slate-500">
            Sort
          </label>
          <select
            id="sort-option"
            value={sortOption}
            onChange={(event) => onSortChange(event.target.value)}
            className="w-full rounded-2xl border border-brand-border bg-white px-4 py-2.5 text-sm text-slate-600 shadow-sm outline-none transition focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/30"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={onClear}
            className={`text-sm font-medium transition ${
              hasActiveFilter
                ? 'text-brand-accent hover:text-brand-accent-dark'
                : 'text-slate-400 hover:text-slate-500'
            }`}
          >
            Reset filters
          </button>
        </div>
      </div>
    </section>
  )
}

FiltersBar.propTypes = {
  statusFilter: PropTypes.string.isRequired,
  priorityFilter: PropTypes.string.isRequired,
  sortOption: PropTypes.string.isRequired,
  onStatusChange: PropTypes.func.isRequired,
  onPriorityChange: PropTypes.func.isRequired,
  onSortChange: PropTypes.func.isRequired,
  onClear: PropTypes.func.isRequired,
}
