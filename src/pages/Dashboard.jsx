
import AppLayout from '../components/AppLayout'
import StatsCard from '../components/StatCard'
import RecentTasks from '../components/RecentTasks'
import useTasks from '../hooks/useTasks'

// Dashboard page component
function Dashboard() {

  // Get shared task data using our custom hook
  const { tasks } = useTasks()

  // Calculate total number of tasks
  const totalTasks = tasks.length

  // Calculate pending tasks
  const pendingTasks = tasks.filter(
    (task) => task.status === 'Pending'
  ).length

  // Calculate tasks currently in progress
  const inProgressTasks = tasks.filter(
    (task) => task.status === 'In Progress'
  ).length

  // Calculate completed tasks
  const completedTasks = tasks.filter(
    (task) => task.status === 'Completed'
  ).length

  return (
    // AppLayout provides the Navbar and Sidebar
    <AppLayout>

      <div className="dashboard-content">

        {/* Dashboard heading */}
        <div className="dashboard-header">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome back! Here's an overview of your tasks.</p>
          </div>
        </div>

        {/* Task statistics section */}
        <section className="dashboard-overview">

          <h2>Task Overview</h2>

          <div className="stats-container">

            {/* Total number of tasks */}
            <StatsCard
              title="Total Tasks"
              count={totalTasks}
            />

            {/* Number of pending tasks */}
            <StatsCard
              title="Pending Tasks"
              count={pendingTasks}
            />

            {/* Number of tasks in progress */}
            <StatsCard
              title="In Progress"
              count={inProgressTasks}
            />

            {/* Number of completed tasks */}
            <StatsCard
              title="Completed Tasks"
              count={completedTasks}
            />

          </div>
        </section>

        {/* Recent tasks section */}
        <section className="recent-tasks-section">
          <RecentTasks />
        </section>

      </div>

    </AppLayout>
  )
}

export default Dashboard
