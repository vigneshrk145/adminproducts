import React, { useState } from 'react'
import { User, Mail, Phone, MapPin, Calendar, Briefcase, CheckCircle } from 'lucide-react'
import Toast from '../components/shared/Toast'

const initialForm = {
  firstName: '', lastName: '', email: '', phone: '',
  dob: '', gender: '', department: '', role: '',
  address: '', city: '', state: '', pincode: '',
  bio: '', terms: false
}

const departments = ['Engineering', 'Design', 'Marketing', 'Sales', 'Operations', 'Finance', 'HR', 'Support']
const roles = ['Junior', 'Mid-Level', 'Senior', 'Lead', 'Manager', 'Director']
const states = ['Tamil Nadu', 'Maharashtra', 'Karnataka', 'Delhi', 'Gujarat', 'Rajasthan', 'West Bengal', 'Uttar Pradesh']

export default function Registration() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [toast, setToast] = useState(null)
  const [step, setStep] = useState(1)

  const set = (key) => (e) => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setForm(f => ({ ...f, [key]: val }))
    setErrors(er => ({ ...er, [key]: '' }))
  }

  const validateStep1 = () => {
    const e = {}
    if (!form.firstName.trim()) e.firstName = 'First name is required'
    if (!form.lastName.trim()) e.lastName = 'Last name is required'
    if (!form.email) e.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email'
    if (!form.phone) e.phone = 'Phone is required'
    else if (!/^\d{10}$/.test(form.phone.replace(/\s/g, ''))) e.phone = '10-digit number required'
    if (!form.dob) e.dob = 'Date of birth is required'
    if (!form.gender) e.gender = 'Please select gender'
    return e
  }

  const validateStep2 = () => {
    const e = {}
    if (!form.department) e.department = 'Please select a department'
    if (!form.role) e.role = 'Please select a role'
    if (!form.address.trim()) e.address = 'Address is required'
    if (!form.city.trim()) e.city = 'City is required'
    if (!form.state) e.state = 'Please select a state'
    if (!form.pincode || !/^\d{6}$/.test(form.pincode)) e.pincode = '6-digit pincode required'
    if (!form.terms) e.terms = 'You must accept the terms'
    return e
  }

  const handleNext = () => {
    const errs = validateStep1()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setStep(2)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validateStep2()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setLoading(true)
    await new Promise(r => setTimeout(r, 1500))
    setLoading(false)
    setSuccess(true)
    setToast({ message: 'Registration submitted successfully!', type: 'success' })
  }

  const handleReset = () => {
    setForm(initialForm)
    setErrors({})
    setStep(1)
    setSuccess(false)
  }

  if (success) {
    return (
      <div className="slide-up" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
        <div style={{ textAlign: 'center', maxWidth: 420 }}>
          <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'rgba(34,197,94,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
            <CheckCircle size={40} color="#22c55e" />
          </div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 800, marginBottom: 12 }}>Registration Complete!</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 28, lineHeight: 1.7 }}>
            <strong>{form.firstName} {form.lastName}</strong>'s profile has been created successfully. They'll receive a welcome email at <strong>{form.email}</strong>.
          </p>
          <button className="btn btn-primary" onClick={handleReset}>Register Another</button>
        </div>
        {toast && <Toast {...toast} onClose={() => setToast(null)} />}
      </div>
    )
  }

  return (
    <div className="slide-up">
      <div className="page-header">
        <div>
          <h1 className="page-title">Registration Form</h1>
          <p className="page-subtitle">Add a new team member to the system</p>
        </div>
      </div>

     
      <div style={{ display: 'flex', alignItems: 'center', gap: 0, marginBottom: 36, maxWidth: 480 }}>
        {[
          { n: 1, label: 'Personal Info' },
          { n: 2, label: 'Work & Address' },
        ].map((s, i) => (
          <React.Fragment key={s.n}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{
                width: 36, height: 36, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontWeight: 700, fontSize: 14, fontFamily: 'var(--font-display)',
                background: step >= s.n ? 'var(--accent-primary)' : 'var(--bg-tertiary)',
                color: step >= s.n ? '#fff' : 'var(--text-muted)',
                border: `2px solid ${step >= s.n ? 'var(--accent-primary)' : 'var(--border)'}`,
                transition: 'all 0.3s ease'
              }}>
                {step > s.n ? '✓' : s.n}
              </div>
              <span style={{ fontSize: 14, fontWeight: step === s.n ? 600 : 400, color: step === s.n ? 'var(--text-primary)' : 'var(--text-muted)', transition: 'color 0.3s ease' }}>{s.label}</span>
            </div>
            {i < 1 && <div style={{ flex: 1, height: 2, background: step > 1 ? 'var(--accent-primary)' : 'var(--border)', margin: '0 16px', transition: 'background 0.3s ease' }} />}
          </React.Fragment>
        ))}
      </div>

      <div className="card" style={{ maxWidth: 760 }}>
        <form onSubmit={handleSubmit}>
          {step === 1 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, marginBottom: 24, display: 'flex', alignItems: 'center', gap: 10 }}>
                <User size={20} color="var(--accent-primary)" /> Personal Information
              </h3>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
                <div className="form-group">
                  <label className="form-label">First Name *</label>
                  <input className={`form-input ${errors.firstName ? 'error' : ''}`} placeholder="Arjun" value={form.firstName} onChange={set('firstName')} />
                  {errors.firstName && <span className="form-error">{errors.firstName}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label">Last Name *</label>
                  <input className={`form-input ${errors.lastName ? 'error' : ''}`} placeholder="Sharma" value={form.lastName} onChange={set('lastName')} />
                  {errors.lastName && <span className="form-error">{errors.lastName}</span>}
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
                <div className="form-group">
                  <label className="form-label">Email Address *</label>
                  <div style={{ position: 'relative' }}>
                    <Mail size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                    <input type="email" className={`form-input ${errors.email ? 'error' : ''}`} style={{ paddingLeft: 36 }} placeholder="arjun@company.com" value={form.email} onChange={set('email')} />
                  </div>
                  {errors.email && <span className="form-error">{errors.email}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label">Phone Number *</label>
                  <div style={{ position: 'relative' }}>
                    <Phone size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                    <input className={`form-input ${errors.phone ? 'error' : ''}`} style={{ paddingLeft: 36 }} placeholder="9876543210" value={form.phone} onChange={set('phone')} />
                  </div>
                  {errors.phone && <span className="form-error">{errors.phone}</span>}
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
                <div className="form-group">
                  <label className="form-label">Date of Birth *</label>
                  <div style={{ position: 'relative' }}>
                    <Calendar size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                    <input type="date" className={`form-input ${errors.dob ? 'error' : ''}`} style={{ paddingLeft: 36 }} value={form.dob} onChange={set('dob')} />
                  </div>
                  {errors.dob && <span className="form-error">{errors.dob}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label">Gender *</label>
                  <select className={`form-select ${errors.gender ? 'error' : ''}`} value={form.gender} onChange={set('gender')}>
                    <option value="">Select gender</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Non-binary</option>
                    <option>Prefer not to say</option>
                  </select>
                  {errors.gender && <span className="form-error">{errors.gender}</span>}
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: 28 }}>
                <label className="form-label">Short Bio (Optional)</label>
                <textarea className="form-input" rows={3} placeholder="Tell us a bit about yourself..." value={form.bio} onChange={set('bio')} style={{ resize: 'vertical', minHeight: 80 }} />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button type="button" className="btn btn-primary" onClick={handleNext}>
                  Next: Work & Address →
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, marginBottom: 24, display: 'flex', alignItems: 'center', gap: 10 }}>
                <Briefcase size={20} color="var(--accent-primary)" /> Work & Address Details
              </h3>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
                <div className="form-group">
                  <label className="form-label">Department *</label>
                  <select className={`form-select ${errors.department ? 'error' : ''}`} value={form.department} onChange={set('department')}>
                    <option value="">Select department</option>
                    {departments.map(d => <option key={d}>{d}</option>)}
                  </select>
                  {errors.department && <span className="form-error">{errors.department}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label">Role Level *</label>
                  <select className={`form-select ${errors.role ? 'error' : ''}`} value={form.role} onChange={set('role')}>
                    <option value="">Select role</option>
                    {roles.map(r => <option key={r}>{r}</option>)}
                  </select>
                  {errors.role && <span className="form-error">{errors.role}</span>}
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: 20 }}>
                <label className="form-label">Street Address *</label>
                <div style={{ position: 'relative' }}>
                  <MapPin size={15} style={{ position: 'absolute', left: 12, top: 14, color: 'var(--text-muted)' }} />
                  <input className={`form-input ${errors.address ? 'error' : ''}`} style={{ paddingLeft: 36 }} placeholder="123 MG Road, Nungambakkam" value={form.address} onChange={set('address')} />
                </div>
                {errors.address && <span className="form-error">{errors.address}</span>}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20, marginBottom: 28 }}>
                <div className="form-group">
                  <label className="form-label">City *</label>
                  <input className={`form-input ${errors.city ? 'error' : ''}`} placeholder="Chennai" value={form.city} onChange={set('city')} />
                  {errors.city && <span className="form-error">{errors.city}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label">State *</label>
                  <select className={`form-select ${errors.state ? 'error' : ''}`} value={form.state} onChange={set('state')}>
                    <option value="">Select state</option>
                    {states.map(s => <option key={s}>{s}</option>)}
                  </select>
                  {errors.state && <span className="form-error">{errors.state}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label">Pincode *</label>
                  <input className={`form-input ${errors.pincode ? 'error' : ''}`} placeholder="600001" value={form.pincode} onChange={set('pincode')} maxLength={6} />
                  {errors.pincode && <span className="form-error">{errors.pincode}</span>}
                </div>
              </div>

          
              <div style={{ padding: '16px 20px', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-sm)', marginBottom: 28, border: `1px solid ${errors.terms ? '#ef4444' : 'var(--border)'}` }}>
                <label style={{ display: 'flex', alignItems: 'flex-start', gap: 12, cursor: 'pointer' }}>
                  <input type="checkbox" checked={form.terms} onChange={set('terms')} style={{ marginTop: 2, accentColor: 'var(--accent-primary)', width: 16, height: 16, flexShrink: 0 }} />
                  <span style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                    I confirm that all information provided is accurate and I agree to the{' '}
                    <span style={{ color: 'var(--accent-primary)', cursor: 'pointer' }}>Terms of Service</span>{' '}
                    and <span style={{ color: 'var(--accent-primary)', cursor: 'pointer' }}>Privacy Policy</span>.
                  </span>
                </label>
                {errors.terms && <span className="form-error" style={{ marginTop: 8, display: 'block' }}>{errors.terms}</span>}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setStep(1)}>
                  ← Back
                </button>
                <button type="submit" className="btn btn-primary" disabled={loading}>
                  {loading ? <><span className="spinner" /> Submitting...</> : '✓ Submit Registration'}
                </button>
              </div>
            </div>
          )}
        </form>
      </div>

      {toast && <Toast {...toast} onClose={() => setToast(null)} />}

      <style>{`
        @media (max-width: 600px) {
          .card form > div > div[style*="grid-template-columns"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  )
}
