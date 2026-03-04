import { useState } from 'react';
import {
  Shield,
  LayoutDashboard,
  UserCheck,
  Users,
  Package,
  AlertTriangle,
  BarChart3,
  Menu,
  X,
  Search,
  ChevronRight,
  CheckCircle2,
  XCircle,
  Eye,
  Ban,
  Trash2,
  TrendingUp,
  TrendingDown,
  Star,
  FileCheck,
  Clock,
  MapPin,
  Leaf,
  ArrowUpRight,
  Filter,
  Bell,
} from 'lucide-react';
import { farms, cropCategories } from '../data/mockData';

// ---------------------------------------------------------------------------
// Admin mock data
// ---------------------------------------------------------------------------

const pendingFarmers = [
  {
    id: 101,
    name: 'Ganesh Hegde',
    farmName: 'Malnad Organics',
    location: 'Shimoga, Karnataka',
    certification: 'NPOP',
    submittedDate: '2026-03-02',
    crops: ['Arecanut', 'Pepper', 'Cardamom'],
    farmSize: '8 acres',
    phone: '+91 87654 32109',
    certificate: '#CERT-2026-0451',
  },
  {
    id: 102,
    name: 'Padma Rao',
    farmName: 'Deccan Greens',
    location: 'Raichur, Karnataka',
    certification: 'PGS-India',
    submittedDate: '2026-03-01',
    crops: ['Jowar', 'Bajra', 'Groundnut'],
    farmSize: '22 acres',
    phone: '+91 97654 12345',
    certificate: '#CERT-2026-0449',
  },
  {
    id: 103,
    name: 'Venu Gopal',
    farmName: 'Nilgiri Naturals',
    location: 'Chamarajanagar, Karnataka',
    certification: 'NPOP',
    submittedDate: '2026-02-28',
    crops: ['Turmeric', 'Neem', 'Moringa'],
    farmSize: '12 acres',
    phone: '+91 96543 78901',
    certificate: '#CERT-2026-0443',
  },
];

const allFarmersData = [
  ...farms.map((f, i) => ({
    id: f.id,
    name: f.farmerName,
    farmName: f.name,
    location: f.location,
    status: 'approved',
    products: [24, 18, 32, 15, 27, 41][i] || 10,
    rating: f.rating,
    joined: '2025-06-15',
  })),
  { id: 101, name: 'Ganesh Hegde', farmName: 'Malnad Organics', location: 'Shimoga, Karnataka', status: 'pending', products: 0, rating: 0, joined: '2026-03-02' },
  { id: 102, name: 'Padma Rao', farmName: 'Deccan Greens', location: 'Raichur, Karnataka', status: 'pending', products: 0, rating: 0, joined: '2026-03-01' },
  { id: 200, name: 'Ramesh Shetty', farmName: 'Coast Agro', location: 'Mangalore, Karnataka', status: 'suspended', products: 5, rating: 3.2, joined: '2025-09-10' },
  { id: 201, name: 'Fatima Bee', farmName: 'Bidar Naturals', location: 'Bidar, Karnataka', status: 'rejected', products: 0, rating: 0, joined: '2026-01-12' },
];

const allProducts = [
  { id: 1, name: 'Organic Turmeric Powder', farmer: 'Ravi Kumar', category: 'Spices', price: 320, status: 'active' },
  { id: 2, name: 'Fresh Ginger', farmer: 'Ravi Kumar', category: 'Spices', price: 180, status: 'active' },
  { id: 3, name: 'Shade-grown Coffee', farmer: 'Anitha Bhat', category: 'Beverages', price: 650, status: 'active' },
  { id: 4, name: 'Black Pepper (whole)', farmer: 'Anitha Bhat', category: 'Spices', price: 890, status: 'active' },
  { id: 5, name: 'Organic Jaggery', farmer: 'Manjunath Gowda', category: 'Sweeteners', price: 120, status: 'active' },
  { id: 6, name: 'Ragi Flour', farmer: 'Suresh Patil', category: 'Grains & Millets', price: 95, status: 'flagged' },
  { id: 7, name: 'Organic Honey', farmer: 'Lakshmi Nair', category: 'Honey & Oils', price: 480, status: 'active' },
  { id: 8, name: 'Fresh Strawberries', farmer: 'Priya Shankar', category: 'Fruits', price: 250, status: 'active' },
];

