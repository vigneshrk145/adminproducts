import React from 'react'
import { Search, Bell, Moon, Sun, Menu, PanelLeftClose, PanelLeft } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'
import { useAuth } from '../../context/AuthContext'

export default function Topbar({ onMenuToggle, sidebarCollapsed, onSidebarToggle }) {
  const { theme, toggleTheme } = useTheme()
  const { user } = useAuth()

  return (
    <header className="topbar">
      <div className="topbar-left">
      
        <button
          className="btn btn-ghost btn-sm"
          onClick={onMenuToggle}
          style={{ display: 'none', padding: '8px' }}
          id="mobile-menu-btn"
        >
          <Menu size={20} />
        </button>
       
        <button
          className="btn btn-ghost btn-sm"
          onClick={onSidebarToggle}
          style={{ padding: '8px' }}
          id="desktop-collapse-btn"
          title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {sidebarCollapsed ? <PanelLeft size={20} /> : <PanelLeftClose size={20} />}
        </button>

        <div className="search-box">
          <Search size={16} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
          <input placeholder="Search anything..." />
        </div>
      </div>

      <div className="topbar-right">
       
        <button
          className="btn btn-ghost btn-sm"
          onClick={toggleTheme}
          style={{ padding: '8px', borderRadius: '50%' }}
          title="Toggle theme"
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>

     
        <button className="btn btn-ghost btn-sm" style={{ padding: '8px', borderRadius: '50%', position: 'relative' }}>
          <Bell size={18} />
          <span style={{
            position: 'absolute', top: 6, right: 6,
            width: 8, height: 8, borderRadius: '50%',
            background: 'var(--accent-primary)',
            border: '2px solid var(--bg-secondary)'
          }} />
        </button>

      
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div className="avatar avatar-primary">
            {user?.name?.split(' ').map(n => n[0]).join('').slice(0,2) || 'U'}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 14, fontWeight: 600, lineHeight: 1.2 }}>{user?.name || 'User'}</span>
            <span style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.2 }}>{user?.role || 'Admin'}</span>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #mobile-menu-btn { display: flex !important; }
          #desktop-collapse-btn { display: none !important; }
        }
        @media (max-width: 480px) {
          .topbar-right > button:first-child { display: none; }
        }
      `}</style>
    </header>
  )
}
