import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Send,
  Phone,
  Mail,
  MapPin,
  Clock,
  ChevronDown,
  CheckCircle,
  MessageCircle,
  Leaf,
  HelpCircle,
  X,
} from 'lucide-react';

const subjectOptions = [
  'General Inquiry',
  'Farmer Support',
  'Consumer Help',
  'Report an Issue',
  'Partnership',
];

const faqs = [
  {
    question: 'How do I register as a farmer?',
    answer:
      'Click "Register as Farmer" from the top navigation or visit the registration page. You will need to provide basic farm details, upload your organic certification documents (NPOP, PGS-India, or FSSAI organic licence), and submit for verification. Our admin team typically reviews applications within 2-3 business days. Once approved, your verified farm profile goes live on the platform.',
  },
  {
    question: 'Is it free for consumers?',
    answer:
      'Yes, OrganicRoots is completely free for consumers -- forever. You can browse verified organic farms, view certification details, contact farmers directly, leave reviews, and receive harvest-day notifications at no cost. We believe access to trustworthy organic food information should never be behind a paywall.',
  },
  {
    question: 'How do you verify organic certifications?',
    answer:
      'We follow a rigorous five-step verification process. When a farmer submits their certification documents, our dedicated admin team cross-checks them against official NPOP, PGS-India, and FSSAI databases. We verify the certificate number, issuing body, scope of certification, and validity dates. Farms are only listed after successful verification, and we continuously monitor expiry dates and conduct periodic re-checks.',
  },
  {
    question: 'Can I visit the farms listed on OrganicRoots?',
    answer:
      'Many farmers on our platform welcome farm visits! Each farm profile indicates whether they offer farm tours or visits. You can use the "Contact Farmer" button on their profile to coordinate a visit directly. We encourage consumers to experience organic farming first-hand -- it builds trust and strengthens the farmer-consumer relationship.',
  },
  {
    question: 'What areas do you currently cover?',
    answer:
      'OrganicRoots currently has verified farms across 180+ districts in India, with strong coverage in Telangana, Andhra Pradesh, Karnataka, Maharashtra, Tamil Nadu, and Kerala. We are expanding rapidly into North and East India. If your district is not yet covered, register your interest and we will notify you when farms near you are onboarded.',
  },
  {
    question: 'How do I contact a farmer on the platform?',
    answer:
      'Once you find a farm you are interested in on the Discover page, visit their farm profile and click the "Contact Farmer" button. You can send them a direct message through the platform. Farmers typically respond within 24-48 hours. For urgent queries, some farmers also list their phone numbers on their profiles for direct calls.',
  },
];

