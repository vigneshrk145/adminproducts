import React, { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Topbar from './Topbar'

export default function AppLayout() {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="app-layout">
      <Sidebar
        collapsed={collapsed}
        onToggle={() => setCollapsed(c => !c)}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />
      <div className={`main-content ${collapsed ? 'sidebar-collapsed' : ''}`}>
        <Topbar
          onMenuToggle={() => setMobileOpen(true)}
          sidebarCollapsed={collapsed}
          onSidebarToggle={() => setCollapsed(c => !c)}
        />
        <div className="page-wrapper fade-in">
          <Outlet />
        </div>
      </div>
    </div>
  )
}
