import React from 'react'
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend
} from 'recharts'
import { TrendingUp, TrendingDown, Package, Users, ShoppingCart, DollarSign, ArrowUpRight } from 'lucide-react'
import { revenueData, recentOrders } from '../../data/mockData'
import { useAuth } from '../../context/AuthContext'

const stats = [
  { label: 'Total Revenue', value: '$84.2K', change: '+12.5%', up: true, icon: DollarSign, color: '#e8531a', bg: 'rgba(232,83,26,0.1)' },
  { label: 'Total Orders',  value: '2,841',  change: '+8.2%',  up: true, icon: ShoppingCart, color: '#2d6be4', bg: 'rgba(45,107,228,0.1)' },
  { label: 'Products',      value: '1,204',  change: '+3.1%',  up: true, icon: Package,      color: '#22c55e', bg: 'rgba(34,197,94,0.1)' },
  { label: 'Active Users',  value: '573',    change: '-2.4%',  up: false,icon: Users,        color: '#8b5cf6', bg: 'rgba(139,92,246,0.1)' },
]

const ChartTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="card" style={{ padding: '12px 16px', minWidth: 160, borderRadius: 'var(--radius-sm)' }}>
      <p style={{ fontWeight: 700, marginBottom: 8, color: 'var(--text-primary)', fontSize: 13 }}>{label}</p>
      {payload.map(p => (
        <div key={p.name} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4, fontSize: 13, color: 'var(--text-secondary)' }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: p.color, display: 'inline-block', flexShrink: 0 }} />
          {p.name}: <strong style={{ color: 'var(--text-primary)' }}>
            {p.name === 'Revenue' || p.name === 'Profit' ? `$${p.value.toLocaleString()}` : p.value.toLocaleString()}
          </strong>
        </div>
      ))}
    </div>
  )
}

const statusBadge = s => {
  const map = { delivered: 'success', processing: 'info', shipped: 'warning', cancelled: 'danger' }
  return <span className={`badge badge-${map[s] || 'neutral'}`}>{s.charAt(0).toUpperCase() + s.slice(1)}</span>
}

export default function Dashboard() {

  const hour = new Date().getHours()


  return (
    <div className="slide-up">


      <div className="page-header">
        <div>
         
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn btn-secondary btn-sm">Export Report</button>
          <button className="btn btn-primary btn-sm">+ New Order</button>
        </div>
      </div>

   
      <div className="stats-grid">
        {stats.map(s => {
          const Icon = s.icon
          return (
            <div key={s.label} className="stat-card">
              <div className="stat-card-header">
                <div>
                  <p className="stat-card-label">{s.label}</p>
                  <p className="stat-card-value" style={{ marginTop: 8 }}>{s.value}</p>
                </div>
                <div className="stat-card-icon" style={{ background: s.bg }}>
                  <Icon size={22} color={s.color} />
                </div>
              </div>
              <div className={`stat-card-change ${s.up ? 'up' : 'down'}`}>
                {s.up ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                {s.change} vs last month
              </div>
            </div>
          )
        })}
      </div>

 
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20, marginBottom: 24 }}>

       
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
            <div>
              <h3 style={{ fontSize: 18 }}>Revenue Overview</h3>
              <p className="page-subtitle" style={{ marginTop: 4 }}>Monthly revenue &amp; profit</p>
            </div>
            <select className="form-select" style={{ fontSize: 13, padding: '6px 12px', width: 'auto' }}>
              <option>This Year</option>
              <option>Last Year</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={revenueData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#e8531a" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#e8531a" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="proGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#22c55e" stopOpacity={0.12} />
                  <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} />
              <Tooltip content={<ChartTooltip />} />
              <Legend wrapperStyle={{ fontSize: 13, paddingTop: 16 }} />
              <Area type="monotone" dataKey="revenue" stroke="#e8531a" strokeWidth={2.5} fill="url(#revGrad)" name="Revenue" dot={false} activeDot={{ r: 5, fill: '#e8531a' }} />
              <Area type="monotone" dataKey="profit"  stroke="#22c55e" strokeWidth={2.5} fill="url(#proGrad)" name="Profit"  dot={false} activeDot={{ r: 5, fill: '#22c55e' }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

      
        <div className="card">
          <div style={{ marginBottom: 24 }}>
            <h3 style={{ fontSize: 18 }}>Monthly Orders</h3>
            <p className="page-subtitle" style={{ marginTop: 4 }}>Order count per month</p>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={revenueData.slice(6)} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
              <Tooltip content={<ChartTooltip />} />
              <Bar dataKey="orders" fill="#2d6be4" radius={[6, 6, 0, 0]} name="Orders" maxBarSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

    
      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <div>
            <h3 style={{ fontSize: 18 }}>Recent Orders</h3>
            <p className="page-subtitle" style={{ marginTop: 4 }}>Latest 5 transactions</p>
          </div>
          <button className="btn btn-ghost btn-sm">
            View all <ArrowUpRight size={14} />
          </button>
        </div>
        <div className="table-wrapper" style={{ border: 'none' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Product</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map(o => (
                <tr key={o.id}>
                  <td><strong style={{ fontFamily: 'var(--font-display)', fontSize: 13 }}>{o.id}</strong></td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div className="avatar avatar-primary" style={{ width: 32, height: 32, fontSize: 12 }}>
                        {o.customer.split(' ').map(n => n[0]).join('')}
                      </div>
                      {o.customer}
                    </div>
                  </td>
                  <td style={{ color: 'var(--text-secondary)' }}>{o.product}</td>
                  <td><strong>${o.amount.toFixed(2)}</strong></td>
                  <td style={{ color: 'var(--text-muted)', fontSize: 13 }}>{o.date}</td>
                  <td>{statusBadge(o.status)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .dashboard-charts { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}
