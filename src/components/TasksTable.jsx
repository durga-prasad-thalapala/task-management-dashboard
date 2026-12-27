
import { Link } from 'react-router-dom'

function TasksTable({ tasks, onDeleteTask, onEditTask }) {
  return (
    <div className="tasks-table-container">
      <table>
        <thead>
          <tr>
            <th>Task</th>
            <th>Priority</th>
            <th>Status</th>
            <th>Due Date</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {tasks.map((task) => (
            <tr key={task.id}>
              <td>{task.title}</td>
              <td>{task.priority}</td>
              <td>{task.status}</td>
              <td>{task.dueDate}</td>

              {/* Action buttons and task details link */}
              <td>
                <div className="task-actions">
                  <button onClick={() => onEditTask(task)}>
                    Edit
                  </button>

                  <Link to={`/tasks/${task.id}`}>
                    View Details
                  </Link>

                  <button onClick={() => onDeleteTask(task.id)}>
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default TasksTable
