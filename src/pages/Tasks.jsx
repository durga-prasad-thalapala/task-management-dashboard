import { useState } from 'react'
import AppLayout from '../components/AppLayout'
import SearchBar from '../components/SearchBar'
import FilterBar from '../components/FilterBar'
import TasksTable from '../components/TasksTable'
import TaskForm from '../components/TaskForm'
import useTasks from '../hooks/useTasks'




function Tasks() {
  const { tasks, dispatch } = useTasks()
  const [showForm, setShowForm] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [priorityFilter, setPriorityFilter] = useState('All')



const addTask = (newTask) => {
  dispatch({
    type: 'ADD_TASK',
    payload: { ...newTask, id: Date.now() }
  })

  setShowForm(false)
}

 const deleteTask = (id) => {
  dispatch({
    type: 'DELETE_TASK',
    payload: id
  })
}



const updateTask = (updatedTask) => {
  dispatch({
    type: 'UPDATE_TASK',
    payload: updatedTask
  })

  setEditingTask(null)
  setShowForm(false)
}


const filteredTasks = tasks.filter((task) => {
  const matchesSearch = task.title
    .toLowerCase()
    .includes(searchTerm.toLowerCase())

  const matchesStatus =
  statusFilter === 'All' || task.status === statusFilter

  const matchesPriority =
    priorityFilter === 'All' || task.priority === priorityFilter

  return matchesSearch && matchesStatus && matchesPriority
})




const editTask = (task) => {
  setEditingTask(task)
  setShowForm(true)
}


  return (
    <AppLayout>
      <div className="tasks-header">
        <h1>My Tasks</h1>

        <button
          className="add-task-btn"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Cancel' : '+ Add Task'}
        </button>
      </div>

      <SearchBar 
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />
      <FilterBar
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        priorityFilter={priorityFilter}
        setPriorityFilter={setPriorityFilter}
      />
        <TasksTable
          tasks={filteredTasks}
          onDeleteTask={deleteTask}
          onEditTask={editTask}
        />

      {showForm && (
        <TaskForm
          key={editingTask?.id ?? 'new'}
          onAddTask={addTask}
          editingTask={editingTask}
          onUpdateTask={updateTask}
        />
      )}
    </AppLayout>
  )
}

export default Tasks