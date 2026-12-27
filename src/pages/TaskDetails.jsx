import {useParams, useNavigate} from 'react-router-dom'
import useTasks from '../hooks/useTasks'






function TaskDetails() {

const { id } = useParams()

const { tasks } = useTasks()

const navigate = useNavigate()


const selectedTask = tasks.find(
  (task) => task.id === Number(id)
)

if (!selectedTask) {
  return (
    <div>
      <h2>Task not found</h2>
      <button onClick={() => navigate('/tasks')}>
        Back to Tasks
      </button>
    </div>
  )
}

  return (
  <div>
    <h1>Task Details</h1>

    <h2>{selectedTask.title}</h2>

    <p>Description: {selectedTask.description}</p>
    <p>Priority: {selectedTask.priority}</p>
    <p>Status: {selectedTask.status}</p>
    <p>Due Date: {selectedTask.dueDate}</p>

    <button onClick={() => navigate('/tasks')}>
      Back to Tasks
    </button>
  </div>
)
}

export default TaskDetails