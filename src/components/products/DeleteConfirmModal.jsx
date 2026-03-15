import React, { useState } from 'react'
import { X, AlertTriangle, Trash2 } from 'lucide-react'

export default function DeleteConfirmModal({ product, onClose, onConfirm }) {
  const [loading, setLoading] = useState(false)
  const [confirmText, setConfirmText] = useState('')

  const requiredText = 'DELETE'
  const isConfirmed = confirmText === requiredText

  const handleDelete = async () => {
    if (!isConfirmed) return
    setLoading(true)
    await new Promise(r => setTimeout(r, 800))
    onConfirm(product.id)
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" style={{ maxWidth: 460 }} onClick={e => e.stopPropagation()}>
     
        <div style={{ padding: '24px 24px 0', display: 'flex', justifyContent: 'flex-end' }}>
          <button onClick={onClose} style={{ background: 'var(--bg-tertiary)', border: 'none', borderRadius: '50%', width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--text-secondary)' }}>
            <X size={16} />
          </button>
        </div>

       
        <div style={{ padding: '0 28px 28px', textAlign: 'center' }}>
         
          <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'rgba(239,68,68,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '8px auto 20px' }}>
            <AlertTriangle size={34} color="#ef4444" />
          </div>

          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 800, marginBottom: 8, color: 'var(--text-primary)' }}>
            Delete Product?
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: 14, lineHeight: 1.6, marginBottom: 20 }}>
            This action <strong style={{ color: 'var(--text-primary)' }}>cannot be undone</strong>. The product and all its associated data will be permanently removed.
          </p>

        
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', marginBottom: 24, textAlign: 'left' }}>
            <img
              src={product.image}
              alt={product.name}
              style={{ width: 52, height: 52, borderRadius: 10, objectFit: 'cover', background: 'var(--border)', flexShrink: 0 }}
              onError={e => { e.target.style.display = 'none' }}
            />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 700, fontSize: 14, fontFamily: 'var(--font-display)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {product.name}
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
                {product.brand} · {product.sku}
              </div>
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 15, color: 'var(--text-primary)', flexShrink: 0 }}>
              ${product.price?.toFixed(2)}
            </div>
          </div>

          <div className="form-group" style={{ textAlign: 'left', marginBottom: 24 }}>
            <label className="form-label" style={{ marginBottom: 8 }}>
              Type <strong style={{ color: '#ef4444', letterSpacing: '0.05em' }}>{requiredText}</strong> to confirm deletion
            </label>
            <input
              className="form-input"
              placeholder={`Type ${requiredText} here`}
              value={confirmText}
              onChange={e => setConfirmText(e.target.value.toUpperCase())}
              style={{
                borderColor: confirmText && !isConfirmed ? '#ef4444' : isConfirmed ? '#22c55e' : 'var(--border)',
                letterSpacing: '0.08em',
                fontWeight: 600,
              }}
              autoFocus
            />
            {confirmText && !isConfirmed && (
              <span className="form-error" style={{ marginTop: 6 }}>
                Type exactly "{requiredText}" to enable deletion
              </span>
            )}
            {isConfirmed && (
              <span style={{ fontSize: 12, color: '#22c55e', marginTop: 6, display: 'flex', alignItems: 'center', gap: 4 }}>
                ✓ Confirmed — you may now delete
              </span>
            )}
          </div>

      
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn btn-secondary btn-full" onClick={onClose}>
              Cancel
            </button>
            <button
              className="btn btn-danger btn-full"
              onClick={handleDelete}
              disabled={!isConfirmed || loading}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}
            >
              {loading
                ? <><span className="spinner" style={{ borderTopColor: '#fff', borderColor: 'rgba(255,255,255,0.3)' }} /> Deleting...</>
                : <><Trash2 size={16} /> Delete Product</>
              }
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
