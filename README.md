# Task Management Dashboard

A responsive task management application built using **React.js** that allows employees to organize, manage, track, and monitor their daily tasks.

## Project Overview

The Task Management Dashboard provides a centralized interface for managing tasks efficiently. Users can log in, create tasks, update task details, monitor progress, and filter tasks based on status and priority.

## Features

- **User Authentication:** Simulated employee login and logout.
- **Dashboard:** Displays total, pending, in-progress, and completed task statistics.
- **Task Management:** Create, view, update, and delete tasks.
- **Search:** Search tasks by title.
- **Filters:** Filter tasks by status and priority.
- **Task Details:** View individual task information.
- **Protected Routes:** Restrict access to application pages without login.
- **Data Persistence:** Store tasks in browser LocalStorage.
- **Responsive Design:** Supports desktop and mobile screens.


## Screenshots

### Login Page
![Login Page](screenshots/login.png)

### Dashboard
![Dashboard](screenshots/Dashboard.png)

### My Tasks
![My Tasks](screenshots/tasks.png)

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Library | React.js |
| Routing | React Router DOM |
| State Management | Context API, useReducer, useState |
| React Hooks | useEffect, useContext |
| Storage | Browser LocalStorage |
| Development Tool | Vite |
| Version Control | Git and GitHub |

## Project Structure

```text
src/
├── components/
├── context/
├── hooks/
├── pages/
├── reducers/
├── assets/
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Installation and Setup

1. Clone the repository:

```bash
git clone https://github.com/durga-prasad-thalapala/task-management-dashboard.git
```

2. Navigate to the project directory:

```bash
cd task-management-dashboard
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL displayed in your terminal.

## Demo Login Credentials

| Field | Value |
|---|---|
| Username | employee |
| Password | 12345 |

**Note:** Authentication is simulated on the frontend for demonstration purposes. This project does not use a backend authentication service.

## Task Information

Each task contains:

- Task ID
- Title
- Description
- Priority (High, Medium, Low)
- Status (Pending, In Progress, Completed)
- Due Date

## Data Persistence

The application uses browser LocalStorage to retain task information after refreshing the page.

## Future Improvements

- Backend integration using Django REST Framework.
- Database integration using PostgreSQL.
- Secure user authentication.
- Multiple user roles and task assignments.

## Author

**Durga Prasad Thalapala**

[GitHub Profile](https://github.com/durga-prasad-thalapala)

[LinkedIn Profile](https://linkedin.com/in/durga-prasad-thalapala-16a717326)

---

*Built as a practical React.js project to demonstrate frontend development and state management skills.*