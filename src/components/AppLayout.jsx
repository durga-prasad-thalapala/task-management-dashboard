import Navbar from './Navbar'
import Sidebar from './Sidebar'

function AppLayout({ children }) {
  return (
    <>
      <Navbar />

      <div className="dashboard-layout">
        <Sidebar />

        <main className="main-content">
          {children}
        </main>
      </div>
    </>
  )
}

export default AppLayout