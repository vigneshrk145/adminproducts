import React, { useState } from 'react'
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend
} from 'recharts'
import { revenueData, categoryData } from '../data/mockData'

const ChartTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="card" style={{ padding: '12px 16px', minWidth: 160, borderRadius: 'var(--radius-sm)' }}>
      <p style={{ fontWeight: 700, marginBottom: 8, fontSize: 13 }}>{label}</p>
      {payload.map(p => (
        <div key={p.name} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4, fontSize: 13, color: 'var(--text-secondary)' }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: p.color, display: 'inline-block', flexShrink: 0 }} />
          {p.name}: <strong style={{ color: 'var(--text-primary)' }}>{p.value.toLocaleString()}</strong>
        </div>
      ))}
    </div>
  )
}

const RADIAN = Math.PI / 180
const PieLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
  if (percent < 0.06) return null
  const r = innerRadius + (outerRadius - innerRadius) * 0.5
  const x = cx + r * Math.cos(-midAngle * RADIAN)
  const y = cy + r * Math.sin(-midAngle * RADIAN)
  return (
    <text x={x} y={y} fill="#fff" textAnchor="middle" dominantBaseline="central" fontSize={12} fontWeight={700}>
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  )
}

const weeklyVisitors = [
  { day: 'Mon', visitors: 2400 },
  { day: 'Tue', visitors: 3200 },
  { day: 'Wed', visitors: 2800 },
  { day: 'Thu', visitors: 4100 },
  { day: 'Fri', visitors: 3800 },
  { day: 'Sat', visitors: 2100 },
  { day: 'Sun', visitors: 1800 },
]

const kpis = [
  { label: 'Conversion Rate', value: '3.24%',  change: '+0.4%',  up: true },
  { label: 'Avg. Order Value', value: '$142.80', change: '+$12',   up: true },
  { label: 'Customer LTV',    value: '$890',    change: '+5.2%',  up: true },
  { label: 'Churn Rate',      value: '2.1%',    change: '-0.3%',  up: true },
]

export default function Analytics() {
  const [period, setPeriod] = useState('year')

  return (
    <div className="slide-up">

     
      <div className="page-header">
        <div>
          <h1 className="page-title">Analytics</h1>
          <p className="page-subtitle">Performance insights and trends</p>
        </div>
        <div style={{ display: 'flex', gap: 4, background: 'var(--bg-secondary)', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', padding: 4 }}>
          {['week', 'month', 'year'].map(p => (
            <button
              key={p}
              className={`btn btn-sm ${period === p ? 'btn-primary' : 'btn-ghost'}`}
              style={{ border: 'none', textTransform: 'capitalize' }}
              onClick={() => setPeriod(p)}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

  
      <div className="stats-grid" style={{ marginBottom: 28 }}>
        {kpis.map(k => (
          <div key={k.label} className="stat-card">
            <div className="stat-card-header">
              <p className="stat-card-label">{k.label}</p>
            </div>
            <p className="stat-card-value">{k.value}</p>
            <div className={`stat-card-change ${k.up ? 'up' : 'down'}`}>
              {k.change} vs last period
            </div>
          </div>
        ))}
      </div>

      
      <div className="card" style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
          <div>
            <h3 style={{ fontSize: 18 }}>Revenue vs Profit</h3>
            <p className="page-subtitle" style={{ marginTop: 4 }}>Monthly breakdown for the year</p>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={revenueData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} />
            <Tooltip content={<ChartTooltip />} />
            <Legend wrapperStyle={{ fontSize: 13, paddingTop: 16 }} />
            <Line type="monotone" dataKey="revenue" stroke="#e8531a" strokeWidth={2.5} name="Revenue" dot={{ r: 4, fill: '#e8531a' }} activeDot={{ r: 6 }} />
            <Line type="monotone" dataKey="profit"  stroke="#22c55e" strokeWidth={2.5} name="Profit"  dot={{ r: 4, fill: '#22c55e' }} activeDot={{ r: 6 }} strokeDasharray="6 2" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20 }}>

     
        <div className="card">
          <div style={{ marginBottom: 20 }}>
            <h3 style={{ fontSize: 18 }}>Weekly Visitors</h3>
            <p className="page-subtitle" style={{ marginTop: 4 }}>Unique visitors per day</p>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={weeklyVisitors} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
              <Tooltip content={<ChartTooltip />} />
              <Bar dataKey="visitors" fill="#2d6be4" radius={[6, 6, 0, 0]} name="Visitors" maxBarSize={44} />
            </BarChart>
          </ResponsiveContainer>
        </div>

  
        <div className="card">
          <div style={{ marginBottom: 16 }}>
            <h3 style={{ fontSize: 18 }}>By Category</h3>
            <p className="page-subtitle" style={{ marginTop: 4 }}>Sales distribution</p>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={categoryData} cx="50%" cy="50%" outerRadius={72} dataKey="value" labelLine={false} label={<PieLabel />}>
                {categoryData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip formatter={v => [`${v}%`, 'Share']} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 12 }}>
            {categoryData.map(c => (
              <div key={c.name} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
                <span style={{ width: 10, height: 10, borderRadius: 2, background: c.color, flexShrink: 0, display: 'inline-block' }} />
                <span className="page-subtitle" style={{ flex: 1, margin: 0 }}>{c.name}</span>
                <strong>{c.value}%</strong>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .analytics-bottom { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 640px) {
          .stats-grid { grid-template-columns: 1fr 1fr; }
        }
      `}</style>
    </div>
  )
}
