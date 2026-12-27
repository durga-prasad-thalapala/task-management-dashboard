import { BrowserRouter } from 'react-router-dom'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import TaskProvider from './context/TaskContext.jsx'
import AuthProvider from './context/AuthContext.jsx'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <TaskProvider>
        <AuthProvider> 
        <App />
        </AuthProvider>
      </TaskProvider>
    </BrowserRouter>
  </StrictMode>,
)
