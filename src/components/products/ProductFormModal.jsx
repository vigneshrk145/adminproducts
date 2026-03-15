import React, { useState, useEffect, useRef } from 'react'
import { X, Upload, Image, AlertCircle, CheckCircle2, Package } from 'lucide-react'

const CATEGORIES = ['Electronics', 'Furniture', 'Accessories', 'Storage']
const STATUSES = [
  { value: 'active', label: 'In Stock' },
  { value: 'low_stock', label: 'Low Stock' },
  { value: 'out_of_stock', label: 'Out of Stock' },
]

const EMPTY_FORM = {
  name: '', brand: '', sku: '', category: '', price: '',
  stock: '', status: 'active', description: '', image: '', rating: '', reviews: ''
}

function generateSKU(name, brand) {
  if (!name || !brand) return ''
  const b = brand.replace(/\s+/g, '').slice(0, 3).toUpperCase()
  const n = name.replace(/\s+/g, '-').slice(0, 8).toUpperCase()
  return `${b}-${n}`
}

export default function ProductFormModal({ product, onClose, onSave }) {
  const isEdit = !!product
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [saved, setSaved] = useState(false)
  const [imagePreview, setImagePreview] = useState('')
  const [dragOver, setDragOver] = useState(false)
  const fileRef = useRef()

  useEffect(() => {
    if (product) {
      setForm({
        name: product.name || '',
        brand: product.brand || '',
        sku: product.sku || '',
        category: product.category || '',
        price: product.price?.toString() || '',
        stock: product.stock?.toString() || '',
        status: product.status || 'active',
        description: product.description || '',
        image: product.image || '',
        rating: product.rating?.toString() || '',
        reviews: product.reviews?.toString() || '',
      })
      setImagePreview(product.image || '')
    }
  }, [product])

  const set = (key) => (e) => {
    const val = e.target.value
    setForm(f => {
      const next = { ...f, [key]: val }
      
      if (!isEdit && (key === 'name' || key === 'brand')) {
        next.sku = generateSKU(key === 'name' ? val : f.name, key === 'brand' ? val : f.brand)
      }
      return next
    })
    if (key === 'image') setImagePreview(val)
    setErrors(er => ({ ...er, [key]: '' }))
  }

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Product name is required'
    else if (form.name.trim().length < 3) e.name = 'Name must be at least 3 characters'
    if (!form.brand.trim()) e.brand = 'Brand is required'
    if (!form.sku.trim()) e.sku = 'SKU is required'
    if (!form.category) e.category = 'Please select a category'
    if (!form.price) e.price = 'Price is required'
    else if (isNaN(form.price) || Number(form.price) <= 0) e.price = 'Enter a valid price greater than 0'
    if (!form.stock && form.stock !== '0') e.stock = 'Stock quantity is required'
    else if (isNaN(form.stock) || Number(form.stock) < 0) e.stock = 'Stock must be 0 or more'
    if (!form.description.trim()) e.description = 'Description is required'
    else if (form.description.trim().length < 20) e.description = 'Description must be at least 20 characters'
    if (form.rating && (isNaN(form.rating) || Number(form.rating) < 0 || Number(form.rating) > 5)) e.rating = 'Rating must be 0–5'
    return e
  }

  const handleImageFile = (file) => {
    if (!file || !file.type.startsWith('image/')) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      setImagePreview(ev.target.result)
      setForm(f => ({ ...f, image: ev.target.result }))
    }
    reader.readAsDataURL(file)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragOver(false)
    handleImageFile(e.dataTransfer.files[0])
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setLoading(true)
    await new Promise(r => setTimeout(r, 900))

    const saved = {
      ...product,
      id: product?.id || Date.now(),
      name: form.name.trim(),
      brand: form.brand.trim(),
      sku: form.sku.trim(),
      category: form.category,
      price: parseFloat(parseFloat(form.price).toFixed(2)),
      stock: parseInt(form.stock),
      status: form.status,
      description: form.description.trim(),
      image: form.image || `https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80`,
      rating: form.rating ? parseFloat(parseFloat(form.rating).toFixed(1)) : 4.0,
      reviews: form.reviews ? parseInt(form.reviews) : 0,
    }

    setLoading(false)
    setSaved(true)
    await new Promise(r => setTimeout(r, 600))
    onSave(saved)
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" style={{ maxWidth: 760 }} onClick={e => e.stopPropagation()}>
       
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '24px 28px', borderBottom: '1px solid var(--border)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: 'var(--radius-sm)', background: 'rgba(232,83,26,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Package size={20} color="var(--accent-primary)" />
            </div>
            <div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 800 }}>
                {isEdit ? 'Edit Product' : 'Add New Product'}
              </h2>
              <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>
                {isEdit ? `Editing: ${product.name}` : 'Fill in the details to add a product'}
              </p>
            </div>
          </div>
          <button onClick={onClose} style={{ background: 'var(--bg-tertiary)', border: 'none', borderRadius: '50%', width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--text-secondary)', transition: 'var(--transition)' }}>
            <X size={18} />
          </button>
        </div>

   
        <form onSubmit={handleSubmit}>
          <div style={{ padding: '28px', overflowY: 'auto', maxHeight: 'calc(90vh - 160px)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>

             
                <div className="form-group">
                  <label className="form-label">Product Image</label>
                  <div
                    onClick={() => fileRef.current?.click()}
                    onDragOver={e => { e.preventDefault(); setDragOver(true) }}
                    onDragLeave={() => setDragOver(false)}
                    onDrop={handleDrop}
                    style={{
                      border: `2px dashed ${dragOver ? 'var(--accent-primary)' : 'var(--border)'}`,
                      borderRadius: 'var(--radius-md)',
                      cursor: 'pointer',
                      background: dragOver ? 'rgba(232,83,26,0.05)' : 'var(--bg-tertiary)',
                      transition: 'all 0.2s ease',
                      overflow: 'hidden',
                      aspectRatio: '4/3',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      position: 'relative',
                    }}
                  >
                    {imagePreview ? (
                      <>
                        <img src={imagePreview} alt="preview" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} onError={() => setImagePreview('')} />
                        <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0, transition: 'opacity 0.2s' }}
                          onMouseEnter={e => e.currentTarget.style.opacity = 1}
                          onMouseLeave={e => e.currentTarget.style.opacity = 0}>
                          <span style={{ color: '#fff', fontSize: 13, fontWeight: 600 }}>Change Image</span>
                        </div>
                      </>
                    ) : (
                      <div style={{ textAlign: 'center', padding: 24 }}>
                        <Upload size={28} style={{ color: 'var(--text-muted)', margin: '0 auto 10px' }} />
                        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 4 }}>
                          Click or drag to upload
                        </div>
                        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>PNG, JPG, WebP up to 5MB</div>
                      </div>
                    )}
                  </div>
                  <input ref={fileRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={e => handleImageFile(e.target.files[0])} />

              
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 10 }}>
                    <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
                    <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>or paste URL</span>
                    <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
                  </div>
                  <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                    <input
                      className="form-input"
                      placeholder="https://example.com/image.jpg"
                      value={form.image.startsWith('data:') ? '' : form.image}
                      onChange={set('image')}
                      style={{ fontSize: 13 }}
                    />
                    {form.image && !form.image.startsWith('data:') && (
                      <button type="button" className="btn btn-secondary btn-sm" onClick={() => { setImagePreview(form.image) }} style={{ whiteSpace: 'nowrap' }}>
                        Preview
                      </button>
                    )}
                  </div>
                </div>

              
                <div className="form-group">
                  <label className="form-label">Description *</label>
                  <textarea
                    className={`form-input ${errors.description ? 'error' : ''}`}
                    rows={5}
                    placeholder="Describe the product features, materials, compatibility..."
                    value={form.description}
                    onChange={set('description')}
                    style={{ resize: 'vertical', minHeight: 100 }}
                  />
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
                    {errors.description
                      ? <span className="form-error"><AlertCircle size={12} />{errors.description}</span>
                      : <span />
                    }
                    <span style={{ fontSize: 11, color: form.description.length < 20 ? 'var(--text-muted)' : '#22c55e' }}>
                      {form.description.length} / 20 min
                    </span>
                  </div>
                </div>
              </div>

              
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>

                <div className="form-group">
                  <label className="form-label">Product Name *</label>
                  <input
                    className={`form-input ${errors.name ? 'error' : ''}`}
                    placeholder="e.g. Wireless Noise-Cancelling Headphones"
                    value={form.name}
                    onChange={set('name')}
                  />
                  {errors.name && <span className="form-error"><AlertCircle size={12} />{errors.name}</span>}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                  <div className="form-group">
                    <label className="form-label">Brand *</label>
                    <input
                      className={`form-input ${errors.brand ? 'error' : ''}`}
                      placeholder="e.g. SoundCore"
                      value={form.brand}
                      onChange={set('brand')}
                    />
                    {errors.brand && <span className="form-error"><AlertCircle size={12} />{errors.brand}</span>}
                  </div>
                  <div className="form-group">
                    <label className="form-label">SKU *</label>
                    <input
                      className={`form-input ${errors.sku ? 'error' : ''}`}
                      placeholder="e.g. SC-WH1000"
                      value={form.sku}
                      onChange={set('sku')}
                    />
                    {errors.sku && <span className="form-error"><AlertCircle size={12} />{errors.sku}</span>}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Category *</label>
                  <select
                    className={`form-select ${errors.category ? 'error' : ''}`}
                    value={form.category}
                    onChange={set('category')}
                  >
                    <option value="">Select a category</option>
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                  {errors.category && <span className="form-error"><AlertCircle size={12} />{errors.category}</span>}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                  <div className="form-group">
                    <label className="form-label">Price (USD) *</label>
                    <div style={{ position: 'relative' }}>
                      <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', fontSize: 14, fontWeight: 600 }}>$</span>
                      <input
                        className={`form-input ${errors.price ? 'error' : ''}`}
                        style={{ paddingLeft: 28 }}
                        placeholder="0.00"
                        type="number"
                        step="0.01"
                        min="0"
                        value={form.price}
                        onChange={set('price')}
                      />
                    </div>
                    {errors.price && <span className="form-error"><AlertCircle size={12} />{errors.price}</span>}
                  </div>
                  <div className="form-group">
                    <label className="form-label">Stock Quantity *</label>
                    <input
                      className={`form-input ${errors.stock ? 'error' : ''}`}
                      placeholder="0"
                      type="number"
                      min="0"
                      value={form.stock}
                      onChange={set('stock')}
                    />
                    {errors.stock && <span className="form-error"><AlertCircle size={12} />{errors.stock}</span>}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Stock Status *</label>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
                    {STATUSES.map(s => (
                      <button
                        key={s.value}
                        type="button"
                        onClick={() => { setForm(f => ({ ...f, status: s.value })); setErrors(e => ({ ...e, status: '' })) }}
                        style={{
                          padding: '9px 8px',
                          borderRadius: 'var(--radius-sm)',
                          border: `1.5px solid ${form.status === s.value
                            ? s.value === 'active' ? '#22c55e' : s.value === 'low_stock' ? '#f59e0b' : '#ef4444'
                            : 'var(--border)'}`,
                          background: form.status === s.value
                            ? s.value === 'active' ? 'rgba(34,197,94,0.1)' : s.value === 'low_stock' ? 'rgba(245,158,11,0.1)' : 'rgba(239,68,68,0.1)'
                            : 'var(--bg-tertiary)',
                          cursor: 'pointer',
                          fontSize: 12,
                          fontWeight: 600,
                          fontFamily: 'var(--font-body)',
                          color: form.status === s.value
                            ? s.value === 'active' ? '#16a34a' : s.value === 'low_stock' ? '#d97706' : '#dc2626'
                            : 'var(--text-secondary)',
                          transition: 'all 0.2s ease',
                          textAlign: 'center',
                        }}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                  <div className="form-group">
                    <label className="form-label">Rating <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>(0–5)</span></label>
                    <input
                      className={`form-input ${errors.rating ? 'error' : ''}`}
                      placeholder="4.5"
                      type="number"
                      step="0.1"
                      min="0"
                      max="5"
                      value={form.rating}
                      onChange={set('rating')}
                    />
                    {errors.rating && <span className="form-error"><AlertCircle size={12} />{errors.rating}</span>}
                  </div>
                  <div className="form-group">
                    <label className="form-label">Reviews Count</label>
                    <input
                      className="form-input"
                      placeholder="0"
                      type="number"
                      min="0"
                      value={form.reviews}
                      onChange={set('reviews')}
                    />
                  </div>
                </div>

              
                {(form.name || form.price) && (
                  <div style={{ padding: '14px 16px', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 12 }}>
                    {imagePreview
                      ? <img src={imagePreview} alt="" style={{ width: 40, height: 40, borderRadius: 8, objectFit: 'cover' }} onError={() => {}} />
                      : <div style={{ width: 40, height: 40, borderRadius: 8, background: 'var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Image size={18} color="var(--text-muted)" /></div>
                    }
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontWeight: 700, fontSize: 13, fontFamily: 'var(--font-display)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {form.name || 'Product Name'}
                      </div>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{form.brand || 'Brand'} · {form.category || 'Category'}</div>
                    </div>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 16, color: 'var(--accent-primary)', flexShrink: 0 }}>
                      {form.price ? `$${parseFloat(form.price).toFixed(2)}` : '—'}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

        
          <div style={{ padding: '16px 28px', borderTop: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <div style={{ display: 'flex', gap: 10 }}>
              {!isEdit && (
                <button type="button" className="btn btn-ghost" onClick={() => { setForm(EMPTY_FORM); setImagePreview(''); setErrors({}) }}>
                  Clear Form
                </button>
              )}
              <button type="submit" className="btn btn-primary" disabled={loading || saved} style={{ minWidth: 140 }}>
                {saved
                  ? <><CheckCircle2 size={16} /> {isEdit ? 'Updated!' : 'Added!'}</>
                  : loading
                    ? <><span className="spinner" /> {isEdit ? 'Saving...' : 'Adding...'}</>
                    : isEdit ? 'Save Changes' : 'Add Product'
                }
              </button>
            </div>
          </div>
        </form>

        <style>{`
          @media (max-width: 640px) {
            .modal > form > div:first-child > div {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
      </div>
    </div>
  )
}
