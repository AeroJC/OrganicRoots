import { useState, useMemo, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  MapPin,
  Star,
  CheckCircle,
  X,
  ChevronDown,
  List,
  Map as MapIcon,
  ArrowUpDown,
  Phone,
  Mail,
  TreePalm,
  SlidersHorizontal,
  Leaf,
} from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { farms, categories, distanceOptions, ratingOptions } from '../data/mockData';

// ---------------------------------------------------------------------------
// Fix Leaflet default marker icon paths (broken by bundlers)
// ---------------------------------------------------------------------------
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

// Custom green marker for verified farms
const verifiedIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const defaultIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------
const HYDERABAD_CENTER = [17.385, 78.4867];

const SORT_OPTIONS = [
  { label: 'Nearest', value: 'nearest' },
  { label: 'Rating', value: 'rating' },
  { label: 'Newest', value: 'newest' },
];

// ---------------------------------------------------------------------------
// Helper: render star rating
// ---------------------------------------------------------------------------
function StarRating({ rating, size = 'w-4 h-4' }) {
  const full = Math.floor(rating);
  const hasHalf = rating - full >= 0.3;
  const empty = 5 - full - (hasHalf ? 1 : 0);

  return (
    <span className="inline-flex items-center gap-0.5">
      {Array.from({ length: full }).map((_, i) => (
        <Star key={`f-${i}`} className={`${size} fill-harvest-400 text-harvest-400`} />
      ))}
      {hasHalf && (
        <span className="relative">
          <Star className={`${size} text-gray-200`} />
          <span className="absolute inset-0 overflow-hidden w-1/2">
            <Star className={`${size} fill-harvest-400 text-harvest-400`} />
          </span>
        </span>
      )}
      {Array.from({ length: empty }).map((_, i) => (
        <Star key={`e-${i}`} className={`${size} text-gray-200`} />
      ))}
    </span>
  );
}

