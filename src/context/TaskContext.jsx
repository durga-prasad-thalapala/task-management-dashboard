import { useEffect, useReducer } from 'react'
import { TaskContext } from './taskContext'
import taskReducer from '../reducers/taskReducer'

function TaskProvider({ children }) {
     const [tasks, dispatch] = useReducer(taskReducer, [], () => {
        const savedTasks = localStorage.getItem('tasks')

        return savedTasks ? JSON.parse(savedTasks) : []
        })

    // Save tasks whenever they change
    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks))
    }, [tasks])

  return (
    <TaskContext.Provider value={{ tasks, dispatch }}>
      {children}
    </TaskContext.Provider>
  )
}

export default TaskProvider