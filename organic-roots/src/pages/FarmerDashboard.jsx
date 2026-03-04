import { useState } from 'react';
import {
  LayoutDashboard,
  Package,
  PlusCircle,
  CalendarDays,
  User,
  MessageSquare,
  Settings,
  Menu,
  X,
  BadgeCheck,
  TrendingUp,
  Eye,
  HelpCircle,
  Edit3,
  Trash2,
  Upload,
  Send,
  ChevronRight,
  Search,
  ToggleLeft,
  ToggleRight,
  Leaf,
  Clock,
  MapPin,
  Phone,
  Mail,
  Globe,
  Camera,
  CheckCircle2,
  AlertCircle,
  Star,
} from 'lucide-react';
import { farms, cropCategories } from '../data/mockData';

// ---------------------------------------------------------------------------
// Mock data local to the farmer dashboard
// ---------------------------------------------------------------------------

const currentFarm = farms[0]; // Sahaja Organics

const farmerProducts = [
  {
    id: 1,
    name: 'Organic Turmeric Powder',
    category: 'Spices',
    price: 320,
    unit: 'kg',
    image: 'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=400&h=300&fit=crop',
    available: true,
    harvestDate: '2026-03-04',
    method: 'Traditional organic',
  },
  {
    id: 2,
    name: 'Fresh Ginger',
    category: 'Spices',
    price: 180,
    unit: 'kg',
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=400&h=300&fit=crop',
    available: true,
    harvestDate: '2026-03-05',
    method: 'Natural farming',
  },
  {
    id: 3,
    name: 'Organic Basmati Rice',
    category: 'Grains & Millets',
    price: 150,
    unit: 'kg',
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=300&fit=crop',
    available: true,
    harvestDate: '2026-03-03',
    method: 'SRI method',
  },
  {
    id: 4,
    name: 'Farm Fresh Eggs',
    category: 'Dairy',
    price: 90,
    unit: 'dozen',
    image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400&h=300&fit=crop',
    available: false,
    harvestDate: '2026-03-04',
    method: 'Free-range',
  },
  {
    id: 5,
    name: 'Organic Jaggery',
    category: 'Honey & Oils',
    price: 120,
    unit: 'kg',
    image: 'https://images.unsplash.com/photo-1604431696980-07e518647610?w=400&h=300&fit=crop',
    available: true,
    harvestDate: '2026-03-06',
    method: 'Traditional processing',
  },
  {
    id: 6,
    name: 'Curry Leaves Bundle',
    category: 'Herbs',
    price: 30,
    unit: 'bunch',
    image: 'https://images.unsplash.com/photo-1628557044297-1bb555068612?w=400&h=300&fit=crop',
    available: true,
    harvestDate: '2026-03-04',
    method: 'Zero-chemical',
  },
];

const recentOrders = [
  { id: 1, consumer: 'Meera Krishnan', product: 'Organic Turmeric Powder', date: '2026-03-03', status: 'Confirmed', amount: 640 },
  { id: 2, consumer: 'Arjun Mehta', product: 'Fresh Ginger', date: '2026-03-02', status: 'Pending', amount: 360 },
  { id: 3, consumer: 'Kavitha Reddy', product: 'Organic Basmati Rice', date: '2026-03-02', status: 'Delivered', amount: 750 },
  { id: 4, consumer: 'Deepak Sharma', product: 'Curry Leaves Bundle', date: '2026-03-01', status: 'Confirmed', amount: 90 },
  { id: 5, consumer: 'Sunita Patel', product: 'Organic Jaggery', date: '2026-02-28', status: 'Delivered', amount: 240 },
];

const harvestSchedule = [
  { day: 'Tue 4 Mar', items: ['Turmeric Powder', 'Curry Leaves', 'Eggs'] },
  { day: 'Wed 5 Mar', items: ['Fresh Ginger'] },
  { day: 'Thu 6 Mar', items: ['Organic Jaggery'] },
  { day: 'Fri 7 Mar', items: ['Turmeric Powder', 'Curry Leaves'] },
  { day: 'Sat 8 Mar', items: ['Basmati Rice', 'Fresh Ginger'] },
  { day: 'Sun 9 Mar', items: [] },
  { day: 'Mon 10 Mar', items: ['Turmeric Powder', 'Eggs', 'Jaggery'] },
];

