import React, { useState } from 'react'
import { Moon, Sun, Bell, Shield, User, Palette, Globe, Save } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { useAuth } from '../context/AuthContext'
import Toast from '../components/shared/Toast'

export default function Settings() {
  const { theme, toggleTheme } = useTheme()
  const { user } = useAuth()
  const [toast, setToast] = useState(null)
  const [notifs, setNotifs] = useState({ email: true, push: true, weekly: false, marketing: false })
  const [activeSection, setActiveSection] = useState('profile')

  const sections = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'language', label: 'Language & Region', icon: Globe },
  ]

  const Toggle = ({ checked, onChange }) => (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      style={{
        width: 44, height: 24, borderRadius: 99, border: 'none', cursor: 'pointer',
        background: checked ? 'var(--accent-primary)' : 'var(--border-strong)',
        position: 'relative', transition: 'background 0.2s ease', flexShrink: 0
      }}
    >
      <div style={{
        width: 18, height: 18, borderRadius: '50%', background: '#fff',
        position: 'absolute', top: 3, left: checked ? 23 : 3,
        transition: 'left 0.2s ease', boxShadow: '0 1px 3px rgba(0,0,0,0.2)'
      }} />
    </button>
  )

  const handleSave = () => setToast({ message: 'Settings saved successfully!', type: 'success' })

  return (
    <div className="slide-up">
      <div className="page-header">
        <div>
          <h1 className="page-title">Settings</h1>
          <p className="page-subtitle">Manage your account and preferences</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: 24 }}>
       
        <div className="card" style={{ padding: '12px', height: 'fit-content' }}>
          {sections.map(s => {
            const Icon = s.icon
            return (
              <button
                key={s.id}
                onClick={() => setActiveSection(s.id)}
                style={{
                  width: '100%', display: 'flex', alignItems: 'center', gap: 10,
                  padding: '10px 14px', borderRadius: 'var(--radius-sm)', border: 'none', cursor: 'pointer',
                  background: activeSection === s.id ? 'rgba(232,83,26,0.1)' : 'transparent',
                  color: activeSection === s.id ? 'var(--accent-primary)' : 'var(--text-secondary)',
                  fontFamily: 'var(--font-body)', fontSize: 14, fontWeight: activeSection === s.id ? 600 : 400,
                  textAlign: 'left', marginBottom: 2, transition: 'all 0.15s ease'
                }}
              >
                <Icon size={17} />
                {s.label}
              </button>
            )
          })}
        </div>

       
        <div className="card">
          {activeSection === 'profile' && (
            <div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, marginBottom: 24 }}>Profile Information</h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 32, padding: '20px 24px', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)' }}>
                <div className="avatar avatar-primary" style={{ width: 64, height: 64, fontSize: 22 }}>
                  {user?.name?.split(' ').map(n => n[0]).join('').slice(0, 2) || 'U'}
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700 }}>{user?.name}</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: 14 }}>{user?.email}</div>
                  <div style={{ marginTop: 8 }}>
                    <span className="badge badge-info">{user?.role}</span>
                  </div>
                </div>
                <button className="btn btn-secondary btn-sm" style={{ marginLeft: 'auto' }}>Change Avatar</button>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 24 }}>
                {[
                  { label: 'First Name', val: user?.name?.split(' ')[0] || '' },
                  { label: 'Last Name', val: user?.name?.split(' ')[1] || '' },
                  { label: 'Email Address', val: user?.email || '' },
                  { label: 'Job Title', val: user?.role || '' },
                ].map(f => (
                  <div key={f.label} className="form-group">
                    <label className="form-label">{f.label}</label>
                    <input className="form-input" defaultValue={f.val} />
                  </div>
                ))}
              </div>
              <button className="btn btn-primary" onClick={handleSave}><Save size={15} /> Save Changes</button>
            </div>
          )}

          {activeSection === 'appearance' && (
            <div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, marginBottom: 24 }}>Appearance</h3>
              <div style={{ marginBottom: 32 }}>
                <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 16 }}>Theme</div>
                <div style={{ display: 'flex', gap: 16 }}>
                  {['light', 'dark'].map(t => (
                    <button
                      key={t}
                      onClick={() => { if (theme !== t) toggleTheme() }}
                      style={{
                        flex: 1, padding: '20px', borderRadius: 'var(--radius-md)', cursor: 'pointer',
                        border: `2px solid ${theme === t ? 'var(--accent-primary)' : 'var(--border)'}`,
                        background: t === 'light' ? '#f8f7f4' : '#0f0f0f',
                        transition: 'border-color 0.2s ease',
                        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10
                      }}
                    >
                      {t === 'light' ? <Sun size={28} color={t === 'light' ? '#e8531a' : '#888'} /> : <Moon size={28} color="#e8531a" />}
                      <span style={{ color: t === 'light' ? '#0f0f0f' : '#fff', fontWeight: 600, textTransform: 'capitalize', fontFamily: 'var(--font-display)' }}>{t}</span>
                      {theme === t && <span style={{ fontSize: 11, color: 'var(--accent-primary)', fontWeight: 700 }}>ACTIVE</span>}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 16 }}>Accent Color</div>
                <div style={{ display: 'flex', gap: 12 }}>
                  {['#e8531a', '#2d6be4', '#22c55e', '#8b5cf6', '#ec4899', '#f59e0b'].map(c => (
                    <button key={c} style={{ width: 36, height: 36, borderRadius: '50%', background: c, border: c === '#e8531a' ? '3px solid var(--text-primary)' : '3px solid transparent', cursor: 'pointer', transition: 'border-color 0.2s ease' }} onClick={handleSave} />
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeSection === 'notifications' && (
            <div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, marginBottom: 24 }}>Notification Preferences</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                {[
                  { key: 'email', label: 'Email Notifications', desc: 'Receive order updates and alerts via email' },
                  { key: 'push', label: 'Push Notifications', desc: 'Browser push notifications for real-time updates' },
                  { key: 'weekly', label: 'Weekly Report', desc: 'Get a weekly summary of your dashboard analytics' },
                  { key: 'marketing', label: 'Marketing Emails', desc: 'Product updates, tips, and feature announcements' },
                ].map(n => (
                  <div key={n.key} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 0', borderBottom: '1px solid var(--border)' }}>
                    <div>
                      <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 4 }}>{n.label}</div>
                      <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{n.desc}</div>
                    </div>
                    <Toggle checked={notifs[n.key]} onChange={(v) => setNotifs(nf => ({ ...nf, [n.key]: v }))} />
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 28 }}>
                <button className="btn btn-primary" onClick={handleSave}><Save size={15} /> Save Preferences</button>
              </div>
            </div>
          )}

          {activeSection === 'security' && (
            <div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, marginBottom: 24 }}>Security Settings</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <div style={{ padding: '20px', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ fontWeight: 600, marginBottom: 4 }}>Two-Factor Authentication</div>
                    <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Add an extra layer of security to your account</div>
                  </div>
                  <button className="btn btn-primary btn-sm">Enable 2FA</button>
                </div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 16 }}>Change Password</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                    {['Current Password', 'New Password', 'Confirm New Password'].map(l => (
                      <div key={l} className="form-group">
                        <label className="form-label">{l}</label>
                        <input type="password" className="form-input" placeholder="••••••••" />
                      </div>
                    ))}
                  </div>
                  <button className="btn btn-primary" style={{ marginTop: 20 }} onClick={handleSave}>Update Password</button>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'language' && (
            <div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, marginBottom: 24 }}>Language & Region</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                {[
                  { label: 'Language', options: ['English (US)', 'Hindi', 'Tamil', 'Telugu', 'Kannada'] },
                  { label: 'Timezone', options: ['Asia/Kolkata (IST, UTC+5:30)', 'UTC', 'America/New_York', 'Europe/London'] },
                  { label: 'Date Format', options: ['DD/MM/YYYY', 'MM/DD/YYYY', 'YYYY-MM-DD'] },
                  { label: 'Currency', options: ['INR (₹)', 'USD ($)', 'EUR (€)', 'GBP (£)'] },
                ].map(f => (
                  <div key={f.label} className="form-group">
                    <label className="form-label">{f.label}</label>
                    <select className="form-select">
                      {f.options.map(o => <option key={o}>{o}</option>)}
                    </select>
                  </div>
                ))}
                <div>
                  <button className="btn btn-primary" onClick={handleSave}><Save size={15} /> Save Preferences</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {toast && <Toast {...toast} onClose={() => setToast(null)} />}

      <style>{`
        @media (max-width: 768px) {
          .settings-layout { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}
