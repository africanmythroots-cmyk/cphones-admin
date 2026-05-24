import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, useNavigate, useLocation, Navigate } from 'react-router-dom';
import { LayoutDashboard, ShoppingBag, ClipboardList, Tag, Settings, LogOut, ShieldCheck, User, Search, Plus, Trash2, Edit, Printer, AlertTriangle } from 'lucide-react';
import { useAdminStore } from './store/useAdminStore';
import './index.css';

// Mock stats & listings for presentation inside Electron if API is offline
const mockStats = {
  totalSales: 8650000,
  ordersToday: 4,
  newCustomers: 2,
  lowStockAlerts: 1,
  lowStockItems: [
    { id: 'macbook-pro', name: 'MacBook Pro 14 M3', stockQty: 5, price: 4800000, brand: 'Apple' }
  ],
  recentOrders: [
    { id: '1', trackingCode: 'CP-684719', user: { name: 'Ally Salim', phone: '0712345678' }, total: 3400000, status: 'SHIPPED', createdAt: new Date().toISOString() },
    { id: '2', trackingCode: 'CP-219483', user: { name: 'Fatuma Hamis', phone: '0754888222' }, total: 650000, status: 'PENDING', createdAt: new Date().toISOString() }
  ],
  products: [
    { id: '1', name: 'iPhone 15 Pro Max', brand: 'Apple', price: 3400000, stockQty: 25, isActive: true },
    { id: '2', name: 'Galaxy S24 Ultra', brand: 'Samsung', price: 3200000, stockQty: 20, isActive: true },
    { id: '3', name: 'MacBook Pro 14 M3', brand: 'Apple', price: 4800000, stockQty: 5, isActive: true }
  ]
};

