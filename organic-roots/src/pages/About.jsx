import { Link } from 'react-router-dom';
import {
  Leaf,
  ShieldCheck,
  Eye,
  Sprout,
  Heart,
  TrendingUp,
  FileCheck,
  UserCheck,
  ClipboardCheck,
  BarChart3,
  MessageSquare,
  Check,
  Star,
  MapPin,
  Award,
  Users,
  ArrowRight,
  ChevronRight,
  Sparkles,
  Target,
  AlertTriangle,
  DollarSign,
  Truck,
} from 'lucide-react';

const teamMembers = [
  {
    name: 'Arvind Krishnamurthy',
    role: 'CEO & Co-Founder',
    bio: 'Former agri-tech consultant with 12+ years in sustainable farming. Arvind left his corporate role to bridge the trust gap between organic farmers and consumers.',
    avatar: 'AK',
    color: 'bg-primary-100 text-primary-700',
  },
  {
    name: 'Sneha Reddy',
    role: 'CTO & Co-Founder',
    bio: 'Full-stack engineer who previously built supply chain platforms at scale. Sneha architects the verification and traceability systems at OrganicRoots.',
    avatar: 'SR',
    color: 'bg-harvest-100 text-harvest-700',
  },
  {
    name: 'Karthik Venkatesh',
    role: 'Head of Operations',
    bio: 'With a background in FSSAI compliance and organic certification auditing, Karthik ensures every farm on the platform meets the highest standards.',
    avatar: 'KV',
    color: 'bg-earth-100 text-earth-700',
  },
];

const stats = [
  { value: '2,500+', label: 'Verified Farms', icon: Sprout },
  { value: '1,20,000+', label: 'Happy Consumers', icon: Users },
  { value: '180+', label: 'Districts Covered', icon: MapPin },
  { value: '8,400+', label: 'Certifications Verified', icon: Award },
];

const problems = [
  {
    icon: AlertTriangle,
    title: 'No Way to Verify',
    description:
      'Consumers have no reliable way to confirm if produce labelled "organic" is truly grown without synthetic chemicals or pesticides.',
  },
  {
    icon: Target,
    title: 'Farmers Can\'t Reach Buyers',
    description:
      'Small and mid-scale organic farmers struggle to find and connect with health-conscious consumers who would pay fair prices.',
  },
  {
    icon: Eye,
    title: 'Zero Transparency',
    description:
      'There is no visibility into farming practices, soil health, or certification status -- consumers are left trusting labels blindly.',
  },
  {
    icon: DollarSign,
    title: 'Middlemen Inflate Costs',
    description:
      'Multiple intermediaries between farm and table inflate prices for consumers while squeezing margins for the farmers who do the work.',
  },
];

const verificationSteps = [
  {
    step: 1,
    icon: FileCheck,
    title: 'Farmer Submits Registration',
    description:
      'Farmers sign up and upload their organic certification documents -- NPOP, PGS-India, or FSSAI organic licence -- along with farm details and photos.',
  },
  {
    step: 2,
    icon: ShieldCheck,
    title: 'Admin Verifies Certificates',
    description:
      'Our dedicated team cross-checks every certificate against NPOP/PGS/FSSAI databases, validates authenticity, and confirms the certification scope and validity period.',
  },
  {
    step: 3,
    icon: UserCheck,
    title: 'Farm Profile Activated',
    description:
      'Once verified, the farm gets a "Verified Organic" badge, a public profile page, and is listed on Discover for consumers to browse and connect with.',
  },
  {
    step: 4,
    icon: ClipboardCheck,
    title: 'Ongoing Monitoring',
    description:
      'We continuously track certification expiry dates, conduct periodic quality audits, and flag any lapses -- ensuring trust is maintained year-round.',
  },
  {
    step: 5,
    icon: MessageSquare,
    title: 'Community Feedback Loop',
    description:
      'Consumers rate their experiences, report concerns, and leave reviews. This feedback directly influences farm rankings and verification priorities.',
  },
];

