import { Link } from 'react-router-dom';
import { Leaf, MapPin, Phone, Mail, Instagram, Twitter, Facebook, Youtube } from 'lucide-react';

const footerLinks = {
  Platform: [
    { name: 'Discover Farms', path: '/discover' },
    { name: 'Register as Farmer', path: '/farmer/register' },
    { name: 'How It Works', path: '/about' },
    { name: 'Pricing', path: '/about#pricing' },
  ],
  Resources: [
    { name: 'About Us', path: '/about' },
    { name: 'Blog', path: '#' },
    { name: 'Certification Guide', path: '#' },
    { name: 'Organic Standards', path: '#' },
  ],
  Legal: [
    { name: 'Terms of Service', path: '#' },
    { name: 'Privacy Policy', path: '#' },
    { name: 'FSSAI Compliance', path: '#' },
    { name: 'Organic Disclaimer', path: '#' },
  ],
};

const socialLinks = [
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Youtube, href: '#', label: 'YouTube' },
];

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300">
      {/* CTA Banner */}
      <div className="bg-primary-700">
        <div className="section-padding py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold text-white font-display">
                Are you an organic farmer?
              </h3>
              <p className="text-primary-100 mt-1">
                Join 500+ verified farmers and reach thousands of health-conscious consumers.
              </p>
            </div>
            <Link
              to="/farmer/register"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary-700 font-bold rounded-xl
                         hover:bg-primary-50 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              Register Your Farm
              <span className="text-lg">→</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="section-padding py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">
                Organic<span className="text-primary-400">Roots</span>
              </span>
            </Link>
            <p className="mt-4 text-gray-400 text-sm leading-relaxed max-w-sm">
              India's most trusted platform connecting certified organic farmers directly
              with health-conscious consumers. Transparency, Trust, and Freshness — guaranteed.
            </p>
            <div className="mt-6 space-y-3">
              <a href="tel:+911800123456" className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors">
                <Phone className="w-4 h-4" />
                1800-123-456 (Toll Free)
              </a>
              <a href="mailto:hello@organicroots.in" className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors">
                <Mail className="w-4 h-4" />
                hello@organicroots.in
              </a>
              <p className="flex items-center gap-2 text-sm text-gray-400">
                <MapPin className="w-4 h-4" />
                Hyderabad, Telangana, India
              </p>
            </div>
            <div className="flex gap-3 mt-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center
                             hover:bg-primary-600 transition-colors"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white font-semibold mb-4">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="section-padding py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-gray-500">
              &copy; {new Date().getFullYear()} OrganicRoots. All rights reserved. Made with care for India's organic farming community.
            </p>
            <p className="text-xs text-gray-600">
              Disclaimer: We verify organic certifications but recommend personal farm visits for complete assurance.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