const conversations = [
  {
    id: 1,
    name: 'Meera Krishnan',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
    lastMessage: 'Is the turmeric available for pickup?',
    time: '10 min ago',
    unread: 2,
    messages: [
      { id: 1, from: 'consumer', text: 'Hi! I placed an order for turmeric powder yesterday.', time: '9:30 AM' },
      { id: 2, from: 'farmer', text: 'Hello Meera! Yes, your order is being packed. Fresh batch from today\'s harvest.', time: '9:45 AM' },
      { id: 3, from: 'consumer', text: 'That\'s wonderful! Can I pick it up from the farm directly?', time: '10:00 AM' },
      { id: 4, from: 'consumer', text: 'Is the turmeric available for pickup?', time: '10:05 AM' },
    ],
  },
  {
    id: 2,
    name: 'Deepak Sharma',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    lastMessage: 'We need 5kg of ginger weekly',
    time: '2 hrs ago',
    unread: 0,
    messages: [
      { id: 1, from: 'consumer', text: 'Hello, I run a restaurant in Chennai. Can you supply ginger in bulk?', time: 'Yesterday' },
      { id: 2, from: 'farmer', text: 'Of course! We can do weekly deliveries. What quantity do you need?', time: 'Yesterday' },
      { id: 3, from: 'consumer', text: 'We need 5kg of ginger weekly', time: '2 hrs ago' },
    ],
  },
  {
    id: 3,
    name: 'Sunita Patel',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop&crop=face',
    lastMessage: 'Thank you for the fresh jaggery!',
    time: '1 day ago',
    unread: 0,
    messages: [
      { id: 1, from: 'consumer', text: 'I received the jaggery order. It looks amazing!', time: '1 day ago' },
      { id: 2, from: 'farmer', text: 'Glad you liked it! It\'s from our latest batch.', time: '1 day ago' },
      { id: 3, from: 'consumer', text: 'Thank you for the fresh jaggery!', time: '1 day ago' },
    ],
  },
];

// ---------------------------------------------------------------------------
// Navigation items
// ---------------------------------------------------------------------------

const navItems = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'products', label: 'My Products', icon: Package },
  { id: 'add-product', label: 'Add Product', icon: PlusCircle },
  { id: 'harvest', label: 'Harvest Schedule', icon: CalendarDays },
  { id: 'profile', label: 'Farm Profile', icon: User },
  { id: 'messages', label: 'Messages', icon: MessageSquare },
  { id: 'settings', label: 'Settings', icon: Settings },
];

// ---------------------------------------------------------------------------
// Helper: status badge
// ---------------------------------------------------------------------------

