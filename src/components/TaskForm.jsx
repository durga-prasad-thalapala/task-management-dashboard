import { useState } from 'react'


function TaskForm({ onAddTask, editingTask, onUpdateTask }) {

    const [title, setTitle] = useState(editingTask?.title || '')
    const [description, setDescription] = useState(editingTask?.description || '')
    const [priority, setPriority] = useState(editingTask?.priority || '')
    const [status, setStatus] = useState(editingTask?.status || 'Pending')
    const [dueDate, setDueDate] = useState(editingTask?.dueDate || '')
        


    const handleSubmit = (e) => {
        e.preventDefault()

        const newTask = {
            title,
            description,
            priority,
            status,
            dueDate
        }

         
        if (editingTask) {
            onUpdateTask({
                ...newTask,
                id: editingTask.id
            })
        } else {
            onAddTask(newTask)
        }
       
        setTitle('')
        setDescription('')
        setPriority('')
        setStatus('Pending')
        setDueDate('')
    }


  return (
    <div className="task-form-container">
      <h2>Add New Task</h2>

      <form onSubmit={handleSubmit}>
        <label>Task Title</label>
        <input
            type="text"
            placeholder="Enter task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
        />

        <label>Description</label>
        <textarea
            placeholder="Enter task description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
        ></textarea>


        <label>Priority</label>
        <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
        >
            <option value="">Select Priority</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
        </select>


        <label>Status</label>
        <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
        >
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
        </select>

        <label>Due Date</label>
        <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
        />

        <button type="submit">Save Task</button>
      </form>
    </div>
  )
}

export default TaskForm