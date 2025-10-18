import PropTypes from 'prop-types'
import { ArrowDownOnSquareStackIcon, ArrowUpTrayIcon } from '@heroicons/react/24/outline'

export default function AppHeader({ progress, greeting, subtitle, onExport, onImport }) {
  return (
    <header className="rounded-3xl bg-brand-card/90 p-6 shadow-card ring-1 ring-inset ring-brand-border/60 backdrop-blur-sm md:flex md:items-center md:justify-between">
      <div className="space-y-3">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-400">
            Momentum
          </p>
          <h1 className="font-display text-3xl font-semibold text-brand-base md:text-4xl">
            {greeting}
          </h1>
          <p className="text-sm text-slate-500 md:text-base">{subtitle}</p>
        </div>
        <div className="mt-4 space-y-2">
          <div className="flex items-center justify-between text-sm font-medium text-slate-600">
            <span>Daily progress</span>
            <span aria-live="polite">{progress}% complete</span>
          </div>
          <div
            className="h-3 w-full overflow-hidden rounded-full bg-slate-200/80"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
            aria-label="Tasks completed"
          >
            <div
              className="animate-progress h-full rounded-full bg-brand-gradient"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
      <div className="mt-6 flex items-center gap-3 md:mt-0">
        <button
          type="button"
          onClick={onImport}
          className="group flex items-center gap-2 rounded-full border border-brand-border bg-white/80 px-4 py-2 text-sm font-medium text-brand-base shadow-sm transition hover:-translate-y-0.5 hover:border-brand-accent hover:text-brand-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
        >
          <ArrowUpTrayIcon className="h-4 w-4 text-brand-accent transition group-hover:rotate-3" />
          Import JSON
        </button>
        <button
          type="button"
          onClick={onExport}
          className="group flex items-center gap-2 rounded-full bg-brand-gradient px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-brand-accent/40 transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent-dark"
        >
          <ArrowDownOnSquareStackIcon className="h-4 w-4 text-white/90 transition group-hover:scale-110" />
          Export
        </button>
      </div>
    </header>
  )
}

AppHeader.propTypes = {
  progress: PropTypes.number.isRequired,
  greeting: PropTypes.string.isRequired,
  subtitle: PropTypes.string.isRequired,
  onExport: PropTypes.func.isRequired,
  onImport: PropTypes.func.isRequired,
}