function StatusBadge({ status }) {
  const colors = {
    Confirmed: 'bg-primary-100 text-primary-700',
    Pending: 'bg-harvest-100 text-harvest-700',
    Delivered: 'bg-blue-100 text-blue-700',
    Cancelled: 'bg-red-100 text-red-700',
  };
  return (
    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${colors[status] || 'bg-gray-100 text-gray-700'}`}>
      {status}
    </span>
  );
}

// ---------------------------------------------------------------------------
// OVERVIEW TAB
// ---------------------------------------------------------------------------

function OverviewTab() {
  const stats = [
    { label: 'Total Products', value: '24', icon: Package, color: 'bg-primary-50 text-primary-600' },
    { label: 'Active Listings', value: '18', icon: CheckCircle2, color: 'bg-blue-50 text-blue-600' },
    { label: 'Farm Visits This Month', value: '12', icon: Eye, color: 'bg-harvest-50 text-harvest-600' },
    { label: 'Enquiries', value: '47', icon: HelpCircle, color: 'bg-earth-50 text-earth-600' },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div>
        <h1 className="text-2xl font-display font-bold text-gray-900">
          Welcome back, {currentFarm.farmerName}!
        </h1>
        <p className="text-gray-500 mt-1">Here is what is happening at {currentFarm.name} today.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((s) => (
          <div key={s.label} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${s.color}`}>
                <s.icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{s.value}</p>
                <p className="text-sm text-gray-500">{s.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="font-semibold text-gray-900">Recent Orders / Enquiries</h2>
          <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 text-left">
              <tr>
                <th className="px-6 py-3 font-medium">Consumer</th>
                <th className="px-6 py-3 font-medium">Product</th>
                <th className="px-6 py-3 font-medium">Date</th>
                <th className="px-6 py-3 font-medium">Amount</th>
                <th className="px-6 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {recentOrders.map((o) => (
                <tr key={o.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-3.5 font-medium text-gray-900">{o.consumer}</td>
                  <td className="px-6 py-3.5 text-gray-600">{o.product}</td>
                  <td className="px-6 py-3.5 text-gray-500">{o.date}</td>
                  <td className="px-6 py-3.5 text-gray-900 font-medium">{'\u20B9'}{o.amount}</td>
                  <td className="px-6 py-3.5"><StatusBadge status={o.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Add New Product', icon: PlusCircle, color: 'bg-primary-600 hover:bg-primary-700' },
          { label: 'Update Availability', icon: ToggleRight, color: 'bg-earth-600 hover:bg-earth-700' },
          { label: 'View Messages', icon: MessageSquare, color: 'bg-harvest-600 hover:bg-harvest-700' },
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
// MY PRODUCTS TAB
// ---------------------------------------------------------------------------

function MyProductsTab() {
  const [products, setProducts] = useState(farmerProducts);

  const toggleAvailability = (id) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, available: !p.available } : p))
    );
  };

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-display font-bold text-gray-900">My Products</h1>
        <button className="btn-primary text-sm gap-2">
          <PlusCircle className="w-4 h-4" />
          Add New Product
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {products.map((p) => (
          <div key={p.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
            <div className="relative h-44">
              <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
              <span
                className={`absolute top-3 right-3 text-xs font-semibold px-2.5 py-1 rounded-full ${
                  p.available ? 'bg-primary-100 text-primary-700' : 'bg-red-100 text-red-700'
                }`}
              >
                {p.available ? 'Available' : 'Unavailable'}
              </span>
            </div>
            <div className="p-4 space-y-3">
              <div>
                <h3 className="font-semibold text-gray-900">{p.name}</h3>
                <p className="text-sm text-gray-500">{p.category}</p>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-primary-700">{'\u20B9'}{p.price}<span className="text-sm font-normal text-gray-400">/{p.unit}</span></span>
                <span className="text-xs text-gray-400 flex items-center gap-1"><Clock className="w-3 h-3" />{p.harvestDate}</span>
              </div>
              <div className="flex items-center gap-2 pt-2 border-t border-gray-100">
                <button
                  onClick={() => toggleAvailability(p.id)}
                  className="flex-1 flex items-center justify-center gap-1.5 text-sm py-2 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors text-gray-700"
                >
                  {p.available ? <ToggleRight className="w-4 h-4 text-primary-600" /> : <ToggleLeft className="w-4 h-4 text-gray-400" />}
                  {p.available ? 'Available' : 'Unavailable'}
                </button>
                <button className="p-2 rounded-lg bg-gray-50 hover:bg-blue-50 text-gray-500 hover:text-blue-600 transition-colors">
                  <Edit3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => deleteProduct(p.id)}
                  className="p-2 rounded-lg bg-gray-50 hover:bg-red-50 text-gray-500 hover:text-red-600 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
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
// ADD PRODUCT TAB
// ---------------------------------------------------------------------------

function AddProductTab() {
  const [form, setForm] = useState({
    name: '',
    category: '',
    price: '',
    unit: 'kg',
    harvestDate: 'today',
    description: '',
    method: '',
    available: true,
  });
  const [toast, setToast] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setToast(true);
    setTimeout(() => setToast(false), 3000);
    setForm({ name: '', category: '', price: '', unit: 'kg', harvestDate: 'today', description: '', method: '', available: true });
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <h1 className="text-2xl font-display font-bold text-gray-900">Add New Product</h1>

      {toast && (
        <div className="flex items-center gap-3 bg-primary-50 border border-primary-200 text-primary-800 rounded-xl px-5 py-3 animate-fade-in-up">
          <CheckCircle2 className="w-5 h-5 text-primary-600" />
          <span className="font-medium">Product added successfully!</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-5">
        {/* Product Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Product Name</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            placeholder="e.g. Organic Turmeric Powder"
            className="input-field"
          />
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Category</label>
          <select name="category" value={form.category} onChange={handleChange} required className="input-field">
            <option value="">Select category</option>
            {cropCategories.map((c) => (
              <option key={c.name} value={c.name}>{c.name}</option>
            ))}
          </select>
        </div>

        {/* Price & Unit */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Price ({'\u20B9'})</label>
            <input
              type="number"
              name="price"
              value={form.price}
              onChange={handleChange}
              required
              min="1"
              placeholder="e.g. 320"
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Unit</label>
            <select name="unit" value={form.unit} onChange={handleChange} className="input-field">
              <option value="kg">kg</option>
              <option value="bunch">bunch</option>
              <option value="litre">litre</option>
              <option value="dozen">dozen</option>
            </select>
          </div>
        </div>

        {/* Harvest Date */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Harvest Date</label>
          <div className="flex gap-3">
            {['today', 'tomorrow'].map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setForm((prev) => ({ ...prev, harvestDate: opt }))}
                className={`flex-1 py-2.5 rounded-xl border text-sm font-medium transition-colors ${
                  form.harvestDate === opt
                    ? 'bg-primary-600 text-white border-primary-600'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-primary-300'
                }`}
              >
                {opt.charAt(0).toUpperCase() + opt.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows={3}
            placeholder="Describe your product, its quality, organic methods used..."
            className="input-field resize-none"
          />
        </div>

        {/* Photo Upload */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Product Photo</label>
          <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center hover:border-primary-300 transition-colors cursor-pointer">
            <Camera className="w-8 h-8 mx-auto text-gray-400 mb-2" />
            <p className="text-sm text-gray-500">Click to upload or drag and drop</p>
            <p className="text-xs text-gray-400 mt-1">PNG, JPG up to 5MB</p>
          </div>
        </div>

        {/* Farming Method */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Farming Method</label>
          <input
            type="text"
            name="method"
            value={form.method}
            onChange={handleChange}
            placeholder="e.g. Traditional organic, Zero-budget natural farming"
            className="input-field"
          />
        </div>

        {/* Availability Toggle */}
        <div className="flex items-center justify-between py-2">
          <div>
            <p className="font-medium text-gray-900">Available for purchase</p>
            <p className="text-sm text-gray-500">Toggle off to hide this product from consumers</p>
          </div>
          <button
            type="button"
            onClick={() => setForm((prev) => ({ ...prev, available: !prev.available }))}
            className="focus:outline-none"
          >
            {form.available ? (
              <ToggleRight className="w-10 h-10 text-primary-600" />
            ) : (
              <ToggleLeft className="w-10 h-10 text-gray-300" />
            )}
          </button>
        </div>

        {/* Submit */}
        <button type="submit" className="btn-primary w-full gap-2">
          <Upload className="w-4 h-4" />
          Publish Product
        </button>
      </form>
    </div>
  );
}

// ---------------------------------------------------------------------------
// HARVEST SCHEDULE TAB
// ---------------------------------------------------------------------------

function HarvestScheduleTab() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-display font-bold text-gray-900">Harvest Schedule</h1>
        <button className="btn-primary text-sm gap-2">
          <PlusCircle className="w-4 h-4" />
          Add Harvest
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-4">
        {harvestSchedule.map((day, idx) => (
          <div
            key={idx}
            className={`rounded-2xl border p-4 min-h-[160px] transition-shadow hover:shadow-md ${
              idx === 0
                ? 'bg-primary-50 border-primary-200 shadow-sm'
                : 'bg-white border-gray-100'
            }`}
          >
            <p className={`text-sm font-semibold mb-3 ${idx === 0 ? 'text-primary-700' : 'text-gray-700'}`}>
              {day.day}
              {idx === 0 && (
                <span className="ml-2 text-xs bg-primary-600 text-white px-2 py-0.5 rounded-full">Today</span>
              )}
            </p>
            {day.items.length > 0 ? (
              <ul className="space-y-2">
                {day.items.map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-gray-700">
                    <Leaf className="w-3.5 h-3.5 text-primary-500 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-gray-400 italic mt-4">No harvest planned</p>
            )}
          </div>
        ))}
      </div>

      {/* Upcoming summary */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h2 className="font-semibold text-gray-900 mb-4">This Week Summary</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: 'Total Harvests', value: '14', color: 'text-primary-600' },
            { label: 'Unique Products', value: '6', color: 'text-earth-600' },
            { label: 'Pre-orders', value: '8', color: 'text-harvest-600' },
            { label: 'Days Active', value: '6/7', color: 'text-blue-600' },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
              <p className="text-sm text-gray-500">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// FARM PROFILE TAB
// ---------------------------------------------------------------------------

function FarmProfileTab() {
  const [profile, setProfile] = useState({
    name: currentFarm.name,
    location: currentFarm.location,
    description: currentFarm.description,
    phone: '+91 98765 43210',
    email: 'ravi@sahajaorganics.in',
    website: 'www.sahajaorganics.in',
    certification: currentFarm.certification,
    farmVisitEnabled: true,
    acceptEnquiries: true,
    practices: 'Crop rotation, composting, vermicomposting, neem-based pest control, traditional seed preservation',
    farmSize: '15 acres',
    yearEstablished: '2008',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <h1 className="text-2xl font-display font-bold text-gray-900">Farm Profile</h1>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-5">
        {/* Farm Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Farm Name</label>
          <input type="text" name="name" value={profile.name} onChange={handleChange} className="input-field" />
        </div>

        {/* Location */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            <MapPin className="w-4 h-4 inline mr-1" />Location
          </label>
          <input type="text" name="location" value={profile.location} onChange={handleChange} className="input-field" />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
          <textarea name="description" value={profile.description} onChange={handleChange} rows={3} className="input-field resize-none" />
        </div>

        {/* Contact */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              <Phone className="w-4 h-4 inline mr-1" />Phone
            </label>
            <input type="text" name="phone" value={profile.phone} onChange={handleChange} className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              <Mail className="w-4 h-4 inline mr-1" />Email
            </label>
            <input type="email" name="email" value={profile.email} onChange={handleChange} className="input-field" />
          </div>
        </div>

        {/* Website & Cert */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              <Globe className="w-4 h-4 inline mr-1" />Website
            </label>
            <input type="text" name="website" value={profile.website} onChange={handleChange} className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Certification</label>
            <input type="text" name="certification" value={profile.certification} onChange={handleChange} className="input-field" />
          </div>
        </div>

        {/* Farm Size & Year */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Farm Size</label>
            <input type="text" name="farmSize" value={profile.farmSize} onChange={handleChange} className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Year Established</label>
            <input type="text" name="yearEstablished" value={profile.yearEstablished} onChange={handleChange} className="input-field" />
          </div>
        </div>

        {/* Toggles */}
        <div className="space-y-4 pt-2">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">Farm Visit Enabled</p>
              <p className="text-sm text-gray-500">Allow consumers to schedule visits to your farm</p>
            </div>
            <button type="button" onClick={() => setProfile((p) => ({ ...p, farmVisitEnabled: !p.farmVisitEnabled }))} className="focus:outline-none">
              {profile.farmVisitEnabled ? <ToggleRight className="w-10 h-10 text-primary-600" /> : <ToggleLeft className="w-10 h-10 text-gray-300" />}
            </button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">Accept Enquiries</p>
              <p className="text-sm text-gray-500">Allow consumers to send you direct messages</p>
            </div>
            <button type="button" onClick={() => setProfile((p) => ({ ...p, acceptEnquiries: !p.acceptEnquiries }))} className="focus:outline-none">
              {profile.acceptEnquiries ? <ToggleRight className="w-10 h-10 text-primary-600" /> : <ToggleLeft className="w-10 h-10 text-gray-300" />}
            </button>
          </div>
        </div>

        {/* Farming Practices */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Farming Practices</label>
          <textarea name="practices" value={profile.practices} onChange={handleChange} rows={3} className="input-field resize-none" />
        </div>

        <button className="btn-primary w-full">Save Profile</button>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// MESSAGES TAB
// ---------------------------------------------------------------------------

function MessagesTab() {
  const [activeConv, setActiveConv] = useState(conversations[0]);
  const [newMsg, setNewMsg] = useState('');
  const [msgs, setMsgs] = useState(conversations[0].messages);

  const switchConversation = (conv) => {
    setActiveConv(conv);
    setMsgs(conv.messages);
    setNewMsg('');
  };

  const sendMessage = (e) => {
    e.preventDefault();
    if (!newMsg.trim()) return;
    setMsgs((prev) => [...prev, { id: Date.now(), from: 'farmer', text: newMsg, time: 'Just now' }]);
    setNewMsg('');
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-display font-bold text-gray-900">Messages</h1>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex h-[520px]">
        {/* Conversation list */}
        <div className="w-80 border-r border-gray-100 flex flex-col shrink-0">
          <div className="p-4 border-b border-gray-100">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input type="text" placeholder="Search conversations..." className="input-field pl-9 py-2 text-sm" />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {conversations.map((c) => (
              <button
                key={c.id}
                onClick={() => switchConversation(c)}
                className={`w-full flex items-center gap-3 px-4 py-3.5 text-left transition-colors ${
                  activeConv.id === c.id ? 'bg-primary-50' : 'hover:bg-gray-50'
                }`}
              >
                <img src={c.avatar} alt={c.name} className="w-10 h-10 rounded-full object-cover shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-gray-900 truncate">{c.name}</p>
                    <span className="text-xs text-gray-400 shrink-0">{c.time}</span>
                  </div>
                  <p className="text-xs text-gray-500 truncate">{c.lastMessage}</p>
                </div>
                {c.unread > 0 && (
                  <span className="bg-primary-600 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center shrink-0">
                    {c.unread}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Chat area */}
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <div className="flex items-center gap-3 px-5 py-3.5 border-b border-gray-100">
            <img src={activeConv.avatar} alt={activeConv.name} className="w-9 h-9 rounded-full object-cover" />
            <div>
              <p className="text-sm font-semibold text-gray-900">{activeConv.name}</p>
              <p className="text-xs text-gray-400">Online</p>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {msgs.map((m) => (
              <div key={m.id} className={`flex ${m.from === 'farmer' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm ${
                    m.from === 'farmer'
                      ? 'bg-primary-600 text-white rounded-br-md'
                      : 'bg-gray-100 text-gray-800 rounded-bl-md'
                  }`}
                >
                  <p>{m.text}</p>
                  <p className={`text-[10px] mt-1 ${m.from === 'farmer' ? 'text-primary-200' : 'text-gray-400'}`}>{m.time}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <form onSubmit={sendMessage} className="p-4 border-t border-gray-100 flex gap-3">
            <input
              type="text"
              value={newMsg}
              onChange={(e) => setNewMsg(e.target.value)}
              placeholder="Type a message..."
              className="input-field flex-1 py-2.5"
            />
            <button type="submit" className="btn-primary px-4 py-2.5">
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// SETTINGS TAB (bonus minimal)
// ---------------------------------------------------------------------------

function SettingsTab() {
  return (
    <div className="space-y-6 max-w-2xl">
      <h1 className="text-2xl font-display font-bold text-gray-900">Settings</h1>
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-5">
        {[
          { label: 'Email Notifications', desc: 'Receive email alerts for new orders and enquiries' },
          { label: 'SMS Notifications', desc: 'Get SMS alerts for urgent updates' },
          { label: 'Auto-list Products', desc: 'Automatically list products when harvest date arrives' },
          { label: 'Public Farm Profile', desc: 'Make your farm profile visible to all consumers' },
        ].map((s, i) => (
          <div key={i} className="flex items-center justify-between py-2">
            <div>
              <p className="font-medium text-gray-900">{s.label}</p>
              <p className="text-sm text-gray-500">{s.desc}</p>
            </div>
            <ToggleRight className="w-10 h-10 text-primary-600 cursor-pointer" />
          </div>
        ))}
        <div className="pt-4 border-t border-gray-100">
          <button className="btn-primary w-full">Save Settings</button>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// MAIN COMPONENT
// ---------------------------------------------------------------------------

export default function FarmerDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewTab />;
      case 'products':
        return <MyProductsTab />;
      case 'add-product':
        return <AddProductTab />;
      case 'harvest':
        return <HarvestScheduleTab />;
      case 'profile':
        return <FarmProfileTab />;
      case 'messages':
        return <MessagesTab />;
      case 'settings':
        return <SettingsTab />;
      default:
        return <OverviewTab />;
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
        {/* Farm identity */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center">
                <Leaf className="w-5 h-5 text-primary-700" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h2 className="font-display font-bold text-gray-900 text-sm">{currentFarm.name}</h2>
                  {currentFarm.verified && <BadgeCheck className="w-4 h-4 text-primary-600" />}
                </div>
                <p className="text-xs text-gray-500">{currentFarm.farmerName}</p>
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
                {item.id === 'messages' && (
                  <span className="ml-auto bg-primary-600 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                    2
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom card */}
        <div className="p-4 border-t border-gray-100">
          <div className="bg-primary-50 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Star className="w-4 h-4 text-harvest-500" />
              <span className="text-sm font-semibold text-gray-900">{currentFarm.rating} Rating</span>
            </div>
            <p className="text-xs text-gray-500">{currentFarm.reviews} reviews from consumers</p>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 min-w-0">
        {/* Top bar */}
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-gray-100 px-6 py-4 flex items-center justify-between lg:justify-end">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-xl hover:bg-gray-100">
            <Menu className="w-5 h-5 text-gray-700" />
          </button>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search..."
                className="hidden sm:block pl-9 pr-4 py-2 rounded-xl border border-gray-200 bg-gray-50/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 w-56 transition-all"
              />
            </div>
            <div className="w-9 h-9 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold text-sm">
              {currentFarm.farmerName.charAt(0)}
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
