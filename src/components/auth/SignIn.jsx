import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Mail, Lock, ArrowRight } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useTheme } from '../../context/ThemeContext'
import { Moon, Sun } from 'lucide-react'

export default function SignIn() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const { theme, toggleTheme } = useTheme()

  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.email) e.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email'
    if (!form.password) e.password = 'Password is required'
    else if (form.password.length < 6) e.password = 'Min 6 characters'
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setLoading(true)
    await new Promise(r => setTimeout(r, 1200))
    login({ name: 'Arjun Sharma', email: form.email, role: 'Admin' })
    navigate('/dashboard')
  }

  return (
    <div className="auth-container">
      {/* Left panel */}
      <div className="auth-left">
        <div className="auth-decor" style={{ width: 400, height: 400, top: -100, right: -100 }} />
        <div className="auth-decor" style={{ width: 200, height: 200, bottom: 80, left: -60 }} />
        <div className="auth-logo">
          <div className="auth-logo-dot" />
       Conceps Media
        </div>
        <div className="auth-hero-text">
          Manage Everything.<br />From One Place.
        </div>
        <p className="auth-hero-sub">
          Nexus brings your products, orders, analytics, and team into a single, beautiful workspace. Start your day with clarity.
        </p>

        <div style={{ marginTop: 48, display: 'flex', gap: 24 }}>
          {[
            { label: '12K+', sub: 'Products' },
            { label: '98%', sub: 'Uptime' },
            { label: '4.9★', sub: 'Rating' },
          ].map(s => (
            <div key={s.label}>
              <div style={{  fontSize: 28, fontWeight: 700, color: '#fff' }}>{s.label}</div>
              <div style={{ fontSize: 13, color: '#666' }}>{s.sub}</div>
            </div>
          ))}
        </div>
      </div>

     
      <div className="auth-right">
        <div className="auth-card">
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 24 }}>
            <button onClick={toggleTheme} className="btn btn-ghost btn-sm" style={{ padding: '8px', borderRadius: '50%' }}>
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>

          <h1 className="auth-form-title">Welcome back</h1>
          <p className="auth-form-sub">Sign in to your Nexus account</p>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div className="form-group">
              <label className="form-label">Email address</label>
              <div style={{ position: 'relative' }}>
                <Mail size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input
                  type="email"
                  className={`form-input ${errors.email ? 'error' : ''}`}
                  style={{ paddingLeft: 36 }}
                  placeholder="you@company.com"
                  value={form.email}
                  onChange={e => { setForm(f => ({ ...f, email: e.target.value })); setErrors(er => ({ ...er, email: '' })) }}
                />
              </div>
              {errors.email && <span className="form-error">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div style={{ position: 'relative' }}>
                <Lock size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input
                  type={showPass ? 'text' : 'password'}
                  className={`form-input ${errors.password ? 'error' : ''}`}
                  style={{ paddingLeft: 36, paddingRight: 40 }}
                  placeholder="••••••••"
                  value={form.password}
                  onChange={e => { setForm(f => ({ ...f, password: e.target.value })); setErrors(er => ({ ...er, password: '' })) }}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(s => !s)}
                  style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && <span className="form-error">{errors.password}</span>}
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <span className="auth-link" style={{ fontSize: 13 }}>Forgot password?</span>
            </div>

            <button type="submit" className="btn btn-primary btn-full btn-lg" disabled={loading}>
              {loading ? <span className="spinner" /> : <><span>Sign In</span><ArrowRight size={18} /></>}
            </button>

          
            <div style={{ padding: '12px 16px', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-sm)', fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center' }}>
              Demo: any email + password (6+ chars) works
            </div>
          </form>

          <p style={{ textAlign: 'center', marginTop: 24, fontSize: 14, color: 'var(--text-secondary)' }}>
            Don't have an account?{' '}
            <span className="auth-link" onClick={() => navigate('/signup')}>Create one</span>
          </p>
        </div>
      </div>
    </div>
  )
}
