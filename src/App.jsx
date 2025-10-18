import { useEffect, useMemo, useState } from 'react'
import AppHeader from './components/AppHeader.jsx'
import TaskForm from './components/TaskForm.jsx'
import FiltersBar from './components/FiltersBar.jsx'
import TaskList from './components/TaskList.jsx'
import EmptyState from './components/EmptyState.jsx'
import ImportExportModal from './components/ImportExportModal.jsx'
import StatusToast from './components/StatusToast.jsx'
import TaskEditModal from './components/TaskEditModal.jsx'
import {
  clampTaskFields,
  ensureTaskShape,
  filterTasks,
  getProgress,
  safeRandomId,
  sortTasks,
} from './utils/taskUtils.js'
import { getSampleTasks } from './data/sampleTasks.js'
import { useDebouncedEffect } from './hooks/useDebouncedEffect.js'

const STORAGE_KEY = 'motivated-tasks-v1'
const USER_NAME = 'Soichiro'

const getInitialTasks = () => {
  if (typeof window === 'undefined') return getSampleTasks()

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored) {
      const parsed = JSON.parse(stored)
      if (Array.isArray(parsed)) {
        return parsed.map((item) => ensureTaskShape(item))
      }
    }
  } catch {
    // ignore corrupted storage and fall back to samples
  }

  return getSampleTasks()
}

export default function App() {
  const [tasks, setTasks] = useState(getInitialTasks)
  const [statusFilter, setStatusFilter] = useState('All')
  const [priorityFilter, setPriorityFilter] = useState('All')
  const [sortOption, setSortOption] = useState('createdDesc')
  const [editingTask, setEditingTask] = useState(null)
  const [isImportModalOpen, setIsImportModalOpen] = useState(false)
  const [toast, setToast] = useState(null)

  const showToast = (message, tone = 'success') => {
    setToast({ message, tone })
  }

  useEffect(() => {
    if (!toast) return undefined
    const timeout = setTimeout(() => setToast(null), 2400)
    return () => clearTimeout(timeout)
  }, [toast])

  useDebouncedEffect(() => {
    if (typeof window === 'undefined') return undefined
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
    return undefined
  }, 350, [tasks])

  const filteredTasks = useMemo(
    () => filterTasks(tasks, statusFilter, priorityFilter),
    [tasks, statusFilter, priorityFilter],
  )

  const visibleTasks = useMemo(
    () => sortTasks(filteredTasks, sortOption),
    [filteredTasks, sortOption],
  )

  const progress = useMemo(() => getProgress(tasks), [tasks])

  const greeting = useMemo(() => {
    const hours = new Date().getHours()
    if (hours < 12) return `Good morning, ${USER_NAME}! Let’s win today.`
    if (hours < 18) return `Good afternoon, ${USER_NAME}! Keep the flow going.`
    return `Good evening, ${USER_NAME}! Wrap it with pride.`
  }, [])

  const subtitle = useMemo(() => {
    const now = new Date()
    return now.toLocaleDateString(undefined, {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
    })
  }, [])

  const focusTitleField = () => {
    if (typeof document === 'undefined') return
    const titleField = document.getElementById('task-title')
    titleField?.focus()
  }

  const handleAddTask = (draft) => {
    const newTask = {
      ...clampTaskFields(draft),
      id: safeRandomId(),
      completed: false,
      createdAt: new Date().toISOString(),
    }
    setTasks((prev) => [newTask, ...prev])
    showToast('Task captured — momentum rising!')
  }

  const handleUpdateTask = (draft) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === editingTask.id
          ? { ...task, ...clampTaskFields({ ...task, ...draft, id: task.id }) }
          : task,
      ),
    )
    setEditingTask(null)
    showToast('Task updated')
  }

  const handleToggleComplete = (taskId) => {
    const updatedTasks = tasks.map((task) =>
      task.id === taskId ? { ...task, completed: !task.completed } : task,
    )
    const previousCompleted = tasks.filter((task) => task.completed).length
    const nextCompleted = updatedTasks.filter((task) => task.completed).length

    setTasks(updatedTasks)

    if (updatedTasks.length > 0 && updatedTasks.every((task) => task.completed)) {
      showToast('That’s 100%! Celebrate the win!', 'success')
    } else if (nextCompleted > previousCompleted) {
      showToast('Task complete — nice work!')
    }
  }

  const handleDeleteTask = (task) => {
    const confirmation = window.confirm(`Remove “${task.title}”? This can’t be undone.`)
    if (!confirmation) return
    setTasks((prev) => prev.filter((item) => item.id !== task.id))
    showToast('Task removed', 'warning')
  }

  const handleImportTasks = (imported) => {
    setTasks(imported.map((item) => ensureTaskShape(item)))
    setIsImportModalOpen(false)
    showToast('Tasks imported successfully')
  }

  const handleExportTasks = () => {
    const blob = new Blob([JSON.stringify(tasks, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const tempLink = document.createElement('a')
    tempLink.href = url
    tempLink.download = 'motivated-tasks.json'
    tempLink.click()
    URL.revokeObjectURL(url)
    showToast('Export ready — check your downloads')
  }

  const resetFilters = () => {
    setStatusFilter('All')
    setPriorityFilter('All')
    setSortOption('createdDesc')
  }

  return (
    <div className="min-h-screen bg-transparent px-4 py-8 md:px-8 lg:px-12">
      <main className="mx-auto flex w-full max-w-4xl flex-col gap-8">
        <AppHeader
          progress={progress}
          greeting={greeting}
          subtitle={subtitle}
          onExport={handleExportTasks}
          onImport={() => setIsImportModalOpen(true)}
        />

        <TaskForm onSubmit={handleAddTask} submitLabel="Add task" idPrefix="task" />

        <FiltersBar
          statusFilter={statusFilter}
          priorityFilter={priorityFilter}
          sortOption={sortOption}
          onStatusChange={setStatusFilter}
          onPriorityChange={setPriorityFilter}
          onSortChange={setSortOption}
          onClear={resetFilters}
        />

        <section aria-live="polite" className="space-y-4">
          {tasks.length === 0 ? (
            <EmptyState onCreate={focusTitleField} />
          ) : visibleTasks.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-brand-border bg-white/80 p-8 text-center text-sm text-slate-500 shadow-inner">
              No tasks match your filters. Try resetting them to see everything.
            </div>
          ) : (
            <TaskList
              tasks={visibleTasks}
              onToggleComplete={handleToggleComplete}
              onEdit={(task) => setEditingTask(task)}
              onDelete={handleDeleteTask}
            />
          )}
        </section>
      </main>

      <ImportExportModal
        open={isImportModalOpen}
        onClose={() => setIsImportModalOpen(false)}
        tasks={tasks}
        onImport={handleImportTasks}
      />

      {editingTask ? (
        <TaskEditModal
          task={editingTask}
          open={Boolean(editingTask)}
          onClose={() => setEditingTask(null)}
          onSubmit={handleUpdateTask}
        />
      ) : null}

      {toast ? <StatusToast message={toast.message} tone={toast.tone} /> : null}
    </div>
  )
}
