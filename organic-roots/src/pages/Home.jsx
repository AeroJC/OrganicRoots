import { Link } from 'react-router-dom';
import {
  Search,
  ShieldCheck,
  Truck,
  Leaf,
  Camera,
  MessageCircle,
  Clock,
  MapPin,
  Eye,
  Star,
  BadgeCheck,
  ArrowRight,
  ChevronRight,
  CheckCircle2,
  Sprout,
  Users,
  Building2,
  Award,
  Quote,
} from 'lucide-react';
import { farms, testimonials } from '../data/mockData';

export default function Home() {
  const featuredFarms = farms.slice(0, 4);

  const steps = [
    {
      number: 1,
      title: 'Find Organic Farms',
      description: 'Search by location, crop type, or farm name. Browse verified organic farms across South India with detailed profiles.',
      icon: Search,
    },
    {
      number: 2,
      title: 'Verify & Connect',
      description: 'Check NPOP/PGS certifications, view real farm photos, read reviews, and contact the farmer directly via chat or call.',
      icon: ShieldCheck,
    },
    {
      number: 3,
      title: 'Get Fresh Produce',
      description: 'Request harvest-day delivery straight to your doorstep, or plan a visit to the farm for a hands-on experience.',
      icon: Truck,
    },
  ];

  const features = [
    {
      icon: ShieldCheck,
      title: 'Verified Organic Only',
      description: 'Every farm is NPOP or PGS-India certified. We verify credentials before listing, so you never have to guess.',
      color: 'primary',
    },
    {
      icon: Camera,
      title: 'Real Farm Photos',
      description: 'See actual photos of the farms, fields, and produce. No stock images -- what you see is what you get.',
      color: 'earth',
    },
    {
      icon: MessageCircle,
      title: 'Direct Contact',
      description: 'Chat or call farmers directly through the platform. Ask questions about growing practices, availability, and pricing.',
      color: 'harvest',
    },
    {
      icon: Clock,
      title: 'Harvest Fresh',
      description: 'Order produce that is harvested the same day it reaches you. Freshness you can taste in every bite.',
      color: 'primary',
    },
    {
      icon: MapPin,
      title: 'Farm Visits',
      description: 'Visit farms physically for complete assurance. See organic practices in action and meet the people behind your food.',
      color: 'earth',
    },
    {
      icon: Eye,
      title: 'Transparent Practices',
      description: 'View detailed information about soil health, irrigation methods, composting techniques, and pest management.',
      color: 'harvest',
    },
  ];

  const stats = [
    { value: '500+', label: 'Farms', icon: Sprout },
    { value: '10,000+', label: 'Consumers', icon: Users },
    { value: '15', label: 'Districts', icon: Building2 },
    { value: '100%', label: 'Verified', icon: Award },
  ];

  const featureColorMap = {
    primary: {
      bg: 'bg-primary-50',
      iconBg: 'bg-primary-100',
      iconColor: 'text-primary-600',
      border: 'border-primary-100',
      hoverBorder: 'hover:border-primary-200',
    },
    earth: {
      bg: 'bg-earth-50',
      iconBg: 'bg-earth-100',
      iconColor: 'text-earth-600',
      border: 'border-earth-100',
      hoverBorder: 'hover:border-earth-200',
    },
    harvest: {
      bg: 'bg-harvest-50',
      iconBg: 'bg-harvest-100',
      iconColor: 'text-harvest-600',
      border: 'border-harvest-100',
      hoverBorder: 'hover:border-harvest-200',
    },
  };

  return (
    <div className="overflow-hidden">
      {/* ============================================= */}
      {/* HERO SECTION */}
      {/* ============================================= */}
      <section className="relative min-h-screen flex items-center bg-gradient-to-b from-primary-50 via-primary-50/30 to-white">
        {/* Decorative background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 text-6xl animate-float opacity-20" style={{ animationDelay: '0s' }}>
            🌿
          </div>
          <div className="absolute top-40 right-20 text-5xl animate-float opacity-15" style={{ animationDelay: '2s' }}>
            🍃
          </div>
          <div className="absolute bottom-40 left-1/4 text-4xl animate-float opacity-10" style={{ animationDelay: '4s' }}>
            🌱
          </div>
          <div className="absolute top-1/3 right-1/3 text-3xl animate-float opacity-10" style={{ animationDelay: '1s' }}>
            🍂
          </div>
          <div className="absolute bottom-60 right-10 text-5xl animate-float opacity-15" style={{ animationDelay: '3s' }}>
            🌾
          </div>
          {/* Gradient orbs */}
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary-200/30 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-harvest-200/20 rounded-full blur-3xl" />
        </div>

        <div className="section-padding relative w-full pt-24 pb-16">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <div className="animate-fade-in-up inline-flex items-center gap-2 px-4 py-2 bg-primary-100/80 text-primary-700 rounded-full text-sm font-medium mb-8 backdrop-blur-sm">
              <Leaf className="w-4 h-4" />
              India's Trusted Organic Farm Discovery Platform
            </div>

            {/* Main Heading */}
            <h1 className="animate-fade-in-up font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight mb-6" style={{ animationDelay: '0.1s' }}>
              From Verified Organic Farms,{' '}
              <span className="text-primary-600 relative">
                Straight to Your Table
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2 8C50 2 100 4 150 6C200 8 250 4 298 2" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="text-primary-300" />
                </svg>
              </span>
            </h1>

            {/* Subtext */}
            <p className="animate-fade-in-up text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed" style={{ animationDelay: '0.2s' }}>
              Discover NPOP & PGS certified organic farms near you. See real photos, verify certifications, talk to farmers directly, and get harvest-fresh produce delivered to your doorstep.
            </p>

            {/* CTAs */}
            <div className="animate-fade-in-up flex flex-col sm:flex-row items-center justify-center gap-4 mb-16" style={{ animationDelay: '0.3s' }}>
              <Link to="/discover" className="btn-primary text-lg px-8 py-4 gap-2">
                Explore Farms
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/farmer/register" className="btn-secondary text-lg px-8 py-4 gap-2">
                <Sprout className="w-5 h-5" />
                Register as Farmer
              </Link>
            </div>

            {/* Stats Bar */}
            <div className="animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-100 shadow-lg shadow-gray-200/50 p-6 sm:p-8 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
                {stats.map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div key={stat.label} className="text-center group">
                      <div className="inline-flex items-center justify-center w-10 h-10 bg-primary-50 rounded-xl mb-3 group-hover:bg-primary-100 transition-colors">
                        <Icon className="w-5 h-5 text-primary-600" />
                      </div>
                      <div className="text-2xl sm:text-3xl font-bold text-gray-900">{stat.value}</div>
                      <div className="text-sm text-gray-500 font-medium">{stat.label}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================= */}
      {/* HOW IT WORKS */}
      {/* ============================================= */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="section-padding">
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-block text-primary-600 font-semibold text-sm tracking-wide uppercase mb-3">
              Simple Process
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              How OrganicRoots Works
            </h2>
            <p className="text-gray-600 text-lg">
              From discovery to delivery, we make it effortless to access verified organic produce.
            </p>
          </div>

          {/* Steps */}
          <div className="relative max-w-5xl mx-auto">
            {/* Connecting line -- desktop only */}
            <div className="hidden md:block absolute top-16 left-[calc(16.67%+24px)] right-[calc(16.67%+24px)] h-0.5 bg-gradient-to-r from-primary-200 via-primary-300 to-primary-200" />

            <div className="grid md:grid-cols-3 gap-10 md:gap-8">
              {steps.map((step) => {
                const Icon = step.icon;
                return (
                  <div key={step.number} className="relative text-center group">
                    {/* Number circle */}
                    <div className="relative inline-flex items-center justify-center w-14 h-14 bg-primary-600 text-white rounded-full text-xl font-bold mb-6 shadow-lg shadow-primary-600/30 group-hover:scale-110 transition-transform z-10">
                      {step.number}
                    </div>
                    {/* Icon + Text */}
                    <div className="bg-gray-50 rounded-2xl p-6 pt-8 border border-gray-100 group-hover:border-primary-100 group-hover:bg-primary-50/30 transition-all duration-300">
                      <div className="inline-flex items-center justify-center w-12 h-12 bg-white rounded-xl shadow-sm mb-4">
                        <Icon className="w-6 h-6 text-primary-600" />
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================= */}
      {/* FEATURED FARMS */}
      {/* ============================================= */}
      <section className="py-20 sm:py-28 bg-gradient-to-b from-gray-50/50 to-white">
        <div className="section-padding">
          {/* Section Header */}
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <div>
              <span className="inline-block text-primary-600 font-semibold text-sm tracking-wide uppercase mb-3">
                Handpicked for You
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900">
                Featured Organic Farms
              </h2>
            </div>
            <Link
              to="/discover"
              className="inline-flex items-center gap-1 text-primary-600 hover:text-primary-700 font-semibold text-sm group transition-colors"
            >
              View All Farms
              <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          {/* Farm Cards Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredFarms.map((farm) => (
              <Link
                key={farm.id}
                to={`/farm/${farm.id}`}
                className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl hover:shadow-gray-200/50 hover:-translate-y-1 transition-all duration-300"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={farm.image}
                    alt={farm.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {farm.verified && (
                    <div className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 bg-white/95 backdrop-blur-sm rounded-full text-xs font-semibold text-primary-700">
                      <BadgeCheck className="w-3.5 h-3.5 text-primary-600" />
                      {farm.certification}
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </div>

                {/* Content */}
                <div className="p-4">
                  <h3 className="font-bold text-gray-900 mb-1 group-hover:text-primary-700 transition-colors">
                    {farm.name}
                  </h3>
                  <div className="flex items-center gap-1 text-gray-500 text-sm mb-3">
                    <MapPin className="w-3.5 h-3.5" />
                    {farm.location.district}, {farm.location.state}
                  </div>

                  {/* Crops */}
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {farm.crops.map((crop) => (
                      <span
                        key={crop}
                        className="px-2 py-0.5 bg-primary-50 text-primary-700 rounded-md text-xs font-medium"
                      >
                        {crop}
                      </span>
                    ))}
                  </div>

                  {/* Rating */}
                  <div className="flex items-center justify-between pt-3 border-t border-gray-50">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-harvest-400 fill-harvest-400" />
                      <span className="text-sm font-semibold text-gray-900">{farm.rating}</span>
                      <span className="text-xs text-gray-400">({farm.reviews})</span>
                    </div>
                    <span className="text-xs text-gray-400 font-medium">~{farm.distance} km</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* View All - Mobile */}
          <div className="mt-8 text-center sm:hidden">
            <Link to="/discover" className="btn-secondary">
              View All Farms
              <ChevronRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================= */}
      {/* WHY ORGANICROOTS (USP) */}
      {/* ============================================= */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="section-padding">
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-block text-primary-600 font-semibold text-sm tracking-wide uppercase mb-3">
              Why Choose Us
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Why OrganicRoots
            </h2>
            <p className="text-gray-600 text-lg">
              We bridge the trust gap between organic farms and conscious consumers with transparency at every step.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => {
              const Icon = feature.icon;
              const colors = featureColorMap[feature.color];
              return (
                <div
                  key={feature.title}
                  className={`relative rounded-2xl border ${colors.border} ${colors.hoverBorder} p-6 transition-all duration-300 hover:shadow-lg hover:shadow-gray-100 group`}
                >
                  <div className={`inline-flex items-center justify-center w-12 h-12 ${colors.iconBg} rounded-xl mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className={`w-6 h-6 ${colors.iconColor}`} />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================= */}
      {/* TESTIMONIALS */}
      {/* ============================================= */}
      <section className="py-20 sm:py-28 bg-gradient-to-b from-primary-50/30 to-white">
        <div className="section-padding">
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block text-primary-600 font-semibold text-sm tracking-wide uppercase mb-3">
              Trusted by Thousands
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              What Our Community Says
            </h2>
            <p className="text-gray-600 text-lg">
              Hear from consumers and families who have made the switch to verified organic produce.
            </p>
          </div>

          {/* Horizontal scrolling testimonials */}
          <div className="flex gap-6 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-hide -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="flex-shrink-0 w-[340px] sm:w-[380px] bg-white rounded-2xl border border-gray-100 p-6 snap-start hover:shadow-lg hover:shadow-gray-100 transition-all duration-300"
              >
                {/* Quote icon */}
                <div className="mb-4">
                  <Quote className="w-8 h-8 text-primary-200" />
                </div>

                {/* Quote text */}
                <p className="text-gray-700 text-sm leading-relaxed mb-6">
                  "{testimonial.quote}"
                </p>

                {/* Rating */}
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < testimonial.rating
                          ? 'text-harvest-400 fill-harvest-400'
                          : 'text-gray-200'
                      }`}
                    />
                  ))}
                </div>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-gray-50">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-xs text-gray-500">
                      {testimonial.role} &middot; {testimonial.location}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================= */}
      {/* FOR FARMERS CTA */}
      {/* ============================================= */}
      <section className="py-20 sm:py-28 bg-primary-900 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 w-72 h-72 bg-primary-800/50 rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-800/30 rounded-full translate-x-1/3 translate-y-1/3" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-800/10 rounded-full" />
        </div>

        <div className="section-padding relative">
          <div className="max-w-4xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
            {/* Left content */}
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary-800/60 text-primary-200 rounded-full text-sm font-medium mb-6">
                <Sprout className="w-4 h-4" />
                For Farmers
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
                Grow Your Reach,{' '}
                <span className="text-primary-300">Not Your Costs</span>
              </h2>
              <p className="text-primary-100/80 text-lg mb-8 leading-relaxed">
                Join India's fastest-growing organic farm platform. Get discovered by health-conscious consumers who value what you grow.
              </p>

              {/* Benefits */}
              <ul className="space-y-4 mb-10">
                {[
                  'Get discovered by health-conscious consumers',
                  'Showcase your organic certifications',
                  'Manage your produce listings easily',
                  'Starting at just \u20B9499/month',
                ].map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary-400 mt-0.5 flex-shrink-0" />
                    <span className="text-primary-50 font-medium">{benefit}</span>
                  </li>
                ))}
              </ul>

              <Link
                to="/farmer/register"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary-800 font-bold rounded-xl hover:bg-primary-50 transition-all duration-200 shadow-lg shadow-black/10 hover:shadow-xl hover:-translate-y-0.5 text-lg"
              >
                Start Your Free Trial
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>

            {/* Right content - visual card */}
            <div className="hidden lg:block">
              <div className="bg-primary-800/40 backdrop-blur-sm rounded-2xl border border-primary-700/30 p-8">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-primary-600/50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Leaf className="w-8 h-8 text-primary-200" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1">Farmer Dashboard</h3>
                  <p className="text-primary-300 text-sm">Everything you need, in one place</p>
                </div>

                <div className="space-y-3">
                  {[
                    { label: 'Profile Views This Month', value: '2,847' },
                    { label: 'Consumer Enquiries', value: '156' },
                    { label: 'Farm Visit Requests', value: '23' },
                    { label: 'Listing Performance', value: '94%' },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between bg-primary-700/30 rounded-xl px-4 py-3"
                    >
                      <span className="text-primary-200 text-sm">{item.label}</span>
                      <span className="text-white font-bold">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
