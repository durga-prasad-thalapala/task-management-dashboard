
import { Link } from 'react-router-dom'
import useTasks from '../hooks/useTasks'

// Recent tasks component
function RecentTasks() {

  // Get actual tasks from shared state
  const { tasks } = useTasks()

  // Display the latest five tasks
  const recentTasks = [...tasks].reverse().slice(0, 5)

  return (
    <div className="recent-tasks">

      {/* Section heading and View All link */}
      <div className="recent-tasks-header">
        <h2>Recent Tasks</h2>

        <Link to="/tasks" className="view-all-link">
          View All Tasks
        </Link>
      </div>

      {/* Tasks table */}
      <div className="recent-tasks-table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Task</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Due Date</th>
            </tr>
          </thead>

          <tbody>

            {/* Display actual tasks */}
            {recentTasks.length > 0 ? (
              recentTasks.map((task) => (
                <tr key={task.id}>
                  <td>{task.title}</td>
                  <td>{task.priority}</td>
                  <td>{task.status}</td>
                  <td>{task.dueDate || '—'}</td>
                </tr>
              ))
            ) : (

              // Display message when no tasks exist
              <tr>
                <td colSpan="4" className="no-tasks-message">
                  No tasks available. Add your first task!
                </td>
              </tr>

            )}

          </tbody>
        </table>
      </div>

    </div>
  )
}

export default RecentTasks
