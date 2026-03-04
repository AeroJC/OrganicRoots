import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

export default function Layout({ children }) {
  const { pathname } = useLocation();
  const isDashboard = pathname.startsWith('/farmer/dashboard') || pathname.startsWith('/admin');

  if (isDashboard) {
    return (
      <>
        <Navbar />
        <main className="pt-18">{children}</main>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="pt-18 min-h-screen">{children}</main>
      <Footer />
    </>
  );
}
