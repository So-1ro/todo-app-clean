import PropTypes from 'prop-types'
import Modal from './Modal.jsx'
import TaskForm from './TaskForm.jsx'
import { TaskShape } from './TaskItem.jsx'

export default function TaskEditModal({ task, open, onClose, onSubmit }) {
  return (
    <Modal title="Edit task" open={open} onClose={onClose}>
      <TaskForm
        initialTask={task}
        onSubmit={onSubmit}
        onCancel={onClose}
        variant="modal"
        submitLabel="Save changes"
        autoFocus={false}
        idPrefix="edit-task"
      />
    </Modal>
  )
}

TaskEditModal.propTypes = {
  task: TaskShape.isRequired,
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
}
