import PropTypes from 'prop-types'

export default function EmptyState({ onCreate }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-brand-border/70 bg-white/80 px-6 py-16 text-center shadow-inner">
      <svg
        width="160"
        height="120"
        viewBox="0 0 160 120"
        className="mb-6 text-brand-accent/40"
        role="presentation"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="card" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.6" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <rect x="20" y="20" width="120" height="80" rx="18" fill="url(#card)" />
        <path
          d="M42 52h76M42 68h48"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
          strokeOpacity="0.3"
        />
        <circle cx="62" cy="84" r="6" fill="currentColor" fillOpacity="0.35" />
      </svg>
      <h3 className="mb-2 text-2xl font-semibold text-brand-base">Design your day</h3>
      <p className="mb-6 max-w-sm text-sm text-slate-500">
        Capture the tasks that move the needle forward. A focused list keeps your momentum thriving.
      </p>
      <button
        type="button"
        onClick={onCreate}
        className="rounded-full bg-brand-gradient px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-accent/40 transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent-dark"
      >
        Add your first task
      </button>
    </div>
  )
}

EmptyState.propTypes = {
  onCreate: PropTypes.func.isRequired,
}
