import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Discover from './pages/Discover';
import FarmProfile from './pages/FarmProfile';
import FarmerRegister from './pages/FarmerRegister';
import Login from './pages/Login';
import FarmerDashboard from './pages/FarmerDashboard';
import AdminPanel from './pages/AdminPanel';
import About from './pages/About';
import Contact from './pages/Contact';

function ScrollToTop() {
  const { pathname } = window.location;
  if (typeof window !== 'undefined') {
    window.scrollTo(0, 0);
  }
  return null;
}

function App() {
  return (
    <AuthProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/discover" element={<Discover />} />
          <Route path="/farm/:id" element={<FarmProfile />} />
          <Route path="/farmer/register" element={<FarmerRegister />} />
          <Route path="/login" element={<Login />} />
          <Route path="/farmer/dashboard" element={<FarmerDashboard />} />
          <Route path="/admin" element={<AdminPanel />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </AuthProvider>
  );
}

function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-8xl font-bold text-primary-200">404</h1>
        <h2 className="text-2xl font-bold text-gray-900 mt-4">Page Not Found</h2>
        <p className="text-gray-500 mt-2">The page you're looking for doesn't exist or has been moved.</p>
        <a href="/" className="btn-primary mt-6 inline-block">
          Go Home
        </a>
      </div>
    </div>
  );
}

export default App;