const complaints = [
  { id: 1, consumer: 'Arjun Mehta', farmer: 'Ravi Kumar', subject: 'Delayed delivery by 3 days', date: '2026-03-03', status: 'open', priority: 'high' },
  { id: 2, consumer: 'Sunita Patel', farmer: 'Priya Shankar', subject: 'Product quality not as described', date: '2026-03-01', status: 'investigating', priority: 'medium' },
  { id: 3, consumer: 'Kavitha Reddy', farmer: 'Manjunath Gowda', subject: 'Incorrect quantity received', date: '2026-02-27', status: 'resolved', priority: 'low' },
  { id: 4, consumer: 'Deepak Sharma', farmer: 'Anitha Bhat', subject: 'Payment refund not processed', date: '2026-02-25', status: 'resolved', priority: 'medium' },
  { id: 5, consumer: 'Meera Krishnan', farmer: 'Suresh Patil', subject: 'Missing item in order', date: '2026-02-20', status: 'resolved', priority: 'low' },
];

const recentRegistrations = [
  { id: 1, name: 'Ganesh Hegde', location: 'Shimoga', date: '2026-03-02', status: 'pending' },
  { id: 2, name: 'Padma Rao', location: 'Raichur', date: '2026-03-01', status: 'pending' },
  { id: 3, name: 'Venu Gopal', location: 'Chamarajanagar', date: '2026-02-28', status: 'pending' },
  { id: 4, name: 'Lakshmi Nair', location: 'Wayanad', date: '2026-02-25', status: 'approved' },
  { id: 5, name: 'Priya Shankar', location: 'Ooty', date: '2026-02-20', status: 'approved' },
];

