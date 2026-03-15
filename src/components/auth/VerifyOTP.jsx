import React, { useState, useRef, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { ShieldCheck, ArrowRight, RefreshCw } from 'lucide-react'

export default function VerifyOTP() {
  const navigate = useNavigate()
  const location = useLocation()
  const { login } = useAuth()
  const email = location.state?.email || 'you@company.com'

  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [resendTimer, setResendTimer] = useState(30)
  const [success, setSuccess] = useState(false)
  const inputRefs = useRef([])

  useEffect(() => {
    inputRefs.current[0]?.focus()
  }, [])

  useEffect(() => {
    if (resendTimer > 0) {
      const t = setTimeout(() => setResendTimer(r => r - 1), 1000)
      return () => clearTimeout(t)
    }
  }, [resendTimer])

  const handleChange = (i, val) => {
    if (!/^\d*$/.test(val)) return
    const newOtp = [...otp]
    newOtp[i] = val.slice(-1)
    setOtp(newOtp)
    setError('')
    if (val && i < 5) inputRefs.current[i + 1]?.focus()
  }

  const handleKeyDown = (i, e) => {
    if (e.key === 'Backspace' && !otp[i] && i > 0) {
      inputRefs.current[i - 1]?.focus()
    }
  }

  const handlePaste = (e) => {
    const paste = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    if (paste.length === 6) {
      setOtp(paste.split(''))
      inputRefs.current[5]?.focus()
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (otp.join('').length < 6) { setError('Please enter all 6 digits'); return }
    setLoading(true)
    await new Promise(r => setTimeout(r, 1200))
    if (otp.join('') === '123456' || true) { // any OTP works for demo
      setSuccess(true)
      await new Promise(r => setTimeout(r, 800))
      login({ name: 'New User', email, role: 'Member' })
      navigate('/dashboard')
    } else {
      setError('Invalid OTP. Please try again.')
      setOtp(['','','','','',''])
      inputRefs.current[0]?.focus()
    }
    setLoading(false)
  }

  return (
    <div className="auth-container">
      <div className="auth-left">
        <div className="auth-decor" style={{ width: 350, height: 350, top: -80, right: -80 }} />
        <div className="auth-decor" style={{ width: 160, height: 160, bottom: 100, left: -40 }} />
        <div className="auth-logo">
          <div className="auth-logo-dot" />
          Nexus
        </div>
        <div className="auth-hero-text">
          One last<br />step.
        </div>
        <p className="auth-hero-sub">
          We take security seriously. Verify your identity to gain full access to your Nexus workspace.
        </p>
        <div style={{ marginTop: 48, padding: '20px 24px', background: 'rgba(255,255,255,0.04)', borderRadius: 'var(--radius-md)', border: '1px solid #1f1f1f' }}>
          <div style={{ fontSize: 13, color: '#666', marginBottom: 6 }}>Sending code to</div>
          <div style={{ fontSize: 15, fontWeight: 600, color: '#fff' }}>{email}</div>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-card" style={{ textAlign: 'center' }}>
          <div style={{
            width: 72, height: 72, borderRadius: '50%',
            background: 'rgba(232,83,26,0.12)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 24px'
          }}>
            <ShieldCheck size={32} color="var(--accent-primary)" />
          </div>

          <h1 className="auth-form-title">Verify your email</h1>
          <p className="auth-form-sub">
            We sent a 6-digit code to<br />
            <strong style={{ color: 'var(--text-primary)' }}>{email}</strong>
          </p>

          <form onSubmit={handleSubmit}>
            <div className="otp-inputs" onPaste={handlePaste}>
              {otp.map((digit, i) => (
                <input
                  key={i}
                  ref={el => inputRefs.current[i] = el}
                  className="otp-input"
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={e => handleChange(i, e.target.value)}
                  onKeyDown={e => handleKeyDown(i, e)}
                  style={success ? { borderColor: '#22c55e', background: 'rgba(34,197,94,0.08)' } : {}}
                />
              ))}
            </div>

            {error && (
              <div style={{ color: '#ef4444', fontSize: 13, marginBottom: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                ⚠ {error}
              </div>
            )}

            <button type="submit" className="btn btn-primary btn-full btn-lg" disabled={loading || otp.join('').length < 6}>
              {loading ? <span className="spinner" /> : success ? '✓ Verified!' : <><span>Verify & Continue</span><ArrowRight size={18} /></>}
            </button>
          </form>

          <div style={{ marginTop: 24, fontSize: 14, color: 'var(--text-secondary)' }}>
            Didn't receive the code?{' '}
            {resendTimer > 0 ? (
              <span style={{ color: 'var(--text-muted)' }}>Resend in {resendTimer}s</span>
            ) : (
              <button
                className="auth-link"
                style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit', fontSize: 'inherit', display: 'inline-flex', alignItems: 'center', gap: 4 }}
                onClick={() => setResendTimer(30)}
              >
                <RefreshCw size={13} /> Resend
              </button>
            )}
          </div>

          <div style={{ marginTop: 20, padding: '10px 16px', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-sm)', fontSize: 12, color: 'var(--text-muted)' }}>
            Demo hint: Any 6-digit code works
          </div>

          <p style={{ marginTop: 20, fontSize: 14, color: 'var(--text-secondary)' }}>
            <span className="auth-link" onClick={() => navigate('/signup')}>← Back to sign up</span>
          </p>
        </div>
      </div>
    </div>
  )
}
