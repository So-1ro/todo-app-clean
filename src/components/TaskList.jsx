import PropTypes from 'prop-types'
import TaskItem, { TaskShape } from './TaskItem.jsx'

export default function TaskList({ tasks, onToggleComplete, onEdit, onDelete }) {
  return (
    <div className="space-y-4">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggleComplete={onToggleComplete}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}

TaskList.propTypes = {
  tasks: PropTypes.arrayOf(TaskShape).isRequired,
  onToggleComplete: PropTypes.func.isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
}
