import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import {
  LayoutDashboard, Package, Users, ShoppingCart, BarChart3,
  Settings, LogOut, ChevronLeft, ChevronRight, FileText, X
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

const navItems = [
  { section: 'Main', items: [
    { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { label: 'Products', icon: Package, path: '/products' },
    { label: 'Orders', icon: ShoppingCart, path: '/list' },
    { label: 'Users', icon: Users, path: '/users' },
    { label: 'Analytics', icon: BarChart3, path: '/analytics' },
  ]},
  { section: 'Admin', items: [
    { label: 'Registration', icon: FileText, path: '/registration' },
    { label: 'Settings', icon: Settings, path: '/settings' },
  ]},
]

export default function Sidebar({ collapsed, onToggle, mobileOpen, onMobileClose }) {
  const navigate = useNavigate()
  const location = useLocation()
  const { logout, user } = useAuth()

  const handleNav = (path) => {
    navigate(path)
    if (onMobileClose) onMobileClose()
  }

  const handleLogout = () => {
    logout()
    navigate('/signin')
  }

  const sidebarClass = [
    'sidebar',
    collapsed ? 'collapsed' : '',
    mobileOpen ? 'mobile-open' : '',
  ].filter(Boolean).join(' ')

  return (
    <>
      {mobileOpen && (
        <div
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 199, backdropFilter: 'blur(2px)' }}
          onClick={onMobileClose}
        />
      )}
      <aside className={sidebarClass}>
      
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">N</div>
          <span className="sidebar-logo-text">Nexus</span>
          {mobileOpen && (
            <button
              onClick={onMobileClose}
              style={{ marginLeft: 'auto', background: 'none', border: 'none', color: '#666', cursor: 'pointer', padding: 4 }}
            >
              <X size={18} />
            </button>
          )}
        </div>

       
        <nav className="sidebar-nav">
          {navItems.map(section => (
            <div key={section.section}>
              <div className="sidebar-section-label">{section.section}</div>
              {section.items.map(item => {
                const Icon = item.icon
                const isActive = location.pathname === item.path
                return (
                  <div
                    key={item.path}
                    className={`sidebar-item ${isActive ? 'active' : ''}`}
                    onClick={() => handleNav(item.path)}
                    title={collapsed ? item.label : ''}
                  >
                    <Icon className="sidebar-item-icon" size={20} />
                    <span className="sidebar-item-label">{item.label}</span>
                    {isActive && <div className="sidebar-active-bar" />}
                  </div>
                )
              })}
            </div>
          ))}
        </nav>

      
        <div className="sidebar-footer">
          <div className="sidebar-item" onClick={handleLogout} style={{ color: '#ef4444' }}>
            <LogOut size={20} style={{ color: '#ef4444', flexShrink: 0 }} />
            <span className="sidebar-item-label" style={{ color: '#ef4444' }}>Logout</span>
          </div>
          <button className="sidebar-toggle" onClick={onToggle} style={{ display: 'none' }}>
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
            <span className="sidebar-item-label">Collapse</span>
          </button>
        </div>
      </aside>
    </>
  )
}
