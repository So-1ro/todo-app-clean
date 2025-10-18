import { useMemo, useState } from 'react'
import PropTypes from 'prop-types'
import Modal from './Modal.jsx'
import { ensureTaskShape } from '../utils/taskUtils.js'

export default function ImportExportModal({ open, onClose, tasks, onImport }) {
  const [rawInput, setRawInput] = useState('')
  const [error, setError] = useState('')
  const exportJson = useMemo(() => JSON.stringify(tasks, null, 2), [tasks])

  const handleImport = () => {
    if (!rawInput.trim()) {
      setError('Paste task data first.')
      return
    }

    try {
      const parsed = JSON.parse(rawInput)
      if (!Array.isArray(parsed)) {
        setError('Expected an array of tasks.')
        return
      }
      const importedTasks = parsed.map((item) => ensureTaskShape(item))
      onImport(importedTasks)
      setRawInput('')
      setError('')
    } catch (err) {
      setError(err.message || 'Could not parse that JSON.')
    }
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(exportJson)
    } catch {
      // noop if clipboard API unavailable
    }
  }

  return (
    <Modal title="Import / Export tasks" open={open} onClose={onClose}>
      <div className="space-y-6">
        <section className="space-y-3">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Export
          </h3>
          <p className="text-sm text-slate-500">
            Click the button below to download a backup of your tasks as JSON. You can also copy it
            to your clipboard.
          </p>
          <div className="flex gap-3">
            <a
              href={`data:application/json;charset=utf-8,${encodeURIComponent(exportJson)}`}
              download="motivated-tasks.json"
              className="rounded-full bg-brand-gradient px-4 py-2 text-sm font-semibold text-white shadow-md shadow-brand-accent/40 transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent-dark"
            >
              Download JSON
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="rounded-full border border-brand-border bg-white px-4 py-2 text-sm font-medium text-brand-base transition hover:-translate-y-0.5 hover:border-brand-accent hover:text-brand-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
            >
              Copy to clipboard
            </button>
          </div>
        </section>

        <section className="space-y-3">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Import
          </h3>
          <p className="text-sm text-slate-500">
            Paste a JSON array of tasks below. Titles are required; everything else is optional.
            Importing will replace your current list.
          </p>
          <textarea
            value={rawInput}
            onChange={(event) => setRawInput(event.target.value)}
            className="w-full min-h-[140px] rounded-2xl border border-brand-border bg-slate-50 px-4 py-3 text-sm text-slate-600 shadow-inner outline-none transition focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/30"
            placeholder='[{"title": "New task", "priority": "High"}]'
          />
          {error ? <p className="text-sm text-priority-high">{error}</p> : null}
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-brand-border px-4 py-2 text-sm font-medium text-slate-600 transition hover:-translate-y-0.5 hover:border-brand-accent hover:text-brand-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleImport}
              className="rounded-full bg-brand-gradient px-4 py-2 text-sm font-semibold text-white shadow-md shadow-brand-accent/40 transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent-dark"
            >
              Import tasks
            </button>
          </div>
        </section>
      </div>
    </Modal>
  )
}

ImportExportModal.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  tasks: PropTypes.arrayOf(PropTypes.object).isRequired,
  onImport: PropTypes.func.isRequired,
}