const farmerFeatures = [
  'Verified organic farm profile with badge',
  'Unlimited product listings',
  'Direct consumer contact & messaging',
  'Harvest-day notification broadcasts',
  'Analytics dashboard with insights',
  'Priority support from our team',
];

export default function About() {
  return (
    <div className="min-h-screen">
      {/* ==================== HERO ==================== */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-harvest-50/40" />
        <div className="absolute top-20 right-0 w-96 h-96 bg-primary-200/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-harvest-200/20 rounded-full blur-3xl" />

        <div className="section-padding relative">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-6">
              <Leaf className="w-4 h-4" />
              About OrganicRoots
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-display text-gray-900 leading-tight">
              Our Mission
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
              We connect certified organic farmers directly with consumers who
              care about what they eat. Our platform is built on three
              uncompromising pillars:
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              {[
                { icon: Eye, label: 'Transparency', desc: 'See exactly how your food is grown' },
                { icon: ShieldCheck, label: 'Trust', desc: 'Every farm verified against real certificates' },
                { icon: Sprout, label: 'Freshness', desc: 'Farm to table, no middlemen' },
              ].map((pillar) => (
                <div
                  key={pillar.label}
                  className="flex items-start gap-3 bg-white/80 backdrop-blur-sm border border-gray-100 rounded-2xl px-5 py-4 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center shrink-0">
                    <pillar.icon className="w-5 h-5 text-primary-600" />
                  </div>
                  <div className="text-left">
                    <p className="font-semibold text-gray-900">{pillar.label}</p>
                    <p className="text-sm text-gray-500">{pillar.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== OUR STORY ==================== */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="section-padding">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Story image placeholder */}
            <div className="relative">
              <div className="aspect-[4/3] bg-gradient-to-br from-primary-100 via-primary-50 to-harvest-50 rounded-3xl flex items-center justify-center overflow-hidden">
                <div className="text-center p-8">
                  <div className="w-20 h-20 bg-primary-200 rounded-full mx-auto flex items-center justify-center mb-4">
                    <Sprout className="w-10 h-10 text-primary-700" />
                  </div>
                  <p className="text-primary-800 font-semibold text-lg">
                    Founded in 2023
                  </p>
                  <p className="text-primary-600 text-sm mt-1">
                    Hyderabad, Telangana
                  </p>
                </div>
              </div>
              {/* Floating stat card */}
              <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-xl border border-gray-100 px-5 py-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-harvest-100 rounded-xl flex items-center justify-center">
                    <Heart className="w-5 h-5 text-harvest-600" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">
                      Trusted by 1.2L+
                    </p>
                    <p className="text-xs text-gray-500">consumers across India</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Story text */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-earth-100 text-earth-700 rounded-full text-sm font-medium mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                Our Story
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold font-display text-gray-900">
                Born From the Fields, Built for Trust
              </h2>
              <div className="mt-6 space-y-4 text-gray-600 leading-relaxed">
                <p>
                  OrganicRoots started with a simple question: <em>"How do I know
                  this is actually organic?"</em> Our founders -- Arvind and
                  Sneha -- spent months visiting farms across Telangana and
                  Andhra Pradesh, talking to both farmers and consumers.
                </p>
                <p>
                  What they discovered was a painful gap. On one side, honest
                  organic farmers who invested years in soil health and natural
                  practices, but had no way to prove it beyond a paper
                  certificate. On the other, consumers willing to pay a premium
                  for clean food but had zero tools to verify claims.
                </p>
                <p>
                  Middlemen thrived in this information vacuum -- buying cheap,
                  labelling freely, and selling at inflated prices. Real organic
                  farmers were undercut, and consumers were misled.
                </p>
                <p className="font-medium text-gray-900">
                  OrganicRoots was built to fix this. A platform where every
                  farm is verified, every certificate is checked, and every
                  consumer can trace their food back to the soil it grew in.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== THE PROBLEM WE SOLVE ==================== */}
      <section className="py-20 lg:py-28 bg-gray-50">
        <div className="section-padding">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-red-100 text-red-700 rounded-full text-sm font-medium mb-4">
              <AlertTriangle className="w-3.5 h-3.5" />
              The Problem
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-display text-gray-900">
              The Problem We Solve
            </h2>
            <p className="mt-4 text-gray-600">
              India's organic market is plagued by trust issues that hurt both
              farmers and consumers. Here is what we are changing.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {problems.map((problem) => (
              <div
                key={problem.title}
                className="bg-white rounded-2xl p-6 lg:p-8 border border-gray-100 hover:border-primary-200 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-2xl bg-red-50 group-hover:bg-primary-50 flex items-center justify-center mb-5 transition-colors">
                  <problem.icon className="w-6 h-6 text-red-500 group-hover:text-primary-600 transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {problem.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {problem.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== HOW WE VERIFY ==================== */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="section-padding">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-4">
              <ShieldCheck className="w-3.5 h-3.5" />
              Our Process
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-display text-gray-900">
              How We Verify
            </h2>
            <p className="mt-4 text-gray-600">
              Our rigorous five-step certification verification process ensures
              only genuinely organic farms appear on the platform.
            </p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            {/* Vertical connector line (desktop) */}
            <div className="hidden lg:block absolute left-[39px] top-8 bottom-8 w-0.5 bg-gradient-to-b from-primary-200 via-primary-400 to-primary-200" />

            <div className="space-y-6">
              {verificationSteps.map((item, index) => (
                <div
                  key={item.step}
                  className="relative flex gap-6 lg:gap-8 items-start group"
                >
                  {/* Step number circle */}
                  <div className="shrink-0 w-20 h-20 rounded-2xl bg-primary-50 border-2 border-primary-200 group-hover:border-primary-400 group-hover:bg-primary-100 flex flex-col items-center justify-center transition-all duration-300 z-10">
                    <item.icon className="w-6 h-6 text-primary-600 mb-0.5" />
                    <span className="text-xs font-bold text-primary-500">
                      STEP {item.step}
                    </span>
                  </div>

                  {/* Content card */}
                  <div className="flex-1 bg-gray-50 group-hover:bg-primary-50/50 rounded-2xl p-6 border border-gray-100 group-hover:border-primary-200 transition-all duration-300">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== PRICING ==================== */}
      <section id="pricing" className="py-20 lg:py-28 bg-gradient-to-br from-primary-900 via-primary-800 to-primary-950 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 bg-harvest-400 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-80 h-80 bg-primary-400 rounded-full blur-3xl" />
        </div>

        <div className="section-padding relative">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 text-primary-200 rounded-full text-sm font-medium mb-4 backdrop-blur-sm">
              <Star className="w-3.5 h-3.5" />
              Pricing
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-display text-white">
              Simple, Transparent Pricing
            </h2>
            <p className="mt-4 text-primary-200">
              Free for consumers. Affordable subscriptions for farmers to grow
              their direct-to-consumer business.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Consumer card */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 lg:p-10 text-center hover:bg-white/15 transition-colors">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-harvest-400/20 text-harvest-300 rounded-full text-sm font-semibold mb-6">
                <Heart className="w-3.5 h-3.5" />
                Free Forever
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">
                For Consumers
              </h3>
              <div className="text-5xl font-bold text-white mt-4 font-display">
                ₹0
              </div>
              <p className="text-primary-200 mt-2 mb-8">
                Always free, no hidden charges
              </p>
              <ul className="text-left space-y-3 mb-8">
                {[
                  'Browse all verified organic farms',
                  'View certification details',
                  'Contact farmers directly',
                  'Rate and review farms',
                  'Get harvest-day notifications',
                ].map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-primary-400/20 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-primary-300" />
                    </div>
                    <span className="text-primary-100 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/discover"
                className="inline-flex items-center justify-center w-full px-6 py-3.5 bg-white/10 text-white font-semibold rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-200"
              >
                Start Exploring
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>

            {/* Farmer card */}
            <div className="bg-white rounded-3xl p-8 lg:p-10 text-center shadow-2xl relative">
              {/* Popular badge */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <div className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-harvest-500 text-white rounded-full text-xs font-bold shadow-lg">
                  <Star className="w-3 h-3 fill-current" />
                  MOST POPULAR
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mt-4 mb-2">
                For Farmers
              </h3>
              <div className="flex items-center justify-center gap-3 mt-4">
                <div>
                  <span className="text-5xl font-bold text-gray-900 font-display">
                    ₹499
                  </span>
                  <span className="text-gray-500">/month</span>
                </div>
              </div>
              <p className="text-gray-500 mt-2 mb-2">
                or{' '}
                <span className="font-semibold text-primary-700">
                  ₹4,999/year
                </span>{' '}
                <span className="text-xs bg-primary-100 text-primary-700 px-2 py-0.5 rounded-full font-medium">
                  Save 17%
                </span>
              </p>
              <div className="w-full h-px bg-gray-100 my-6" />
              <ul className="text-left space-y-3 mb-8">
                {farmerFeatures.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-primary-100 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-primary-600" />
                    </div>
                    <span className="text-gray-700 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/farmer/register"
                className="btn-primary w-full text-center"
              >
                Register Your Farm
                <ChevronRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== TEAM SECTION ==================== */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="section-padding">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-earth-100 text-earth-700 rounded-full text-sm font-medium mb-4">
              <Users className="w-3.5 h-3.5" />
              Our Team
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-display text-gray-900">
              Meet the People Behind OrganicRoots
            </h2>
            <p className="mt-4 text-gray-600">
              A passionate team dedicated to building trust in India's organic
              food ecosystem.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {teamMembers.map((member) => (
              <div
                key={member.name}
                className="group bg-gray-50 hover:bg-white rounded-3xl p-8 border border-gray-100 hover:border-primary-200 hover:shadow-xl transition-all duration-300 text-center"
              >
                {/* Avatar */}
                <div
                  className={`w-20 h-20 rounded-2xl ${member.color} flex items-center justify-center mx-auto mb-5 text-2xl font-bold font-display group-hover:scale-105 transition-transform`}
                >
                  {member.avatar}
                </div>
                <h3 className="text-xl font-bold text-gray-900">
                  {member.name}
                </h3>
                <p className="text-sm font-medium text-primary-600 mt-1 mb-4">
                  {member.role}
                </p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== STATS BANNER ==================== */}
      <section className="py-16 lg:py-20 bg-gradient-to-r from-earth-50 via-harvest-50/50 to-primary-50">
        <div className="section-padding">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center group">
                <div className="w-14 h-14 rounded-2xl bg-white shadow-sm border border-gray-100 flex items-center justify-center mx-auto mb-4 group-hover:shadow-md group-hover:border-primary-200 transition-all">
                  <stat.icon className="w-6 h-6 text-primary-600" />
                </div>
                <p className="text-3xl lg:text-4xl font-bold font-display text-gray-900">
                  {stat.value}
                </p>
                <p className="text-sm text-gray-500 mt-1 font-medium">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== CTA ==================== */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="section-padding">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold font-display text-gray-900">
              Join the Organic Revolution
            </h2>
            <p className="mt-4 text-gray-600 text-lg max-w-xl mx-auto">
              Whether you grow organic or eat organic, OrganicRoots is your
              platform. Start today.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/farmer/register" className="btn-primary text-base">
                Register as Farmer
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
              <Link to="/discover" className="btn-secondary text-base">
                Explore Farms
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