// ---------------------------------------------------------------------------
// Navigation
// ---------------------------------------------------------------------------

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'pending', label: 'Pending Farmers', icon: Clock },
  { id: 'farmers', label: 'All Farmers', icon: Users },
  { id: 'products', label: 'Products', icon: Package },
  { id: 'complaints', label: 'Complaints', icon: AlertTriangle },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
];

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function StatusBadge({ status }) {
  const colors = {
    approved: 'bg-green-100 text-green-700',
    active: 'bg-green-100 text-green-700',
    pending: 'bg-yellow-100 text-yellow-700',
    rejected: 'bg-red-100 text-red-700',
    suspended: 'bg-gray-200 text-gray-700',
    flagged: 'bg-orange-100 text-orange-700',
    open: 'bg-red-100 text-red-700',
    investigating: 'bg-yellow-100 text-yellow-700',
    resolved: 'bg-green-100 text-green-700',
  };
  return (
    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${colors[status] || 'bg-gray-100 text-gray-600'}`}>
      {status}
    </span>
  );
}

function PriorityBadge({ priority }) {
  const colors = {
    high: 'bg-red-50 text-red-700 border border-red-200',
    medium: 'bg-yellow-50 text-yellow-700 border border-yellow-200',
    low: 'bg-green-50 text-green-700 border border-green-200',
  };
  return (
    <span className={`text-xs font-medium px-2 py-0.5 rounded-md capitalize ${colors[priority] || 'bg-gray-50 text-gray-600'}`}>
      {priority}
    </span>
  );
}

// ---------------------------------------------------------------------------
// DASHBOARD TAB
// ---------------------------------------------------------------------------

function DashboardTab() {
  const stats = [
    { label: 'Total Farmers', value: '127', icon: Users, color: 'bg-primary-50 text-primary-600', trend: '+12%' },
    { label: 'Pending Approvals', value: '8', icon: Clock, color: 'bg-yellow-50 text-yellow-600', trend: null },
    { label: 'Active Consumers', value: '2,450', icon: UserCheck, color: 'bg-blue-50 text-blue-600', trend: '+18%' },
    { label: 'Total Products', value: '1,280', icon: Package, color: 'bg-earth-50 text-earth-600', trend: '+8%' },
    { label: 'Revenue', value: '\u20B963,500', icon: TrendingUp, color: 'bg-harvest-50 text-harvest-600', trend: '+22%' },
    { label: 'Complaints', value: '3', icon: AlertTriangle, color: 'bg-red-50 text-red-600', trend: '-40%' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-display font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-500 mt-1">Platform overview and quick actions.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {stats.map((s) => (
          <div key={s.label} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${s.color}`}>
                  <s.icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">{s.value}</p>
                  <p className="text-sm text-gray-500">{s.label}</p>
                </div>
              </div>
              {s.trend && (
                <span className={`text-xs font-semibold px-2 py-1 rounded-full flex items-center gap-0.5 ${
                  s.trend.startsWith('+') ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                }`}>
                  {s.trend.startsWith('+') ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  {s.trend}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Recent Registrations */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="font-semibold text-gray-900">Recent Farmer Registrations</h2>
          <button className="text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1">
            View All <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 text-left">
              <tr>
                <th className="px-6 py-3 font-medium">Farmer</th>
                <th className="px-6 py-3 font-medium">Location</th>
                <th className="px-6 py-3 font-medium">Date</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {recentRegistrations.map((r) => (
                <tr key={r.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-3.5 font-medium text-gray-900">{r.name}</td>
                  <td className="px-6 py-3.5 text-gray-600">{r.location}</td>
                  <td className="px-6 py-3.5 text-gray-500">{r.date}</td>
                  <td className="px-6 py-3.5"><StatusBadge status={r.status} /></td>
                  <td className="px-6 py-3.5">
                    <button className="text-primary-600 hover:text-primary-700 text-sm font-medium flex items-center gap-1">
                      Review <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Review Pending Farmers', icon: UserCheck, color: 'bg-primary-600 hover:bg-primary-700' },
          { label: 'Manage Complaints', icon: AlertTriangle, color: 'bg-earth-600 hover:bg-earth-700' },
          { label: 'View Analytics', icon: BarChart3, color: 'bg-harvest-600 hover:bg-harvest-700' },
        ].map((a) => (
          <button
            key={a.label}
            className={`${a.color} text-white rounded-xl px-5 py-4 flex items-center gap-3 transition-colors shadow-sm`}
          >
            <a.icon className="w-5 h-5" />
            <span className="font-semibold">{a.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// PENDING FARMERS TAB
// ---------------------------------------------------------------------------

function PendingFarmersTab() {
  const [farmers, setFarmers] = useState(pendingFarmers);

  const approveFarmer = (id) => {
    setFarmers((prev) => prev.filter((f) => f.id !== id));
  };

  const rejectFarmer = (id) => {
    setFarmers((prev) => prev.filter((f) => f.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-gray-900">Pending Farmer Applications</h1>
          <p className="text-gray-500 mt-1">{farmers.length} applications awaiting review</p>
        </div>
      </div>

      {farmers.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-12 text-center">
          <CheckCircle2 className="w-12 h-12 text-primary-400 mx-auto mb-3" />
          <p className="font-semibold text-gray-900">All caught up!</p>
          <p className="text-sm text-gray-500 mt-1">No pending applications to review.</p>
        </div>
      ) : (
        <div className="space-y-5">
          {farmers.map((f) => (
            <div key={f.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:shadow-md transition-shadow">
              <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                {/* Farmer info */}
                <div className="flex-1 space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-earth-100 flex items-center justify-center">
                      <Leaf className="w-6 h-6 text-earth-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 text-lg">{f.name}</h3>
                      <p className="text-sm text-gray-500">{f.farmName}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                    <div>
                      <p className="text-gray-400 text-xs mb-0.5">Location</p>
                      <p className="text-gray-700 flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-gray-400" />{f.location}</p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-xs mb-0.5">Certification</p>
                      <p className="text-gray-700 flex items-center gap-1"><FileCheck className="w-3.5 h-3.5 text-gray-400" />{f.certification}</p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-xs mb-0.5">Farm Size</p>
                      <p className="text-gray-700">{f.farmSize}</p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-xs mb-0.5">Submitted</p>
                      <p className="text-gray-700">{f.submittedDate}</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-gray-400 text-xs mb-1.5">Crops</p>
                    <div className="flex flex-wrap gap-2">
                      {f.crops.map((c) => (
                        <span key={c} className="text-xs bg-primary-50 text-primary-700 px-2.5 py-1 rounded-full font-medium">{c}</span>
                      ))}
                    </div>
                  </div>

                  <button className="text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1">
                    <Eye className="w-4 h-4" />
                    View Certificate ({f.certificate})
                  </button>
                </div>

                {/* Actions */}
                <div className="flex lg:flex-col gap-3 shrink-0">
                  <button
                    onClick={() => approveFarmer(f.id)}
                    className="flex-1 lg:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl font-semibold text-sm transition-colors shadow-sm"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Approve
                  </button>
                  <button
                    onClick={() => rejectFarmer(f.id)}
                    className="flex-1 lg:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl font-semibold text-sm transition-colors shadow-sm"
                  >
                    <XCircle className="w-4 h-4" />
                    Reject
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// ALL FARMERS TAB
// ---------------------------------------------------------------------------

function AllFarmersTab() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const filtered = allFarmersData.filter((f) => {
    const matchesSearch =
      f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.farmName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterStatus === 'all' || f.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-display font-bold text-gray-900">All Farmers</h1>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search farmers by name, farm, or location..."
            className="input-field pl-10"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-gray-400" />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="input-field w-auto"
          >
            <option value="all">All Status</option>
            <option value="approved">Approved</option>
            <option value="pending">Pending</option>
            <option value="rejected">Rejected</option>
            <option value="suspended">Suspended</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 text-left">
              <tr>
                <th className="px-6 py-3 font-medium">Farmer</th>
                <th className="px-6 py-3 font-medium">Farm Name</th>
                <th className="px-6 py-3 font-medium">Location</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium">Products</th>
                <th className="px-6 py-3 font-medium">Rating</th>
                <th className="px-6 py-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((f) => (
                <tr key={f.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-3.5 font-medium text-gray-900">{f.name}</td>
                  <td className="px-6 py-3.5 text-gray-600">{f.farmName}</td>
                  <td className="px-6 py-3.5 text-gray-500">{f.location}</td>
                  <td className="px-6 py-3.5"><StatusBadge status={f.status} /></td>
                  <td className="px-6 py-3.5 text-gray-700">{f.products}</td>
                  <td className="px-6 py-3.5">
                    {f.rating > 0 ? (
                      <span className="flex items-center gap-1 text-gray-700">
                        <Star className="w-3.5 h-3.5 text-harvest-500 fill-harvest-500" />
                        {f.rating}
                      </span>
                    ) : (
                      <span className="text-gray-400">-</span>
                    )}
                  </td>
                  <td className="px-6 py-3.5">
                    <div className="flex items-center gap-2">
                      {f.status === 'approved' && (
                        <button className="p-1.5 rounded-lg hover:bg-yellow-50 text-gray-400 hover:text-yellow-600 transition-colors" title="Suspend">
                          <Ban className="w-4 h-4" />
                        </button>
                      )}
                      {f.status === 'suspended' && (
                        <button className="p-1.5 rounded-lg hover:bg-green-50 text-gray-400 hover:text-green-600 transition-colors" title="Reactivate">
                          <CheckCircle2 className="w-4 h-4" />
                        </button>
                      )}
                      <button className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-600 transition-colors" title="Remove">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-10 text-gray-400">
            <Users className="w-8 h-8 mx-auto mb-2" />
            <p>No farmers match your search criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// PRODUCTS TAB
// ---------------------------------------------------------------------------

function ProductsTab() {
  const [products, setProducts] = useState(allProducts);

  const removeProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-display font-bold text-gray-900">All Products</h1>
        <p className="text-sm text-gray-500">{products.length} products listed</p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 text-left">
              <tr>
                <th className="px-6 py-3 font-medium">Product</th>
                <th className="px-6 py-3 font-medium">Farmer</th>
                <th className="px-6 py-3 font-medium">Category</th>
                <th className="px-6 py-3 font-medium">Price</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {products.map((p) => (
                <tr key={p.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-3.5 font-medium text-gray-900">{p.name}</td>
                  <td className="px-6 py-3.5 text-gray-600">{p.farmer}</td>
                  <td className="px-6 py-3.5 text-gray-500">{p.category}</td>
                  <td className="px-6 py-3.5 text-gray-900 font-medium">{'\u20B9'}{p.price}</td>
                  <td className="px-6 py-3.5"><StatusBadge status={p.status} /></td>
                  <td className="px-6 py-3.5">
                    <button
                      onClick={() => removeProduct(p.id)}
                      className="text-red-600 hover:text-red-700 text-sm font-medium flex items-center gap-1 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Remove Listing
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {products.length === 0 && (
          <div className="text-center py-10 text-gray-400">
            <Package className="w-8 h-8 mx-auto mb-2" />
            <p>No products listed.</p>
          </div>
        )}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// COMPLAINTS TAB
// ---------------------------------------------------------------------------

function ComplaintsTab() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-display font-bold text-gray-900">Complaints</h1>
        <div className="flex gap-2 text-sm">
          <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full font-medium">
            {complaints.filter((c) => c.status === 'open').length} Open
          </span>
          <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full font-medium">
            {complaints.filter((c) => c.status === 'investigating').length} Investigating
          </span>
          <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full font-medium">
            {complaints.filter((c) => c.status === 'resolved').length} Resolved
          </span>
        </div>
      </div>

      <div className="space-y-4">
        {complaints.map((c) => (
          <div key={c.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-shadow">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div className="space-y-2 flex-1">
                <div className="flex items-center gap-3 flex-wrap">
                  <h3 className="font-semibold text-gray-900">{c.subject}</h3>
                  <StatusBadge status={c.status} />
                  <PriorityBadge priority={c.priority} />
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span>Consumer: <span className="text-gray-700 font-medium">{c.consumer}</span></span>
                  <span>Farmer: <span className="text-gray-700 font-medium">{c.farmer}</span></span>
                  <span>{c.date}</span>
                </div>
              </div>
              <div className="flex gap-2 shrink-0">
                {c.status !== 'resolved' && (
                  <button className="px-4 py-2 text-sm font-medium bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors">
                    {c.status === 'open' ? 'Investigate' : 'Resolve'}
                  </button>
                )}
                <button className="px-4 py-2 text-sm font-medium bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors">
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// ANALYTICS TAB
// ---------------------------------------------------------------------------

function AnalyticsTab() {
  const monthlyRegistrations = [
    { month: 'Oct', value: 18 },
    { month: 'Nov', value: 24 },
    { month: 'Dec', value: 15 },
    { month: 'Jan', value: 30 },
    { month: 'Feb', value: 28 },
    { month: 'Mar', value: 12 },
  ];
  const maxReg = Math.max(...monthlyRegistrations.map((m) => m.value));

  const topCategories = [
    { name: 'Spices', count: 342, pct: 85 },
    { name: 'Vegetables', count: 289, pct: 72 },
    { name: 'Grains & Millets', count: 201, pct: 50 },
    { name: 'Fruits', count: 178, pct: 44 },
    { name: 'Herbs', count: 134, pct: 33 },
  ];

  const topDistricts = [
    { name: 'Mysuru', farmers: 28 },
    { name: 'Coorg', farmers: 22 },
    { name: 'Hassan', farmers: 19 },
    { name: 'Mandya', farmers: 16 },
    { name: 'Shimoga', farmers: 14 },
    { name: 'Wayanad', farmers: 12 },
  ];

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-display font-bold text-gray-900">Analytics</h1>

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {[
          { label: 'Registrations This Month', value: '12', change: '+20% vs last month', up: true },
          { label: 'Average Order Value', value: '\u20B9485', change: '+8% vs last month', up: true },
          { label: 'Platform Retention', value: '92%', change: '-2% vs last month', up: false },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <p className="text-sm text-gray-500 mb-1">{s.label}</p>
            <p className="text-3xl font-bold text-gray-900">{s.value}</p>
            <p className={`text-sm mt-2 flex items-center gap-1 ${s.up ? 'text-green-600' : 'text-red-600'}`}>
              {s.up ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
              {s.change}
            </p>
          </div>
        ))}
      </div>

      {/* Bar Chart: Monthly Registrations */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h2 className="font-semibold text-gray-900 mb-6">Farmer Registrations (Last 6 Months)</h2>
        <div className="flex items-end gap-4 h-48">
          {monthlyRegistrations.map((m) => (
            <div key={m.month} className="flex-1 flex flex-col items-center gap-2">
              <span className="text-sm font-bold text-gray-700">{m.value}</span>
              <div
                className="w-full rounded-t-lg bg-primary-500 hover:bg-primary-600 transition-colors min-h-[4px]"
                style={{ height: `${(m.value / maxReg) * 100}%` }}
              />
              <span className="text-xs text-gray-500">{m.month}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Categories */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h2 className="font-semibold text-gray-900 mb-5">Top Product Categories</h2>
          <div className="space-y-4">
            {topCategories.map((c) => (
              <div key={c.name}>
                <div className="flex items-center justify-between text-sm mb-1.5">
                  <span className="font-medium text-gray-700">{c.name}</span>
                  <span className="text-gray-500">{c.count} products</span>
                </div>
                <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary-400 to-primary-600 transition-all duration-700"
                    style={{ width: `${c.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Districts */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h2 className="font-semibold text-gray-900 mb-5">Top Districts by Farmer Count</h2>
          <div className="space-y-3">
            {topDistricts.map((d, i) => (
              <div key={d.name} className="flex items-center gap-4">
                <span className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold ${
                  i < 3 ? 'bg-harvest-100 text-harvest-700' : 'bg-gray-100 text-gray-500'
                }`}>
                  {i + 1}
                </span>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">{d.name}</span>
                    <span className="text-sm text-gray-500">{d.farmers} farmers</span>
                  </div>
                  <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden mt-1">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-earth-400 to-earth-600 transition-all"
                      style={{ width: `${(d.farmers / topDistricts[0].farmers) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// MAIN COMPONENT
// ---------------------------------------------------------------------------

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardTab />;
      case 'pending':
        return <PendingFarmersTab />;
      case 'farmers':
        return <AllFarmersTab />;
      case 'products':
        return <ProductsTab />;
      case 'complaints':
        return <ComplaintsTab />;
      case 'analytics':
        return <AnalyticsTab />;
      default:
        return <DashboardTab />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/40 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-[280px] bg-white border-r border-gray-100 flex flex-col shrink-0 transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Admin identity */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary-800 flex items-center justify-center">
                <Shield className="w-5 h-5 text-primary-200" />
              </div>
              <div>
                <h2 className="font-display font-bold text-gray-900 text-sm">Admin Panel</h2>
                <p className="text-xs text-gray-500">OrganicRoots Platform</p>
              </div>
            </div>
            <button onClick={() => setSidebarOpen(false)} className="lg:hidden p-1 rounded-lg hover:bg-gray-100">
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-primary-50 text-primary-700'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <item.icon className={`w-5 h-5 ${isActive ? 'text-primary-600' : 'text-gray-400'}`} />
                {item.label}
                {item.id === 'pending' && (
                  <span className="ml-auto bg-red-600 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                    3
                  </span>
                )}
                {item.id === 'complaints' && (
                  <span className="ml-auto bg-yellow-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                    2
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom info */}
        <div className="p-4 border-t border-gray-100">
          <div className="bg-gray-50 rounded-xl p-4">
            <p className="text-xs font-medium text-gray-500 mb-1">Logged in as</p>
            <p className="text-sm font-semibold text-gray-900">Super Admin</p>
            <p className="text-xs text-gray-400">admin@organicroots.in</p>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 min-w-0">
        {/* Top bar */}
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-gray-100 px-6 py-4 flex items-center justify-between">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-xl hover:bg-gray-100">
            <Menu className="w-5 h-5 text-gray-700" />
          </button>
          <div className="hidden lg:block" />
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search platform..."
                className="hidden sm:block pl-9 pr-4 py-2 rounded-xl border border-gray-200 bg-gray-50/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 w-60 transition-all"
              />
            </div>
            <button className="relative p-2 rounded-xl hover:bg-gray-100 transition-colors">
              <Bell className="w-5 h-5 text-gray-600" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <div className="w-9 h-9 rounded-full bg-primary-800 flex items-center justify-center text-white font-bold text-sm">
              A
            </div>
          </div>
        </header>

        {/* Page content */}
        <div className="p-6 lg:p-8">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}