const contactInfo = [
  {
    icon: Phone,
    label: 'Phone',
    value: '1800-123-456',
    sublabel: 'Toll-free, all India',
    color: 'bg-primary-100 text-primary-600',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'hello@organicroots.in',
    sublabel: 'We reply within 24 hours',
    color: 'bg-harvest-100 text-harvest-600',
  },
  {
    icon: MapPin,
    label: 'Office',
    value: 'Hyderabad, Telangana',
    sublabel: 'HITEC City, 500081',
    color: 'bg-earth-100 text-earth-600',
  },
  {
    icon: Clock,
    label: 'Office Hours',
    value: 'Mon - Sat, 9 AM - 6 PM',
    sublabel: 'IST (Indian Standard Time)',
    color: 'bg-primary-100 text-primary-600',
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock submit
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen">
      {/* ==================== SUCCESS TOAST ==================== */}
      {submitted && (
        <div className="fixed top-24 right-6 z-50 animate-fade-in-up">
          <div className="flex items-center gap-3 bg-white border border-primary-200 shadow-xl rounded-2xl px-5 py-4">
            <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center shrink-0">
              <CheckCircle className="w-5 h-5 text-primary-600" />
            </div>
            <div>
              <p className="font-semibold text-gray-900 text-sm">
                Message Sent!
              </p>
              <p className="text-xs text-gray-500">
                We will get back to you within 24 hours.
              </p>
            </div>
            <button
              onClick={() => setSubmitted(false)}
              className="ml-2 p-1 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-4 h-4 text-gray-400" />
            </button>
          </div>
        </div>
      )}

      {/* ==================== HEADER ==================== */}
      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-earth-50/40" />
        <div className="absolute top-20 right-0 w-96 h-96 bg-primary-200/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-earth-200/15 rounded-full blur-3xl" />

        <div className="section-padding relative">
          <div className="max-w-2xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-6">
              <MessageCircle className="w-4 h-4" />
              Contact Us
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-display text-gray-900 leading-tight">
              Get in Touch
            </h1>
            <p className="mt-6 text-lg text-gray-600 leading-relaxed max-w-xl mx-auto">
              Have a question, suggestion, or need help? We are here for farmers
              and consumers alike. Reach out and we will respond within 24 hours.
            </p>
          </div>
        </div>
      </section>

      {/* ==================== CONTACT FORM + INFO ==================== */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="section-padding">
          <div className="grid lg:grid-cols-5 gap-10 lg:gap-14">
            {/* ---- FORM (left, 3 cols) ---- */}
            <div className="lg:col-span-3">
              <div className="bg-gray-50 rounded-3xl p-6 sm:p-8 lg:p-10 border border-gray-100">
                <h2 className="text-2xl font-bold text-gray-900 mb-1">
                  Send us a message
                </h2>
                <p className="text-gray-500 mb-8">
                  Fill out the form below and our team will get back to you.
                </p>

                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Name + Email row */}
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-gray-700 mb-1.5"
                      >
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Eg. Ramesh Kumar"
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-gray-700 mb-1.5"
                      >
                        Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="you@example.com"
                        className="input-field"
                      />
                    </div>
                  </div>

                  {/* Phone + Subject row */}
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium text-gray-700 mb-1.5"
                      >
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="subject"
                        className="block text-sm font-medium text-gray-700 mb-1.5"
                      >
                        Subject <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <select
                          id="subject"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          required
                          className="input-field appearance-none pr-10 cursor-pointer"
                        >
                          <option value="" disabled>
                            Select a topic
                          </option>
                          {subjectOptions.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                      </div>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-gray-700 mb-1.5"
                    >
                      Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Tell us how we can help..."
                      className="input-field resize-none"
                    />
                  </div>

                  {/* Submit */}
                  <button type="submit" className="btn-primary w-full sm:w-auto">
                    <Send className="w-4 h-4 mr-2" />
                    Send Message
                  </button>
                </form>
              </div>
            </div>

            {/* ---- CONTACT INFO (right, 2 cols) ---- */}
            <div className="lg:col-span-2 space-y-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-1">
                Contact Information
              </h2>
              <p className="text-gray-500 mb-6">
                Prefer reaching out directly? Use any of the channels below.
              </p>

              <div className="space-y-4">
                {contactInfo.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-start gap-4 bg-gray-50 rounded-2xl p-5 border border-gray-100 hover:border-primary-200 hover:shadow-sm transition-all duration-200"
                  >
                    <div
                      className={`w-11 h-11 rounded-xl ${item.color} flex items-center justify-center shrink-0`}
                    >
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                        {item.label}
                      </p>
                      <p className="font-semibold text-gray-900 mt-0.5">
                        {item.value}
                      </p>
                      <p className="text-sm text-gray-500 mt-0.5">
                        {item.sublabel}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Map placeholder */}
              <div className="mt-6 bg-gradient-to-br from-primary-50 to-earth-50 rounded-2xl p-8 border border-gray-100 text-center">
                <div className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-6 h-6 text-primary-600" />
                </div>
                <p className="font-semibold text-gray-900">Visit Our Office</p>
                <p className="text-sm text-gray-500 mt-1">
                  OrganicRoots HQ, 4th Floor, Greenridge Tower
                </p>
                <p className="text-sm text-gray-500">
                  HITEC City, Hyderabad -- 500081
                </p>
                <a
                  href="https://maps.google.com/?q=HITEC+City+Hyderabad"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-600 hover:text-primary-700 mt-4 transition-colors"
                >
                  Open in Google Maps
                  <span aria-hidden="true">&rarr;</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== FAQ SECTION ==================== */}
      <section className="py-20 lg:py-28 bg-gray-50">
        <div className="section-padding">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-harvest-100 text-harvest-700 rounded-full text-sm font-medium mb-4">
              <HelpCircle className="w-3.5 h-3.5" />
              FAQs
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-display text-gray-900">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 text-gray-600">
              Quick answers to the questions we hear most often from farmers and
              consumers.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className={`bg-white rounded-2xl border transition-all duration-300 ${
                  openFaq === index
                    ? 'border-primary-200 shadow-md'
                    : 'border-gray-100 hover:border-gray-200'
                }`}
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left cursor-pointer"
                >
                  <span
                    className={`font-semibold transition-colors ${
                      openFaq === index ? 'text-primary-700' : 'text-gray-900'
                    }`}
                  >
                    {faq.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-all duration-300 ${
                      openFaq === index
                        ? 'bg-primary-100 rotate-180'
                        : 'bg-gray-100'
                    }`}
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-colors ${
                        openFaq === index ? 'text-primary-600' : 'text-gray-500'
                      }`}
                    />
                  </div>
                </button>
                {openFaq === index && (
                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 -mt-1">
                    <div className="h-px bg-gray-100 mb-4" />
                    <p className="text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== CTA ==================== */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="section-padding">
          <div className="max-w-3xl mx-auto text-center">
            <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Leaf className="w-8 h-8 text-primary-600" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-display text-gray-900">
              Still have questions?
            </h2>
            <p className="mt-4 text-gray-600 text-lg max-w-xl mx-auto">
              Our support team is always happy to help. You can also explore our
              platform to learn more.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/discover" className="btn-primary">
                Explore Farms
              </Link>
              <Link to="/about" className="btn-secondary">
                Learn About Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
