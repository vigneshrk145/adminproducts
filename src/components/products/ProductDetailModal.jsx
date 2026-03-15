import React, { useState } from 'react'
import { X, Star, ShoppingCart, Package, Tag, BarChart2, Shield, Truck, Pencil, Trash2 } from 'lucide-react'

export default function ProductDetailModal({ product: p, onClose, onEdit, onDelete }) {
  const [qty, setQty] = useState(1)
  const [tab, setTab] = useState('overview')

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" style={{ maxWidth: 860 }} onClick={e => e.stopPropagation()}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: 480 }}>
        
          <div style={{ background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-xl) 0 0 var(--radius-xl)', overflow: 'hidden', position: 'relative' }}>
            <img
              src={p.image}
              alt={p.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              onError={e => { e.target.style.display = 'none' }}
            />
            <div style={{ position: 'absolute', top: 16, left: 16 }}>
              <span className="badge badge-info">{p.category}</span>
            </div>
          </div>

          {/* Content side */}
          <div style={{ padding: '32px', overflowY: 'auto', position: 'relative' }}>
            <div style={{ position: 'absolute', top: 16, right: 16, display: 'flex', gap: 6 }}>
              {onEdit && (
                <button onClick={onEdit} title="Edit product" style={{ background: 'rgba(45,107,228,0.12)', border: 'none', borderRadius: '50%', width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#2d6be4' }}>
                  <Pencil size={15} />
                </button>
              )}
              {/* {onDelete && (
                <button onClick={onDelete} title="Delete product" style={{ background: 'rgba(239,68,68,0.12)', border: 'none', borderRadius: '50%', width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#ef4444' }}>
                  <Trash2 size={15} />
                </button>
              )} */}
              <button onClick={onClose} style={{ background: 'var(--bg-tertiary)', border: 'none', borderRadius: '50%', width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--text-secondary)' }}>
                <X size={16} />
              </button>
            </div>

            <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--accent-primary)', marginBottom: 8 }}>
              {p.brand}
            </div>
            <h2 style={{  fontSize: 22, fontWeight: 700, lineHeight: 1.2, marginBottom: 12 }}>{p.name}</h2>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              <div style={{ display: 'flex', gap: 2 }}>
                {[1,2,3,4,5].map(i => (
                  <Star key={i} size={14} fill={i <= Math.round(p.rating) ? '#f59e0b' : 'none'} color="#f59e0b" />
                ))}
              </div>
              <span style={{ fontSize: 14, fontWeight: 600 }}>{p.rating}</span>
              <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>({p.reviews.toLocaleString()} reviews)</span>
            </div>

            <div style={{  fontSize: 28, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 16 }}>
              ${p.price.toFixed(2)}
            </div>

            {/* Tabs */}
            <div style={{ display: 'flex', gap: 0, borderBottom: '1px solid var(--border)', marginBottom: 16 }}>
              {['overview', 'details'].map(t => (
                <button key={t} onClick={() => setTab(t)} style={{
                  padding: '8px 16px', background: 'none', border: 'none', cursor: 'pointer',
                  fontSize: 13, fontWeight: 600, fontFamily: 'var(--font-body)',
                  color: tab === t ? 'var(--accent-primary)' : 'var(--text-muted)',
                  borderBottom: `2px solid ${tab === t ? 'var(--accent-primary)' : 'transparent'}`,
                  marginBottom: -1, textTransform: 'capitalize'
                }}>
                  {t}
                </button>
              ))}
            </div>

            {tab === 'overview' && (
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 20 }}>{p.description}</p>
            )}

            {tab === 'details' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
                {[
                  { icon: Tag, label: 'SKU', value: p.sku },
                  { icon: Package, label: 'Stock', value: `${p.stock} units` },
                  { icon: BarChart2, label: 'Category', value: p.category },
                  { icon: Shield, label: 'Status', value: p.status.replace('_', ' ') },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-sm)' }}>
                    <Icon size={15} color="var(--text-muted)" />
                    <span style={{ fontSize: 13, color: 'var(--text-secondary)', flex: 1 }}>{label}</span>
                    <span style={{ fontSize: 13, fontWeight: 600 }}>{value}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Perks */}
            <div style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap' }}>
              {[
                { icon: Truck, text: 'Free Shipping' },
                { icon: Shield, text: '2yr Warranty' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--text-secondary)', background: 'var(--bg-tertiary)', padding: '6px 12px', borderRadius: 99 }}>
                  <Icon size={13} color="var(--accent-primary)" /> {text}
                </div>
              ))}
            </div>

            {/* Qty + Add */}
            <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', border: '1.5px solid var(--border)', borderRadius: 'var(--radius-sm)', overflow: 'hidden' }}>
                <button onClick={() => setQty(q => Math.max(1, q - 1))} style={{ padding: '10px 14px', background: 'none', border: 'none', cursor: 'pointer', fontSize: 18, color: 'var(--text-secondary)', lineHeight: 1 }}>−</button>
                <span style={{ padding: '0 8px', fontWeight: 700, minWidth: 28, textAlign: 'center' }}>{qty}</span>
                <button onClick={() => setQty(q => q + 1)} style={{ padding: '10px 14px', background: 'none', border: 'none', cursor: 'pointer', fontSize: 18, color: 'var(--text-secondary)', lineHeight: 1 }}>+</button>
              </div>
              <button className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }} disabled={p.status === 'out_of_stock'}>
                <ShoppingCart size={16} />
                {p.status === 'out_of_stock' ? 'Out of Stock' : 'Add to Cart'}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile layout fix */}
        <style>{`
          @media (max-width: 640px) {
            .modal > div { grid-template-columns: 1fr !important; }
            .modal > div > div:first-child { min-height: 220px; border-radius: var(--radius-xl) var(--radius-xl) 0 0 !important; }
          }
        `}</style>
      </div>
    </div>
  )
}
