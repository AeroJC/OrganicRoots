/**
 * Utility functions for Organic Roots platform
 */

/**
 * Format a number as Indian Rupee currency
 * @param {number} amount - The amount to format
 * @returns {string} Formatted price string (e.g., "₹1,234")
 */
export function formatPrice(amount) {
  if (amount === null || amount === undefined || isNaN(amount)) return '₹0';
  return `₹${Number(amount).toLocaleString('en-IN')}`;
}

/**
 * Format a date string into a readable format
 * @param {string} dateStr - ISO date string or parseable date
 * @returns {string} Formatted date (e.g., "4 Mar 2026")
 */
export function formatDate(dateStr) {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return '';
  const day = date.getDate();
  const month = date.toLocaleString('en-US', { month: 'short' });
  const year = date.getFullYear();
  return `${day} ${month} ${year}`;
}

/**
 * Calculate the distance between two geographic coordinates using the Haversine formula
 * @param {number} lat1 - Latitude of point 1
 * @param {number} lng1 - Longitude of point 1
 * @param {number} lat2 - Latitude of point 2
 * @param {number} lng2 - Longitude of point 2
 * @returns {number} Distance in kilometers
 */
export function getDistanceFromLatLng(lat1, lng1, lat2, lng2) {
  const R = 6371; // Earth's radius in km
  const dLat = _degToRad(lat2 - lat1);
  const dLng = _degToRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(_degToRad(lat1)) *
      Math.cos(_degToRad(lat2)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return parseFloat((R * c).toFixed(2));
}

function _degToRad(deg) {
  return deg * (Math.PI / 180);
}

/**
 * Get a human-readable relative time string from a date
 * @param {string} dateStr - ISO date string or parseable date
 * @returns {string} Relative time (e.g., "2 hours ago", "yesterday")
 */
export function getRelativeTime(dateStr) {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return '';

  const now = new Date();
  const diffMs = now - date;
  const diffSeconds = Math.floor(diffMs / 1000);
  const diffMinutes = Math.floor(diffSeconds / 60);
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);
  const diffWeeks = Math.floor(diffDays / 7);
  const diffMonths = Math.floor(diffDays / 30);
  const diffYears = Math.floor(diffDays / 365);

  if (diffSeconds < 0) return 'just now';
  if (diffSeconds < 60) return 'just now';
  if (diffMinutes === 1) return '1 minute ago';
  if (diffMinutes < 60) return `${diffMinutes} minutes ago`;
  if (diffHours === 1) return '1 hour ago';
  if (diffHours < 24) return `${diffHours} hours ago`;
  if (diffDays === 1) return 'yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffWeeks === 1) return '1 week ago';
  if (diffWeeks < 5) return `${diffWeeks} weeks ago`;
  if (diffMonths === 1) return '1 month ago';
  if (diffMonths < 12) return `${diffMonths} months ago`;
  if (diffYears === 1) return '1 year ago';
  return `${diffYears} years ago`;
}

/**
 * Truncate text to a maximum length and append an ellipsis
 * @param {string} text - The text to truncate
 * @param {number} maxLength - Maximum character length (default 100)
 * @returns {string} Truncated text with ellipsis if needed
 */
export function truncateText(text, maxLength = 100) {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trimEnd() + '...';
}

/**
 * Return an emoji icon for a product category
 * @param {string} category - Product category name
 * @returns {string} Emoji representing the category
 */
export function getCategoryIcon(category) {
  const icons = {
    vegetables: '🥬',
    fruits: '🍎',
    grains: '🌾',
    dairy: '🥛',
    spices: '🌶️',
    honey: '🍯',
    pulses: '🫘',
  };
  return icons[category?.toLowerCase()] || '🌱';
}

/**
 * Return a Tailwind CSS color class for a certification type
 * @param {string} type - Certification type
 * @returns {string} Tailwind color class
 */
export function getCertificationColor(type) {
  const colors = {
    organic: 'text-green-600 bg-green-100',
    'india organic': 'text-green-700 bg-green-100',
    usda: 'text-blue-600 bg-blue-100',
    'eu organic': 'text-indigo-600 bg-indigo-100',
    fssai: 'text-yellow-600 bg-yellow-100',
    npop: 'text-emerald-600 bg-emerald-100',
    pgs: 'text-teal-600 bg-teal-100',
    'fair trade': 'text-amber-600 bg-amber-100',
    demeter: 'text-orange-600 bg-orange-100',
  };
  return colors[type?.toLowerCase()] || 'text-gray-600 bg-gray-100';
}

/**
 * Return Tailwind CSS classes for an approval/order status
 * @param {string} status - Status string (approved, pending, rejected, etc.)
 * @returns {string} Tailwind color classes
 */
export function getStatusColor(status) {
  const statuses = {
    approved: 'text-green-700 bg-green-100 border-green-300',
    active: 'text-green-700 bg-green-100 border-green-300',
    delivered: 'text-green-700 bg-green-100 border-green-300',
    completed: 'text-green-700 bg-green-100 border-green-300',
    pending: 'text-yellow-700 bg-yellow-100 border-yellow-300',
    processing: 'text-yellow-700 bg-yellow-100 border-yellow-300',
    'in transit': 'text-blue-700 bg-blue-100 border-blue-300',
    shipped: 'text-blue-700 bg-blue-100 border-blue-300',
    rejected: 'text-red-700 bg-red-100 border-red-300',
    cancelled: 'text-red-700 bg-red-100 border-red-300',
    expired: 'text-gray-700 bg-gray-100 border-gray-300',
  };
  return statuses[status?.toLowerCase()] || 'text-gray-700 bg-gray-100 border-gray-300';
}

/**
 * Generate a random 6-digit OTP (mock implementation)
 * @returns {string} 6-digit OTP string
 */
export function generateOTP() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

/**
 * Validate an Indian phone number
 * Accepts formats: 9876543210, +919876543210, 09876543210
 * @param {string} phone - Phone number string
 * @returns {boolean} Whether the phone number is valid
 */
export function validatePhone(phone) {
  if (!phone) return false;
  const cleaned = phone.replace(/[\s\-()]/g, '');
  const pattern = /^(?:\+91|91|0)?[6-9]\d{9}$/;
  return pattern.test(cleaned);
}

/**
 * Validate an email address
 * @param {string} email - Email address string
 * @returns {boolean} Whether the email is valid
 */
export function validateEmail(email) {
  if (!email) return false;
  const pattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return pattern.test(email.trim());
}

/**
 * Convert a text string into a URL-friendly slug
 * @param {string} text - The text to slugify
 * @returns {string} URL-safe slug
 */
export function slugify(text) {
  if (!text) return '';
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[\s_]+/g, '-')       // Replace spaces and underscores with hyphens
    .replace(/[^\w-]+/g, '')       // Remove non-word characters (except hyphens)
    .replace(/--+/g, '-')          // Collapse multiple hyphens
    .replace(/^-+/, '')            // Trim leading hyphens
    .replace(/-+$/, '');           // Trim trailing hyphens
}
