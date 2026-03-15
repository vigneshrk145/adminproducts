import React, { useState, useMemo } from 'react'
import { Search, Plus, Mail, MoreHorizontal } from 'lucide-react'
import { users } from '../data/mockData'
import Pagination from '../components/shared/Pagination'

const ITEMS_PER_PAGE = 6

const ROLE_BADGE = { Admin: 'info', Manager: 'warning', Developer: 'success', Designer: 'danger', Analyst: 'neutral' }
const STATUS_BADGE = { active: 'success', inactive: 'danger', pending: 'warning' }
const AVATAR_COLORS = ['avatar-primary', 'avatar-blue', 'avatar-green', 'avatar-purple']

const STATUS_TABS = ['all', 'active', 'inactive', 'pending']

export default function UsersList() {
  const [search,  setSearch]  = useState('')
  const [filter,  setFilter]  = useState('all')
  const [page,    setPage]    = useState(1)

  const filtered = useMemo(() => {
    let list = [...users]
    if (search) list = list.filter(u =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.role.toLowerCase().includes(search.toLowerCase())
    )
    if (filter !== 'all') list = list.filter(u => u.status === filter)
    return list
  }, [search, filter])

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE)
  const paginated  = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)

  const handleSearch = e => { setSearch(e.target.value); setPage(1) }
  const handleFilter = f => { setFilter(f); setPage(1) }

  return (
    <div className="slide-up">

    
      <div className="page-header">
        <div>
          <h1 className="page-title">Users</h1>
          <p className="page-subtitle">{users.length} team members</p>
        </div>
        <button className="btn btn-primary">
          <Plus size={16} /> Invite User
        </button>
      </div>

    
      <div className="stats-grid" style={{ marginBottom: 28 }}>
        {[
          { label: 'Total Users',         value: users.length,                                   color: 'var(--accent-primary)' },
          { label: 'Active',              value: users.filter(u => u.status === 'active').length, color: '#22c55e' },
          { label: 'Inactive',            value: users.filter(u => u.status === 'inactive').length,'color': '#ef4444' },
          { label: 'Pending Invite',      value: users.filter(u => u.status === 'pending').length, color: '#f59e0b' },
        ].map(s => (
          <div key={s.label} className="stat-card">
            <div className="stat-card-header">
              <p className="stat-card-label">{s.label}</p>
            </div>
            <p className="stat-card-value" style={{ color: s.color }}>{s.value}</p>
          </div>
        ))}
      </div>

     
      <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap', alignItems: 'center' }}>
        <div className="search-box" style={{ flex: 1, minWidth: 240, maxWidth: 380 }}>
          <Search size={16} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
          <input placeholder="Search by name, email or role..." value={search} onChange={handleSearch} />
        </div>
        <div className="filter-bar" style={{ margin: 0 }}>
          {STATUS_TABS.map(s => (
            <button
              key={s}
              className={`filter-chip ${filter === s ? 'active' : ''}`}
              onClick={() => handleFilter(s)}
              style={{ textTransform: 'capitalize' }}
            >
              {s === 'all' ? 'All' : s}
            </button>
          ))}
        </div>
      </div>

     
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="table-wrapper" style={{ border: 'none' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Role</th>
                <th>Status</th>
                <th>Joined</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginated.map((u, i) => (
                <tr key={u.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div className={`avatar ${AVATAR_COLORS[i % AVATAR_COLORS.length]}`}>{u.avatar}</div>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 14 }}>{u.name}</div>
                        <div style={{ fontSize: 12, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                          <Mail size={11} /> {u.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td><span className={`badge badge-${ROLE_BADGE[u.role] || 'neutral'}`}>{u.role}</span></td>
                  <td>
                    <span className={`badge badge-${STATUS_BADGE[u.status]}`} style={{ textTransform: 'capitalize' }}>
                      {u.status}
                    </span>
                  </td>
                  <td style={{ color: 'var(--text-muted)', fontSize: 13 }}>{u.joined}</td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button className="btn btn-ghost btn-sm">Edit</button>
                      <button className="btn btn-ghost btn-sm" style={{ padding: '7px 8px' }}>
                        <MoreHorizontal size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

     
      {paginated.length === 0 && (
        <div style={{ textAlign: 'center', padding: '48px 24px', color: 'var(--text-muted)' }}>
          No users match your current filter.
        </div>
      )}

     
      {totalPages > 1 && (
        <div style={{ marginTop: 24, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
          <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>
            Showing {(page - 1) * ITEMS_PER_PAGE + 1}–{Math.min(page * ITEMS_PER_PAGE, filtered.length)} of {filtered.length}
          </span>
          <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
        </div>
      )}
    </div>
  )
}
