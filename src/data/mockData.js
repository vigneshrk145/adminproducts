export const products = [
  { id: 1, name: 'Wireless Noise-Cancelling Headphones', category: 'Electronics', price: 299.99, stock: 45, rating: 4.8, reviews: 1203, status: 'active', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80', description: 'Premium over-ear headphones with industry-leading noise cancellation, 30-hour battery, and crystal-clear audio for immersive listening.', brand: 'SoundCore', sku: 'SC-WH1000XM5' },
  { id: 2, name: 'Ergonomic Mesh Office Chair', category: 'Furniture', price: 459.00, stock: 12, rating: 4.6, reviews: 892, status: 'active', image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400&q=80', description: 'Full lumbar support, adjustable armrests, breathable mesh back. Designed for all-day comfort in home or office settings.', brand: 'ErgoWork', sku: 'EW-MESH-PRO' },
  { id: 3, name: 'Ultra-Wide Curved Monitor 34"', category: 'Electronics', price: 699.99, stock: 8, rating: 4.9, reviews: 541, status: 'active', image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&q=80', description: '34-inch QHD ultra-wide curved display with 165Hz refresh rate, 1ms response time, and HDR600 support.', brand: 'ViewMax', sku: 'VM-34UW165' },
  { id: 4, name: 'Mechanical Keyboard TKL', category: 'Electronics', price: 149.99, stock: 67, rating: 4.7, reviews: 2341, status: 'active', image: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400&q=80', description: 'Tenkeyless mechanical keyboard with RGB backlight, hot-swappable switches, and PBT double-shot keycaps.', brand: 'KeyForge', sku: 'KF-TKL-RGB' },
  { id: 5, name: 'Smart Standing Desk', category: 'Furniture', price: 899.00, stock: 5, rating: 4.5, reviews: 334, status: 'low_stock', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80', description: 'Electric height-adjustable standing desk with memory presets, collision detection, and cable management system.', brand: 'ErgoWork', sku: 'EW-SD-ELEC' },
  { id: 6, name: 'Webcam 4K Pro', category: 'Electronics', price: 179.99, stock: 31, rating: 4.4, reviews: 789, status: 'active', image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=400&q=80', description: '4K streaming webcam with Sony sensor, built-in ring light, dual noise-cancelling mics, and auto-framing AI.', brand: 'StreamPro', sku: 'SP-CAM4K' },
  { id: 7, name: 'USB-C Hub 12-in-1', category: 'Accessories', price: 79.99, stock: 92, rating: 4.6, reviews: 4532, status: 'active', image: 'https://images.unsplash.com/photo-1625842268584-8f3296236761?w=400&q=80', description: 'Multiport hub with dual HDMI 4K, USB-A 3.0, SD/MicroSD, Ethernet, PD 100W, and audio jack.', brand: 'NexHub', sku: 'NH-12IN1' },
  { id: 8, name: 'Portable SSD 2TB', category: 'Storage', price: 189.99, stock: 0, rating: 4.8, reviews: 1876, status: 'out_of_stock', image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400&q=80', description: 'Ultra-fast 2TB portable SSD with 2000MB/s read speed, military-grade shock resistance, and compact design.', brand: 'FastDrive', sku: 'FD-SSD2TB' },
  { id: 9, name: 'Wireless Charging Pad', category: 'Accessories', price: 39.99, stock: 120, rating: 4.3, reviews: 3210, status: 'active', image: 'https://images.unsplash.com/photo-1609592806596-b41302c8b8e8?w=400&q=80', description: '15W Qi2 wireless charging pad compatible with all Qi devices. LED indicator, non-slip base, and braided cable.', brand: 'ChargeFast', sku: 'CF-QI2-15W' },
  { id: 10, name: 'Smart LED Desk Lamp', category: 'Accessories', price: 89.99, stock: 55, rating: 4.5, reviews: 678, status: 'active', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80', description: 'Architect-style LED lamp with app control, circadian rhythm modes, USB-A & USB-C charging ports.', brand: 'LumiWork', sku: 'LW-DESK-PRO' },
  { id: 11, name: 'Premium Mouse Pad XXL', category: 'Accessories', price: 34.99, stock: 200, rating: 4.7, reviews: 5431, status: 'active', image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80', description: 'Extra-large 900x400mm desk pad with stitched edges, non-slip rubber base, and smooth micro-weave surface.', brand: 'DeskMate', sku: 'DM-XXL-PAD' },
  { id: 12, name: 'Laptop Stand Aluminum', category: 'Accessories', price: 59.99, stock: 74, rating: 4.6, reviews: 2198, status: 'active', image: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&q=80', description: 'Foldable aluminum laptop stand with 6 adjustable heights, anti-slip pads, and ventilation cutouts.', brand: 'RiseDesk', sku: 'RD-STAND-AL' },
]

export const users = [
  { id: 1, name: 'Arjun Sharma', email: 'arjun@company.com', role: 'Admin', status: 'active', joined: '2024-01-15', avatar: 'AS' },
  { id: 2, name: 'Priya Mehta', email: 'priya@company.com', role: 'Manager', status: 'active', joined: '2024-02-20', avatar: 'PM' },
  { id: 3, name: 'Vikram Nair', email: 'vikram@company.com', role: 'Developer', status: 'active', joined: '2024-03-08', avatar: 'VN' },
  { id: 4, name: 'Sneha Patel', email: 'sneha@company.com', role: 'Designer', status: 'inactive', joined: '2024-03-22', avatar: 'SP' },
  { id: 5, name: 'Rahul Gupta', email: 'rahul@company.com', role: 'Developer', status: 'active', joined: '2024-04-05', avatar: 'RG' },
  { id: 6, name: 'Kavya Reddy', email: 'kavya@company.com', role: 'Analyst', status: 'active', joined: '2024-04-18', avatar: 'KR' },
  { id: 7, name: 'Aditya Kumar', email: 'aditya@company.com', role: 'Manager', status: 'active', joined: '2024-05-02', avatar: 'AK' },
  { id: 8, name: 'Deepika Singh', email: 'deepika@company.com', role: 'Developer', status: 'pending', joined: '2024-05-15', avatar: 'DS' },
  { id: 9, name: 'Rohan Joshi', email: 'rohan@company.com', role: 'Designer', status: 'active', joined: '2024-06-01', avatar: 'RJ' },
  { id: 10, name: 'Nisha Verma', email: 'nisha@company.com', role: 'Analyst', status: 'inactive', joined: '2024-06-14', avatar: 'NV' },
  { id: 11, name: 'Manish Tiwari', email: 'manish@company.com', role: 'Developer', status: 'active', joined: '2024-07-01', avatar: 'MT' },
  { id: 12, name: 'Anjali Desai', email: 'anjali@company.com', role: 'Manager', status: 'active', joined: '2024-07-18', avatar: 'AD' },
]

export const revenueData = [
  { month: 'Jan', revenue: 42000, orders: 320, profit: 18000 },
  { month: 'Feb', revenue: 38000, orders: 290, profit: 15500 },
  { month: 'Mar', revenue: 55000, orders: 410, profit: 23000 },
  { month: 'Apr', revenue: 61000, orders: 460, profit: 27000 },
  { month: 'May', revenue: 49000, orders: 380, profit: 20000 },
  { month: 'Jun', revenue: 72000, orders: 540, profit: 32000 },
  { month: 'Jul', revenue: 68000, orders: 510, profit: 29500 },
  { month: 'Aug', revenue: 84000, orders: 630, profit: 38000 },
  { month: 'Sep', revenue: 76000, orders: 570, profit: 33000 },
  { month: 'Oct', revenue: 92000, orders: 690, profit: 43000 },
  { month: 'Nov', revenue: 103000, orders: 780, profit: 49000 },
  { month: 'Dec', revenue: 118000, orders: 890, profit: 57000 },
]

export const categoryData = [
  { name: 'Electronics', value: 45, color: '#e8531a' },
  { name: 'Furniture', value: 20, color: '#2d6be4' },
  { name: 'Accessories', value: 28, color: '#22c55e' },
  { name: 'Storage', value: 7, color: '#8b5cf6' },
]

export const recentOrders = [
  { id: '#ORD-001', customer: 'Arjun Sharma', product: 'Wireless Headphones', amount: 299.99, status: 'delivered', date: '2025-03-14' },
  { id: '#ORD-002', customer: 'Priya Mehta', product: 'Ergonomic Chair', amount: 459.00, status: 'processing', date: '2025-03-14' },
  { id: '#ORD-003', customer: 'Vikram Nair', product: 'Ultra-Wide Monitor', amount: 699.99, status: 'shipped', date: '2025-03-13' },
  { id: '#ORD-004', customer: 'Sneha Patel', product: 'Mechanical Keyboard', amount: 149.99, status: 'delivered', date: '2025-03-13' },
  { id: '#ORD-005', customer: 'Rahul Gupta', product: 'Smart Desk', amount: 899.00, status: 'cancelled', date: '2025-03-12' },
]
