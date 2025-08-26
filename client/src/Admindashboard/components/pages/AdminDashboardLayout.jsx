import React, { useState } from 'react'
import Sidebar from './Sidebar'
import Topbar from './Topbar'
import { Outlet } from 'react-router-dom'

const AdminDashboardLayout = ({logoutUser}) => {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <div className="flex h-screen">
      <div className={`bg-white shadow-lg transition-all ${
          sidebarOpen ? 'w-64' : 'w-16'
        } hidden md:block`}>
        
        <Sidebar collapsed={!sidebarOpen} toggle={() => setSidebarOpen(!sidebarOpen)} />
     
      </div>

      <div className="flex flex-col flex-1">
       
        <Topbar logoutUser={logoutUser} toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
        
        <main className="flex-1 overflow-auto bg-gray-50 p-4">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default  AdminDashboardLayout
