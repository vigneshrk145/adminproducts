import React, { useState, useMemo } from 'react'
import { Search, Grid3X3, List, Plus, Star, Pencil, Trash2, Package, Eye } from 'lucide-react'
import { products as initialProducts } from '../../data/mockData'
import Pagination from '../shared/Pagination'
import ProductDetailModal from './ProductDetailModal'
import ProductFormModal from './ProductFormModal'
import DeleteConfirmModal from './DeleteConfirmModal'
import Toast from '../shared/Toast'

const ITEMS_PER_PAGE = 8
const CATEGORIES = ['All', 'Electronics', 'Furniture', 'Accessories', 'Storage']

const stockBadge = p => {
  if (p.status === 'out_of_stock') return <span className="badge badge-danger">Out of Stock</span>
  if (p.status === 'low_stock')    return <span className="badge badge-warning">Low Stock</span>
  return <span className="badge badge-success">In Stock</span>
}

export default function Products() {
 
  const [productList,    setProductList]    = useState(initialProducts)
  const [search,         setSearch]         = useState('')
  const [category,       setCategory]       = useState('All')
  const [view,           setView]           = useState('grid')
  const [sort,           setSort]           = useState('name')
  const [page,           setPage]           = useState(1)
  const [viewProduct,    setViewProduct]    = useState(null)
  const [editProduct,    setEditProduct]    = useState(null)
  const [deleteProduct,  setDeleteProduct]  = useState(null)
  const [toast,          setToast]          = useState(null)


  const filtered = useMemo(() => {
    let list = [...productList]
    if (search) list = list.filter(p =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.brand.toLowerCase().includes(search.toLowerCase()) ||
      p.sku.toLowerCase().includes(search.toLowerCase())
    )
    if (category !== 'All') list = list.filter(p => p.category === category)
    if      (sort === 'price_asc')  list.sort((a, b) => a.price - b.price)
    else if (sort === 'price_desc') list.sort((a, b) => b.price - a.price)
    else if (sort === 'rating')     list.sort((a, b) => b.rating - a.rating)
    else if (sort === 'stock')      list.sort((a, b) => b.stock - a.stock)
    else                            list.sort((a, b) => a.name.localeCompare(b.name))
    return list
  }, [productList, search, category, sort])

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE)
  const paginated  = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)


  const handleSave = saved => {
    const isNew = !productList.find(p => p.id === saved.id)
    setProductList(prev => isNew ? [saved, ...prev] : prev.map(p => p.id === saved.id ? saved : p))
    setToast({ message: `"${saved.name}" ${isNew ? 'added' : 'updated'} successfully!`, type: 'success' })
    setEditProduct(null)
  }

  const handleDelete = id => {
    const name = productList.find(p => p.id === id)?.name
    setProductList(prev => prev.filter(p => p.id !== id))
    setDeleteProduct(null)
    setToast({ message: `"${name}" deleted.`, type: 'error' })
    const newTotal = Math.ceil((filtered.length - 1) / ITEMS_PER_PAGE)
    if (page > newTotal) setPage(Math.max(1, newTotal))
  }

  const stats = useMemo(() => ({
    total:  productList.length,
    active: productList.filter(p => p.status === 'active').length,
    low:    productList.filter(p => p.status === 'low_stock').length,
    out:    productList.filter(p => p.status === 'out_of_stock').length,
  }), [productList])


  return (
    <div className="slide-up">

   
      <div className="page-header">
        <div>
          <h1 className="page-title">Products</h1>
          <p className="page-subtitle">{productList.length} total products in catalog</p>
        </div>
        <button className="btn btn-primary" onClick={() => setEditProduct({})}>
          <Plus size={16} /> Add Product
        </button>
      </div>

   
      <div className="stats-grid" style={{ marginBottom: 28 }}>
        {[
          { label: 'Total Products', value: stats.total,  color: 'var(--accent-primary)' },
          { label: 'In Stock',       value: stats.active, color: '#22c55e' },
          { label: 'Low Stock',      value: stats.low,    color: '#f59e0b' },
          { label: 'Out of Stock',   value: stats.out,    color: '#ef4444' },
        ].map(s => (
          <div key={s.label} className="stat-card">
            <div className="stat-card-header">
              <p className="stat-card-label">{s.label}</p>
            </div>
            <p className="stat-card-value" style={{ color: s.color }}>{s.value}</p>
          </div>
        ))}
      </div>

     
      <div className="filter-bar">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            className={`filter-chip ${category === cat ? 'active' : ''}`}
            onClick={() => { setCategory(cat); setPage(1) }}
          >
            {cat}
            {cat !== 'All' && (
              <span style={{ marginLeft: 4, opacity: 0.7 }}>
                ({productList.filter(p => p.category === cat).length})
              </span>
            )}
          </button>
        ))}
      </div>

    
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24, flexWrap: 'wrap' }}>
        <div className="search-box" style={{ minWidth: 260, flex: 1, maxWidth: 420 }}>
          <Search size={16} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
          <input placeholder="Search by name, brand or SKU..." value={search} onChange={e => { setSearch(e.target.value); setPage(1) }} />
        </div>
        <select className="form-select" style={{ fontSize: 13, padding: '8px 14px', width: 'auto' }} value={sort} onChange={e => setSort(e.target.value)}>
          <option value="name">Sort: Name A–Z</option>
          <option value="price_asc">Price: Low → High</option>
          <option value="price_desc">Price: High → Low</option>
          <option value="rating">Highest Rated</option>
          <option value="stock">Most Stock</option>
        </select>
       
        <div style={{ display: 'flex', gap: 4, border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', padding: 4, background: 'var(--bg-secondary)' }}>
          <button className={`btn btn-sm ${view === 'grid' ? 'btn-primary' : 'btn-ghost'}`} style={{ border: 'none', padding: '6px 10px' }} onClick={() => setView('grid')} title="Grid view">
            <Grid3X3 size={16} />
          </button>
          <button className={`btn btn-sm ${view === 'list' ? 'btn-primary' : 'btn-ghost'}`} style={{ border: 'none', padding: '6px 10px' }} onClick={() => setView('list')} title="List view">
            <List size={16} />
          </button>
        </div>
      </div>

   
      {view === 'grid' && (
        <div className="product-grid">
          {paginated.map(p => (
            <div key={p.id} className="product-card">
             
              <div style={{ position: 'relative', overflow: 'hidden' }}>
                <img
                  src={p.image} alt={p.name}
                  className="product-card-img"
                  onClick={() => setViewProduct(p)}
                  onError={e => { e.target.src = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80' }}
                />
                <div style={{ position: 'absolute', top: 10, left: 10 }}>{stockBadge(p)}</div>
               
                <div className="product-card-actions" style={{ position: 'absolute', top: 10, right: 10, display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {[
                    { icon: Eye,    color: 'var(--text-primary)', action: () => setViewProduct(p),   title: 'View' },
                    { icon: Pencil, color: '#2d6be4',             action: () => setEditProduct(p),   title: 'Edit' },
                    // { icon: Trash2, color: '#ef4444',             action: () => setDeleteProduct(p), title: 'Delete' },
                  ].map(({ icon: Icon, color, action, title }) => (
                    <button
                      key={title} title={title}
                      onClick={e => { e.stopPropagation(); action() }}
                      style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(6px)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.18)', cursor: 'pointer' }}
                    >
                      <Icon size={14} color={color} />
                    </button>
                  ))}
                </div>
              </div>

            
              <div className="product-card-body" onClick={() => setViewProduct(p)}>
                <p className="product-card-cat">{p.category}</p>
                <p className="product-card-title">{p.name}</p>
                <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8 }}>{p.brand} · {p.sku}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 12 }}>
                  <Star size={13} fill="#f59e0b" color="#f59e0b" />
                  <span style={{ fontSize: 13, fontWeight: 600 }}>{p.rating}</span>
                  <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>({p.reviews?.toLocaleString()})</span>
                </div>
                <div className="product-card-footer">
                  <span className="product-card-price">${p.price.toFixed(2)}</span>
                  {/* <div style={{ display: 'flex', gap: 6 }}>
                    <button className="btn btn-ghost btn-sm" style={{ padding: '6px 10px' }} onClick={e => { e.stopPropagation(); setEditProduct(p) }}>
                      <Pencil size={13} />
                    </button>
                    <button className="btn btn-danger btn-sm" style={{ padding: '6px 10px', background: 'rgba(239,68,68,0.1)', color: '#ef4444', border: '1px solid rgba(239,68,68,0.2)' }} onClick={e => { e.stopPropagation(); setDeleteProduct(p) }}>
                      <Trash2 size={13} />
                    </button>
                  </div> */}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

   
      {view === 'list' && (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Rating</th>
                <th>Status</th>
                <th style={{ textAlign: 'center' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginated.map(p => (
                <tr key={p.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <img
                        src={p.image} alt={p.name}
                        style={{ width: 46, height: 46, borderRadius: 10, objectFit: 'cover', background: 'var(--bg-tertiary)', flexShrink: 0 }}
                        onError={e => { e.target.src = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80' }}
                      />
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontWeight: 600, fontSize: 14, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 220 }}>{p.name}</div>
                        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{p.brand} · {p.sku}</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="badge badge-neutral">{p.category}</span></td>
                  <td><strong style={{ fontFamily: 'var(--font-display)' }}>${p.price.toFixed(2)}</strong></td>
                  <td>
                    <span style={{ color: p.stock === 0 ? '#ef4444' : p.stock < 10 ? '#f59e0b' : 'var(--text-secondary)', fontWeight: 600 }}>
                      {p.stock} units
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <Star size={13} fill="#f59e0b" color="#f59e0b" />
                      <span style={{ fontWeight: 600 }}>{p.rating}</span>
                    </div>
                  </td>
                  <td>{stockBadge(p)}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                      <button className="btn btn-ghost btn-sm" style={{ padding: '7px 10px' }} onClick={() => setViewProduct(p)} title="View"><Eye size={15} /></button>
                      <button className="btn btn-ghost btn-sm" style={{ padding: '7px 10px', color: '#2d6be4' }} onClick={() => setEditProduct(p)} title="Edit"><Pencil size={15} /></button>
                      {/* <button className="btn btn-danger btn-sm" style={{ padding: '7px 10px', background: 'rgba(239,68,68,0.1)', color: '#ef4444', border: '1px solid rgba(239,68,68,0.2)' }} onClick={() => setDeleteProduct(p)} title="Delete"><Trash2 size={15} /></button> */}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

     
      {paginated.length === 0 && (
        <div style={{ textAlign: 'center', padding: '72px 24px' }}>
          <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'var(--bg-tertiary)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
            <Package size={32} style={{ opacity: 0.4, color: 'var(--text-muted)' }} />
          </div>
          <h3 style={{ fontSize: 20, marginBottom: 8, color: 'var(--text-primary)' }}>
            {search || category !== 'All' ? 'No products found' : 'No products yet'}
          </h3>
          <p className="page-subtitle" style={{ marginBottom: 24 }}>
            {search || category !== 'All' ? 'Try adjusting your search or filters' : 'Get started by adding your first product'}
          </p>
          {!search && category === 'All' && (
            <button className="btn btn-primary" onClick={() => setEditProduct({})}>
              <Plus size={16} /> Add First Product
            </button>
          )}
        </div>
      )}

    
      {totalPages > 1 && (
        <div style={{ marginTop: 32, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
          <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>
            Showing {(page - 1) * ITEMS_PER_PAGE + 1}–{Math.min(page * ITEMS_PER_PAGE, filtered.length)} of {filtered.length} products
          </span>
          <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
        </div>
      )}

     
      {viewProduct && (
        <ProductDetailModal
          product={viewProduct}
          onClose={() => setViewProduct(null)}
          onEdit={() => { setViewProduct(null); setEditProduct(viewProduct) }}
          onDelete={() => { setViewProduct(null); setDeleteProduct(viewProduct) }}
        />
      )}
      {editProduct !== null && (
        <ProductFormModal
          product={Object.keys(editProduct).length === 0 ? null : editProduct}
          onClose={() => setEditProduct(null)}
          onSave={handleSave}
        />
      )}
      {deleteProduct && (
        <DeleteConfirmModal
          product={deleteProduct}
          onClose={() => setDeleteProduct(null)}
          onConfirm={handleDelete}
        />
      )}
      {toast && <Toast {...toast} onClose={() => setToast(null)} />}

      <style>{`
        .product-card .product-card-actions { opacity: 0; transition: opacity 0.2s ease; }
        .product-card:hover .product-card-actions { opacity: 1; }
        @media (max-width: 480px) { .product-card .product-card-actions { opacity: 1; } }
      `}</style>
    </div>
  )
}