// ---------------------------------------------------------------------------
// Farm Card Component
// ---------------------------------------------------------------------------
function FarmCard({ farm }) {
  return (
    <div className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:border-primary-100 transition-all duration-300 overflow-hidden">
      <div className="flex flex-col sm:flex-row">
        {/* Image */}
        <div className="relative sm:w-56 lg:w-64 flex-shrink-0">
          <img
            src={farm.image}
            alt={farm.name}
            className="w-full h-48 sm:h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          {farm.farmVisit && (
            <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 bg-primary-600 text-white text-xs font-semibold rounded-lg shadow-md">
              <TreePalm className="w-3 h-3" />
              Farm Visit Available
            </span>
          )}
          {farm.verified && (
            <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2 py-1 bg-white/90 backdrop-blur-sm text-primary-700 text-xs font-semibold rounded-lg shadow-sm">
              <CheckCircle className="w-3.5 h-3.5 fill-primary-500 text-white" />
              Verified
            </span>
          )}
        </div>

        {/* Details */}
        <div className="flex-1 p-4 sm:p-5 flex flex-col justify-between min-w-0">
          <div>
            {/* Title row */}
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-lg font-bold text-gray-900 group-hover:text-primary-700 transition-colors truncate">
                {farm.name}
              </h3>
              <div className="flex items-center gap-1 flex-shrink-0">
                <Star className="w-4 h-4 fill-harvest-400 text-harvest-400" />
                <span className="text-sm font-semibold text-gray-900">{farm.rating}</span>
                <span className="text-xs text-gray-400">({farm.reviewCount})</span>
              </div>
            </div>

            {/* Location & distance */}
            <div className="flex items-center gap-3 mt-1.5 text-sm text-gray-500">
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-earth-500" />
                {farm.location.district}, {farm.location.state}
              </span>
              <span className="text-earth-600 font-medium">~{farm.distance} km away</span>
            </div>

            {/* Description */}
            <p className="mt-2 text-sm text-gray-500 line-clamp-2 leading-relaxed">
              {farm.description}
            </p>

            {/* Crops */}
            <div className="flex flex-wrap gap-1.5 mt-3">
              {farm.crops.slice(0, 4).map((crop) => (
                <span
                  key={crop}
                  className="inline-flex items-center px-2.5 py-0.5 bg-primary-50 text-primary-700 text-xs font-medium rounded-full border border-primary-100"
                >
                  {crop}
                </span>
              ))}
              {farm.crops.length > 4 && (
                <span className="inline-flex items-center px-2.5 py-0.5 bg-gray-50 text-gray-500 text-xs font-medium rounded-full">
                  +{farm.crops.length - 4} more
                </span>
              )}
            </div>
          </div>

          {/* Footer actions */}
          <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
            {/* Quick contact */}
            <div className="flex items-center gap-2">
              <a
                href={`tel:${farm.phone}`}
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-gray-50 text-gray-500 hover:bg-primary-50 hover:text-primary-600 transition-colors"
                aria-label={`Call ${farm.name}`}
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${farm.email}`}
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-gray-50 text-gray-500 hover:bg-primary-50 hover:text-primary-600 transition-colors"
                aria-label={`Email ${farm.name}`}
              >
                <Mail className="w-4 h-4" />
              </a>
              {/* Certifications */}
              <div className="hidden sm:flex items-center gap-1 ml-2">
                {farm.certifications.slice(0, 2).map((cert) => (
                  <span
                    key={cert}
                    className="inline-flex items-center px-2 py-0.5 bg-harvest-50 text-harvest-700 text-[10px] font-semibold rounded-md border border-harvest-100"
                  >
                    {cert}
                  </span>
                ))}
              </div>
            </div>

            {/* View button */}
            <Link
              to={`/farm/${farm.id}`}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-primary-600 text-white text-sm font-semibold rounded-xl hover:bg-primary-700 active:bg-primary-800 transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5"
            >
              View Farm
              <span className="text-xs">&#8594;</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Map Component
// ---------------------------------------------------------------------------
function FarmMap({ filteredFarms }) {
  return (
    <MapContainer
      center={HYDERABAD_CENTER}
      zoom={9}
      scrollWheelZoom={true}
      className="w-full h-full min-h-[400px] rounded-2xl z-0"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {filteredFarms.map((farm) => (
        <Marker
          key={farm.id}
          position={[farm.location.lat, farm.location.lng]}
          icon={farm.verified ? verifiedIcon : defaultIcon}
        >
          <Popup>
            <div className="min-w-[200px]">
              <h4 className="font-bold text-gray-900 text-sm">{farm.name}</h4>
              <div className="flex items-center gap-1 mt-1">
                <Star className="w-3 h-3 fill-harvest-400 text-harvest-400" />
                <span className="text-xs font-semibold text-gray-700">{farm.rating}</span>
                <span className="text-xs text-gray-400">({farm.reviewCount} reviews)</span>
              </div>
              <div className="flex flex-wrap gap-1 mt-2">
                {farm.crops.slice(0, 3).map((crop) => (
                  <span
                    key={crop}
                    className="text-[10px] px-1.5 py-0.5 bg-green-50 text-green-700 rounded-full font-medium"
                  >
                    {crop}
                  </span>
                ))}
              </div>
              <Link
                to={`/farm/${farm.id}`}
                className="inline-block mt-2 text-xs font-semibold text-primary-600 hover:text-primary-800"
              >
                View Profile &#8594;
              </Link>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}

// ---------------------------------------------------------------------------
// Filter Dropdown Component
// ---------------------------------------------------------------------------
function FilterDropdown({ label, value, options, onChange, icon: Icon }) {
  return (
    <div className="relative">
      <div className="flex items-center">
        {Icon && <Icon className="absolute left-3 w-4 h-4 text-gray-400 pointer-events-none" />}
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`appearance-none w-full rounded-xl border border-gray-200 bg-white text-sm text-gray-700 font-medium
                      focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500
                      transition-all cursor-pointer pr-9 ${Icon ? 'pl-9 py-2.5' : 'pl-4 py-2.5'}`}
        >
          <option value="">{label}</option>
          {options.map((opt) => (
            <option key={opt.value ?? opt} value={opt.value ?? opt}>
              {opt.label ?? opt}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-3 w-4 h-4 text-gray-400 pointer-events-none" />
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Active Filter Chip
// ---------------------------------------------------------------------------
function FilterChip({ label, onRemove }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary-50 text-primary-700 text-sm font-medium rounded-full border border-primary-100 group">
      {label}
      <button
        onClick={onRemove}
        className="inline-flex items-center justify-center w-4 h-4 rounded-full hover:bg-primary-200 transition-colors"
        aria-label={`Remove filter: ${label}`}
      >
        <X className="w-3 h-3" />
      </button>
    </span>
  );
}

// ---------------------------------------------------------------------------
// Main Discover Page
// ---------------------------------------------------------------------------
export default function Discover() {
  // State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedDistance, setSelectedDistance] = useState('');
  const [selectedRating, setSelectedRating] = useState('');
  const [sortBy, setSortBy] = useState('nearest');
  const [viewMode, setViewMode] = useState('split'); // 'split', 'list', 'map'
  const [mobileTab, setMobileTab] = useState('list'); // for mobile: 'list' | 'map'
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // -----------------------------------------------------------------------
  // Filtering logic
  // -----------------------------------------------------------------------
  const filteredFarms = useMemo(() => {
    let results = [...farms];

    // Search by name, location, or crop
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      results = results.filter(
        (farm) =>
          farm.name.toLowerCase().includes(q) ||
          farm.location.district.toLowerCase().includes(q) ||
          farm.location.state.toLowerCase().includes(q) ||
          farm.owner.toLowerCase().includes(q) ||
          farm.crops.some((crop) => crop.toLowerCase().includes(q))
      );
    }

    // Category filter
    if (selectedCategory) {
      results = results.filter((farm) =>
        farm.categories.some((cat) => cat.toLowerCase() === selectedCategory.toLowerCase())
      );
    }

    // Distance filter
    if (selectedDistance) {
      const maxDist = Number(selectedDistance);
      results = results.filter((farm) => farm.distance <= maxDist);
    }

    // Rating filter
    if (selectedRating) {
      const minRating = Number(selectedRating);
      results = results.filter((farm) => farm.rating >= minRating);
    }

    // Sorting
    switch (sortBy) {
      case 'nearest':
        results.sort((a, b) => a.distance - b.distance);
        break;
      case 'rating':
        results.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        results.sort((a, b) => new Date(b.joinedDate) - new Date(a.joinedDate));
        break;
      default:
        break;
    }

    return results;
  }, [searchQuery, selectedCategory, selectedDistance, selectedRating, sortBy]);

  // -----------------------------------------------------------------------
  // Active filters for chip display
  // -----------------------------------------------------------------------
  const activeFilters = useMemo(() => {
    const filters = [];
    if (selectedCategory) {
      filters.push({
        key: 'category',
        label: selectedCategory,
        clear: () => setSelectedCategory(''),
      });
    }
    if (selectedDistance) {
      const opt = distanceOptions.find((d) => String(d.value) === String(selectedDistance));
      filters.push({
        key: 'distance',
        label: opt?.label || `${selectedDistance} km`,
        clear: () => setSelectedDistance(''),
      });
    }
    if (selectedRating) {
      const opt = ratingOptions.find((r) => String(r.value) === String(selectedRating));
      filters.push({
        key: 'rating',
        label: opt?.label || `${selectedRating}+ Stars`,
        clear: () => setSelectedRating(''),
      });
    }
    return filters;
  }, [selectedCategory, selectedDistance, selectedRating]);

  const clearAllFilters = useCallback(() => {
    setSearchQuery('');
    setSelectedCategory('');
    setSelectedDistance('');
    setSelectedRating('');
  }, []);

  const hasActiveFilters = activeFilters.length > 0 || searchQuery.trim();

  return (
    <div className="min-h-screen bg-gray-50/50">
      {/* ================================================================= */}
      {/* SEARCH HEADER - sticky below navbar                               */}
      {/* ================================================================= */}
      <div className="sticky top-18 z-30 bg-white/95 backdrop-blur-lg border-b border-gray-100 shadow-sm">
        <div className="section-padding py-4">
          {/* Row 1: Search + View Toggle */}
          <div className="flex items-center gap-3">
            {/* Search input */}
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search farms, crops, or locations..."
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 bg-gray-50/50 text-gray-900
                           placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20
                           focus:border-primary-500 transition-all text-sm"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 rounded-full hover:bg-gray-200 transition-colors"
                >
                  <X className="w-4 h-4 text-gray-400" />
                </button>
              )}
            </div>

            {/* Mobile filter toggle */}
            <button
              onClick={() => setShowMobileFilters(!showMobileFilters)}
              className="lg:hidden inline-flex items-center gap-1.5 px-3 py-3 rounded-xl border border-gray-200 bg-white text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span className="hidden sm:inline">Filters</span>
              {activeFilters.length > 0 && (
                <span className="inline-flex items-center justify-center w-5 h-5 bg-primary-600 text-white text-[10px] font-bold rounded-full">
                  {activeFilters.length}
                </span>
              )}
            </button>

            {/* Desktop view toggle */}
            <div className="hidden lg:flex items-center bg-gray-100 rounded-xl p-1">
              <button
                onClick={() => setViewMode('list')}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  viewMode === 'list'
                    ? 'bg-white text-primary-700 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <List className="w-4 h-4" />
                List
              </button>
              <button
                onClick={() => setViewMode('split')}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  viewMode === 'split'
                    ? 'bg-white text-primary-700 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <MapIcon className="w-4 h-4" />
                Split
              </button>
              <button
                onClick={() => setViewMode('map')}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  viewMode === 'map'
                    ? 'bg-white text-primary-700 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <MapPin className="w-4 h-4" />
                Map
              </button>
            </div>
          </div>

          {/* Row 2: Filters (desktop always visible, mobile toggled) */}
          <div className={`mt-3 ${showMobileFilters ? 'block' : 'hidden'} lg:block`}>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <div className="grid grid-cols-2 sm:flex gap-2 w-full sm:w-auto">
                <FilterDropdown
                  label="Category"
                  value={selectedCategory}
                  options={categories.map((c) => ({ label: c, value: c }))}
                  onChange={setSelectedCategory}
                  icon={Leaf}
                />
                <FilterDropdown
                  label="Distance"
                  value={selectedDistance}
                  options={distanceOptions}
                  onChange={setSelectedDistance}
                  icon={MapPin}
                />
                <FilterDropdown
                  label="Rating"
                  value={selectedRating}
                  options={ratingOptions}
                  onChange={setSelectedRating}
                  icon={Star}
                />
                <FilterDropdown
                  label="Sort by"
                  value={sortBy}
                  options={SORT_OPTIONS}
                  onChange={setSortBy}
                  icon={ArrowUpDown}
                />
              </div>

              {hasActiveFilters && (
                <button
                  onClick={clearAllFilters}
                  className="text-sm text-primary-600 hover:text-primary-800 font-medium whitespace-nowrap transition-colors"
                >
                  Clear all
                </button>
              )}
            </div>
          </div>

          {/* Active filter chips */}
          {activeFilters.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 mt-3">
              {activeFilters.map((filter) => (
                <FilterChip
                  key={filter.key}
                  label={filter.label}
                  onRemove={filter.clear}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ================================================================= */}
      {/* RESULTS BAR                                                       */}
      {/* ================================================================= */}
      <div className="section-padding py-4">
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-600">
            Showing{' '}
            <span className="font-semibold text-gray-900">{filteredFarms.length}</span>{' '}
            {filteredFarms.length === 1 ? 'farm' : 'farms'} near Hyderabad
          </p>

          {/* Mobile list/map tabs */}
          <div className="flex lg:hidden items-center bg-gray-100 rounded-xl p-1">
            <button
              onClick={() => setMobileTab('list')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                mobileTab === 'list'
                  ? 'bg-white text-primary-700 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <List className="w-4 h-4" />
              List
            </button>
            <button
              onClick={() => setMobileTab('map')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                mobileTab === 'map'
                  ? 'bg-white text-primary-700 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <MapPin className="w-4 h-4" />
              Map
            </button>
          </div>
        </div>
      </div>

      {/* ================================================================= */}
      {/* MAIN CONTENT - Split / List / Map                                 */}
      {/* ================================================================= */}
      <div className="section-padding pb-12">
        {/* -------------------------------------------------------------- */}
        {/* DESKTOP layout                                                  */}
        {/* -------------------------------------------------------------- */}
        <div className="hidden lg:block">
          {viewMode === 'split' && (
            <div className="flex gap-6">
              {/* Farm list (60%) */}
              <div className="w-[60%] space-y-4 max-h-[calc(100vh-220px)] overflow-y-auto pr-2 scrollbar-thin">
                {filteredFarms.length > 0 ? (
                  filteredFarms.map((farm) => <FarmCard key={farm.id} farm={farm} />)
                ) : (
                  <EmptyState onClear={clearAllFilters} />
                )}
              </div>

              {/* Map (40%) - sticky */}
              <div className="w-[40%] sticky top-[200px] h-[calc(100vh-220px)] rounded-2xl overflow-hidden border border-gray-200 shadow-sm">
                <FarmMap filteredFarms={filteredFarms} />
              </div>
            </div>
          )}

          {viewMode === 'list' && (
            <div className="max-w-4xl mx-auto space-y-4">
              {filteredFarms.length > 0 ? (
                filteredFarms.map((farm) => <FarmCard key={farm.id} farm={farm} />)
              ) : (
                <EmptyState onClear={clearAllFilters} />
              )}
            </div>
          )}

          {viewMode === 'map' && (
            <div className="h-[calc(100vh-220px)] rounded-2xl overflow-hidden border border-gray-200 shadow-sm">
              <FarmMap filteredFarms={filteredFarms} />
            </div>
          )}
        </div>

        {/* -------------------------------------------------------------- */}
        {/* MOBILE / TABLET layout                                          */}
        {/* -------------------------------------------------------------- */}
        <div className="lg:hidden">
          {mobileTab === 'list' && (
            <div className="space-y-4">
              {filteredFarms.length > 0 ? (
                filteredFarms.map((farm) => <FarmCard key={farm.id} farm={farm} />)
              ) : (
                <EmptyState onClear={clearAllFilters} />
              )}
            </div>
          )}

          {mobileTab === 'map' && (
            <div className="h-[calc(100vh-280px)] rounded-2xl overflow-hidden border border-gray-200 shadow-sm">
              <FarmMap filteredFarms={filteredFarms} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Empty State
// ---------------------------------------------------------------------------
function EmptyState({ onClear }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="w-20 h-20 bg-primary-50 rounded-full flex items-center justify-center mb-6">
        <Search className="w-8 h-8 text-primary-400" />
      </div>
      <h3 className="text-xl font-bold text-gray-900">No farms found</h3>
      <p className="mt-2 text-gray-500 max-w-sm text-sm leading-relaxed">
        Try adjusting your search or filters to discover organic farms in your area.
      </p>
      <button
        onClick={onClear}
        className="mt-6 btn-primary text-sm !px-6 !py-2.5"
      >
        Clear All Filters
      </button>
    </div>
  );
}