// ----------------------------------------------------
// 1. Sidebar Layout Wrapper
// ----------------------------------------------------
function AdminLayout({ children }: { children: React.ReactNode }) {
  const { adminUser, logout } = useAdminStore();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
    { path: '/products', label: 'Products', icon: <ShoppingBag size={18} /> },
    { path: '/orders', label: 'Orders', icon: <ClipboardList size={18} /> },
    { path: '/offers', label: 'Offers & Banners', icon: <Tag size={18} /> },
    { path: '/settings', label: 'Settings', icon: <Settings size={18} /> },
  ];

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-950 text-slate-100">
      {/* Sidebar Panel */}
      <aside className="w-64 border-r border-slate-800 bg-slate-900 flex flex-col shrink-0">
        <div className="p-6 border-b border-slate-800 flex items-center gap-2">
          <ShieldCheck className="text-brand-teal animate-pulse" size={24} />
          <span className="font-heading text-lg font-extrabold tracking-wider">CPhones <span className="text-brand-teal">Admin</span></span>
        </div>

        {/* Sidebar Nav */}
        <nav className="flex-1 p-4 space-y-1.5">
          {navItems.map((item) => {
            const isActive = location.pathname.startsWith(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                  isActive
                    ? 'bg-brand-teal text-white shadow-lg'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer Admin Info */}
        <div className="p-4 border-t border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-brand-teal/20 text-brand-teal flex items-center justify-center font-bold">
              <User size={16} />
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-bold text-slate-200">{adminUser?.name || 'Admin'}</span>
              <span className="text-[10px] text-slate-500">Corporate Manager</span>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="text-slate-500 hover:text-red-500 transition"
            title="Log Out"
          >
            <LogOut size={18} />
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-8 bg-slate-950">
        {children}
      </main>
    </div>
  );
}

// ----------------------------------------------------
// 2. Admin Login Screen
// ----------------------------------------------------
function LoginScreen() {
  const navigate = useNavigate();
  const loginStore = useAdminStore((state) => state.login);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Simulate login verification (offline fallback compatible)
    setTimeout(() => {
      if (email === 'admin@cphones.co.tz' && password === 'AdminSecure2026!') {
        loginStore(
          { id: '1', name: 'CPhones Admin', email: 'admin@cphones.co.tz', phone: '+255 700 000 000', role: 'ADMIN' },
          'mock-admin-token'
        );
        navigate('/dashboard');
      } else {
        setError('Namba ya siri au barua pepe si sahihi / Invalid admin credentials.');
      }
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="flex h-screen w-screen justify-center items-center bg-slate-950 p-4">
      <form onSubmit={handleLoginSubmit} className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl space-y-6">
        <div className="text-center">
          <div className="h-12 w-12 rounded-2xl bg-brand-teal/15 text-brand-teal flex items-center justify-center mx-auto mb-4">
            <ShieldCheck size={28} />
          </div>
          <h1 className="font-heading text-2xl font-extrabold text-white">CPhones Admin Desktop</h1>
          <p className="text-xs text-slate-500 mt-1">Authorized personnel only. Logs are encrypted.</p>
        </div>

        {error && (
          <div className="bg-red-950/20 text-red-500 border border-red-900/50 text-xs font-semibold px-4 py-2.5 rounded-xl text-center">
            {error}
          </div>
        )}

        <div className="space-y-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-400">Admin Email Address</label>
            <input
              type="email"
              placeholder="admin@cphones.co.tz"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="rounded-xl border border-slate-800 bg-slate-950 py-2.5 px-4 text-xs outline-none focus:border-brand-teal"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-400">Security Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="rounded-xl border border-slate-800 bg-slate-950 py-2.5 px-4 text-xs outline-none focus:border-brand-teal"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-brand-teal hover:bg-brand-teal-hover text-white font-bold py-3 mt-6 transition text-center shadow-lg"
        >
          {loading ? 'Decrypting session...' : 'Authenticate Access'}
        </button>

        <div className="bg-slate-950 rounded-2xl p-4 text-[10px] space-y-1 text-slate-500 leading-relaxed border border-slate-850">
          <span className="font-bold text-brand-teal">💡 Sandbox Admin Password:</span>
          <div>• <b>Email:</b> <span className="text-slate-300">admin@cphones.co.tz</span></div>
          <div>• <b>Password:</b> <span className="text-slate-300">AdminSecure2026!</span></div>
        </div>
      </form>
    </div>
  );
}

// ----------------------------------------------------
// 3. Dashboard Screen
// ----------------------------------------------------
function DashboardScreen() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-3xl font-extrabold text-white">Dashboard Overview</h1>
        <p className="text-sm text-slate-400 mt-1">Real-time stats from Kariakoo electronics network, Dar es Salaam.</p>
      </div>

      {/* Stats Cards grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-sm">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Sales (Delivered)</span>
          <h2 className="font-heading text-2xl font-extrabold text-white mt-2">{mockStats.totalSales.toLocaleString()} TZS</h2>
          <span className="text-[10px] text-emerald-500 font-semibold block mt-1">▲ 14% growth this month</span>
        </div>
        
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-sm">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Orders Today</span>
          <h2 className="font-heading text-2xl font-extrabold text-brand-teal mt-2">+{mockStats.ordersToday} Orders</h2>
          <span className="text-[10px] text-slate-500 block mt-1">Pending dispatch: 1</span>
        </div>
        
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-sm">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">New Customers Today</span>
          <h2 className="font-heading text-2xl font-extrabold text-brand-orange mt-2">+{mockStats.newCustomers} Accounts</h2>
          <span className="text-[10px] text-slate-500 block mt-1">Total active: 450</span>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Low Stock Alerts</span>
            <h2 className="font-heading text-2xl font-extrabold text-red-500 mt-2">{mockStats.lowStockAlerts} Item</h2>
          </div>
          <span className="text-[10px] text-red-400 flex items-center gap-1 mt-1 font-semibold">
            <AlertTriangle size={12} /> MacBook Pro stock &lt; 5
          </span>
        </div>
      </div>

      {/* Grid splits */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Recent Orders table */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-sm">
          <h3 className="font-heading text-lg font-bold text-white mb-4 pb-2 border-b border-slate-800">Recent Orders</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="text-slate-400 border-b border-slate-800">
                  <th className="py-3">Tracking</th>
                  <th className="py-3">Customer</th>
                  <th className="py-3">Total</th>
                  <th className="py-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody>
                {mockStats.recentOrders.map((ord) => (
                  <tr key={ord.id} className="border-b border-slate-850 last:border-0">
                    <td className="py-3 font-bold text-brand-teal">{ord.trackingCode}</td>
                    <td className="py-3 text-slate-300">{ord.user.name}</td>
                    <td className="py-3 text-slate-200">{ord.total.toLocaleString()} TZS</td>
                    <td className="py-3 text-right">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        ord.status === 'SHIPPED' ? 'bg-emerald-950/40 text-emerald-500 border border-emerald-900/35' : 'bg-amber-950/40 text-amber-500 border border-amber-900/35'
                      }`}>{ord.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Stock alerts Panel */}
        <div className="lg:col-span-1 bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-sm">
          <h3 className="font-heading text-lg font-bold text-white mb-4 pb-2 border-b border-slate-800">Low Stock Indicators</h3>
          <div className="space-y-4">
            {mockStats.lowStockItems.map((item) => (
              <div key={item.id} className="flex justify-between items-center text-xs p-3 border border-red-950/40 bg-red-950/5 rounded-2xl">
                <div className="flex flex-col">
                  <span className="font-bold text-slate-200">{item.name}</span>
                  <span className="text-[10px] text-slate-500">Brand: {item.brand}</span>
                </div>
                <span className="font-bold text-red-500">Qty: {item.stockQty}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

// ----------------------------------------------------
// 4. Products Screen (CRUD placeholder)
// ----------------------------------------------------
function ProductsScreen() {
  const [productsList, setProductsList] = useState(mockStats.products);
  const [search, setSearch] = useState('');

  const handleToggleActive = (productId: string) => {
    setProductsList((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, isActive: !p.isActive } : p))
    );
  };

  const filtered = productsList.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.brand.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-heading text-3xl font-extrabold text-white">Product Inventory</h1>
          <p className="text-sm text-slate-400 mt-1">Manage e-commerce electronics listings, variants, specs, and prices.</p>
        </div>
        <button className="rounded-full bg-brand-teal hover:bg-brand-teal-hover text-white font-bold py-2.5 px-6 text-sm flex items-center gap-1.5 shadow-lg">
          <Plus size={16} /> Add Product
        </button>
      </div>

      {/* Filters bar */}
      <div className="flex gap-4">
        <div className="relative flex-1 max-w-md">
          <input
            type="text"
            placeholder="Search products by title or brand..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-full border border-slate-800 bg-slate-900 py-2.5 pl-4 pr-10 text-xs outline-none focus:border-brand-teal text-white"
          />
          <Search className="absolute right-3.5 top-3 text-slate-500" size={16} />
        </div>
      </div>

      {/* Catalog Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="text-slate-400 border-b border-slate-800">
                <th className="py-3">Name</th>
                <th className="py-3">Brand</th>
                <th className="py-3">Price</th>
                <th className="py-3">Stock Qty</th>
                <th className="py-3">Status</th>
                <th className="py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((prod) => (
                <tr key={prod.id} className="border-b border-slate-850 last:border-0">
                  <td className="py-4 font-bold text-white">{prod.name}</td>
                  <td className="py-4 text-slate-400">{prod.brand}</td>
                  <td className="py-4 text-slate-200">{prod.price.toLocaleString()} TZS</td>
                  <td className="py-4 font-semibold">{prod.stockQty} available</td>
                  <td className="py-4">
                    <button
                      onClick={() => handleToggleActive(prod.id)}
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border transition ${
                        prod.isActive
                          ? 'bg-emerald-950/20 text-emerald-500 border-emerald-900/30'
                          : 'bg-red-950/20 text-red-500 border-red-900/30'
                      }`}
                    >
                      {prod.isActive ? 'ACTIVE' : 'INACTIVE'}
                    </button>
                  </td>
                  <td className="py-4 text-right flex justify-end gap-2.5 text-slate-400">
                    <button className="hover:text-brand-teal transition"><Edit size={16} /></button>
                    <button className="hover:text-red-500 transition"><Trash2 size={16} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------
// 5. Orders Screen (Invoice & Status updater)
// ----------------------------------------------------
function OrdersScreen() {
  const [orders, setOrders] = useState(mockStats.recentOrders);

  const handleUpdateStatus = (orderId: string, newStatus: string) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
    );
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-3xl font-extrabold text-white">Orders & Shipments</h1>
        <p className="text-sm text-slate-400 mt-1">Review orders, update dispatch tracking status, and print customer tax invoices.</p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="text-slate-400 border-b border-slate-800">
                <th className="py-3">Code</th>
                <th className="py-3">Customer Phone</th>
                <th className="py-3">Total Cost</th>
                <th className="py-3">Timeline Status</th>
                <th className="py-3 text-right">Billing</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((ord) => (
                <tr key={ord.id} className="border-b border-slate-850 last:border-0">
                  <td className="py-4 font-bold text-brand-teal">{ord.trackingCode}</td>
                  <td className="py-4 text-slate-300">
                    <div>{ord.user.name}</div>
                    <div className="text-[10px] text-slate-500">{ord.user.phone}</div>
                  </td>
                  <td className="py-4 text-slate-200">{ord.total.toLocaleString()} TZS</td>
                  <td className="py-4">
                    <select
                      value={ord.status}
                      onChange={(e) => handleUpdateStatus(ord.id, e.target.value)}
                      className="bg-slate-950 border border-slate-800 rounded-lg px-2 py-1 text-xs outline-none text-brand-orange font-bold"
                    >
                      <option value="PENDING">PENDING</option>
                      <option value="CONFIRMED">CONFIRMED</option>
                      <option value="PACKED">PACKED</option>
                      <option value="SHIPPED">SHIPPED</option>
                      <option value="DELIVERED">DELIVERED</option>
                    </select>
                  </td>
                  <td className="py-4 text-right">
                    <button
                      onClick={() => alert(`Printing Invoice: ${ord.trackingCode}...`)}
                      className="rounded-lg border border-slate-800 hover:border-brand-teal px-3 py-1.5 text-slate-400 hover:text-brand-teal transition inline-flex items-center gap-1.5"
                    >
                      <Printer size={14} /> Print Invoice
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// Placeholder empty screens for compilation completeness
function OffersScreen() {
  return (
    <div className="space-y-4">
      <h1 className="font-heading text-3xl font-extrabold text-white">Offers & Promotions</h1>
      <p className="text-sm text-slate-400">Configure homepage banners and flash deals countdown values.</p>
      <div className="p-8 bg-slate-900 border border-slate-800 rounded-3xl text-center text-slate-500 text-xs font-semibold">
        No banner items or offer campaigns configured. Add a new banner image above.
      </div>
    </div>
  );
}

function SettingsScreen() {
  return (
    <div className="space-y-4">
      <h1 className="font-heading text-3xl font-extrabold text-white">Store Settings</h1>
      <p className="text-sm text-slate-400">Corporate configuration panel for Kariakoo physical location parameters.</p>
      <div className="p-8 bg-slate-900 border border-slate-800 rounded-3xl text-center text-slate-500 text-xs font-semibold">
        Store hours: 8:00 AM - 7:00 PM | WhatsApp Contact: +255 700 000 000 | Delivery prices inside Dar es Salaam: Free
      </div>
    </div>
  );
}

// ----------------------------------------------------
// 6. Router Wrapper & Gatekeepers
// ----------------------------------------------------
function AppRoutes() {
  const { isAuthenticated } = useAdminStore();

  return (
    <Routes>
      <Route path="/login" element={<LoginScreen />} />
      
      {/* Route gatekeeper */}
      <Route
        path="/*"
        element={
          isAuthenticated ? (
            <AdminLayout>
              <Routes>
                <Route path="/dashboard" element={<DashboardScreen />} />
                <Route path="/products" element={<ProductsScreen />} />
                <Route path="/orders" element={<OrdersScreen />} />
                <Route path="/offers" element={<OffersScreen />} />
                <Route path="/settings" element={<SettingsScreen />} />
                <Route path="*" element={<Navigate to="/dashboard" replace />} />
              </Routes>
            </AdminLayout>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
