import React, { useState, useMemo } from 'react'
import { Search, Download, Filter } from 'lucide-react'
import Pagination from '../components/shared/Pagination'

const ITEMS_PER_PAGE = 8

const generateOrders = () => {
  const customers = ['Arjun Sharma','Priya Mehta','Vikram Nair','Sneha Patel','Rahul Gupta','Kavya Reddy','Aditya Kumar','Deepika Singh','Rohan Joshi','Nisha Verma']
  const products  = ['Wireless Headphones','Ergonomic Chair','Ultra-Wide Monitor','Mechanical Keyboard','Smart Desk','Webcam 4K Pro','USB-C Hub','Portable SSD','Wireless Charger','Desk Lamp']
  const statuses  = ['delivered','processing','shipped','cancelled','pending']
  const methods   = ['Credit Card','UPI','Net Banking','Wallet']
  return Array.from({ length: 40 }, (_, i) => ({
    id:       `#ORD-${String(i + 1).padStart(3, '0')}`,
    customer: customers[i % customers.length],
    product:  products[i % products.length],
    amount:   parseFloat((99 + Math.random() * 800).toFixed(2)),
    status:   statuses[i % statuses.length],
    date:     `2025-0${(i % 9) + 1}-${String((i % 28) + 1).padStart(2, '0')}`,
    method:   methods[i % methods.length],
    items:    (i % 4) + 1,
  }))
}

const orders = generateOrders()

const STATUS_MAP = { delivered: 'success', processing: 'info', shipped: 'warning', cancelled: 'danger', pending: 'neutral' }

const STATUS_TABS = [
  { key: 'all',        label: 'All Orders' },
  { key: 'delivered',  label: 'Delivered' },
  { key: 'shipped',    label: 'Shipped' },
  { key: 'processing', label: 'Processing' },
  { key: 'cancelled',  label: 'Cancelled' },
]

export default function OrdersList() {
  const [search, setSearch]   = useState('')
  const [status, setStatus]   = useState('all')
  const [page, setPage]       = useState(1)

  const filtered = useMemo(() => {
    let list = [...orders]
    if (search) list = list.filter(o =>
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.customer.toLowerCase().includes(search.toLowerCase()) ||
      o.product.toLowerCase().includes(search.toLowerCase())
    )
    if (status !== 'all') list = list.filter(o => o.status === status)
    return list
  }, [search, status])

  const totalPages    = Math.ceil(filtered.length / ITEMS_PER_PAGE)
  const paginated     = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)
  const totalRevenue  = filtered.reduce((s, o) => s + (o.status !== 'cancelled' ? o.amount : 0), 0)

  const handleStatus = (s) => { setStatus(s); setPage(1) }
  const handleSearch = (e) => { setSearch(e.target.value); setPage(1) }

  return (
    <div className="slide-up">

     
      <div className="page-header">
        <div>
          <h1 className="page-title">Orders</h1>
          <p className="page-subtitle">
            {filtered.length} orders &nbsp;·&nbsp; ${totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2 })} revenue
          </p>
        </div>
        <button className="btn btn-secondary btn-sm">
          <Download size={15} /> Export
        </button>
      </div>

    
      <div className="stats-grid" style={{ marginBottom: 28 }}>
        {STATUS_TABS.map(s => {
          const count = s.key === 'all' ? orders.length : orders.filter(o => o.status === s.key).length
          const isActive = status === s.key
          return (
            <button
              key={s.key}
              onClick={() => handleStatus(s.key)}
              className="stat-card"
              style={{
                cursor: 'pointer', textAlign: 'left',
                border: `1.5px solid ${isActive ? 'var(--accent-primary)' : 'var(--border)'}`,
                background: isActive ? 'rgba(232,83,26,0.05)' : 'var(--bg-card)',
              }}
            >
              <p className="stat-card-value" style={{ color: isActive ? 'var(--accent-primary)' : 'var(--text-primary)' }}>{count}</p>
              <p className="stat-card-label" style={{ marginTop: 4 }}>{s.label}</p>
            </button>
          )
        })}
      </div>


      <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap', alignItems: 'center' }}>
        <div className="search-box" style={{ flex: 1, minWidth: 240, maxWidth: 400 }}>
          <Search size={16} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
          <input placeholder="Search by order ID, customer, product..." value={search} onChange={handleSearch} />
        </div>
        <button className="btn btn-secondary btn-sm">
          <Filter size={14} /> Filter
        </button>
      </div>

    
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="table-wrapper" style={{ border: 'none' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Product</th>
                <th>Items</th>
                <th>Amount</th>
                <th>Method</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {paginated.map(o => (
                <tr key={o.id}>
                  <td><strong style={{ fontFamily: 'var(--font-display)', fontSize: 13 }}>{o.id}</strong></td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div className="avatar avatar-primary" style={{ width: 30, height: 30, fontSize: 11 }}>
                        {o.customer.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span>{o.customer}</span>
                    </div>
                  </td>
                  <td style={{ color: 'var(--text-secondary)', fontSize: 13, maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {o.product}
                  </td>
                  <td><span className="badge badge-neutral">{o.items}</span></td>
                  <td><strong>${o.amount.toFixed(2)}</strong></td>
                  <td style={{ color: 'var(--text-secondary)', fontSize: 13 }}>{o.method}</td>
                  <td style={{ color: 'var(--text-muted)', fontSize: 13 }}>{o.date}</td>
                  <td>
                    <span className={`badge badge-${STATUS_MAP[o.status]}`} style={{ textTransform: 'capitalize' }}>
                      {o.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

     
      {paginated.length === 0 && (
        <div style={{ textAlign: 'center', padding: '48px 24px', color: 'var(--text-muted)' }}>
          No orders match your filters.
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
