import { useState, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  MapPin,
  Star,
  BadgeCheck,
  TreePine,
  Phone,
  Mail,
  Send,
  PhoneCall,
  Share2,
  CalendarCheck,
  Truck,
  Sprout,
  Droplets,
  Recycle,
  ShieldCheck,
  X,
  ChevronLeft,
  ChevronRight,
  Award,
  Clock,
  Leaf,
  ExternalLink,
  MessageSquare,
  Eye,
  Tag,
  ShoppingBasket,
} from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { farms, products } from '../data/mockData';
import { formatPrice, formatDate } from '../utils/helpers';
import 'leaflet/dist/leaflet.css';

// Fix default leaflet marker icon
import L from 'leaflet';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

export default function FarmProfile() {
  const { id } = useParams();
  const farm = farms.find((f) => String(f.id) === String(id));

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [contactMessage, setContactMessage] = useState('');
  const [contactSent, setContactSent] = useState(false);

  const farmProducts = useMemo(() => {
    if (!farm) return [];
    return products.filter((p) => String(p.farmId) === String(farm.id));
  }, [farm]);

  if (!farm) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <div className="text-center">
          <Leaf className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Farm Not Found</h1>
          <p className="text-gray-500 mb-6">
            The farm you are looking for does not exist or has been removed.
          </p>
          <Link to="/discover" className="btn-primary">
            <ChevronLeft className="w-4 h-4 mr-2" />
            Back to Discover
          </Link>
        </div>
      </div>
    );
  }

  const photos = farm.photos || [farm.image || '/placeholder-farm.jpg'];
  const heroImage = photos[0];
  const thumbnails = photos.slice(1);

  const openLightbox = (index) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => setLightboxOpen(false);

  const nextImage = () => setLightboxIndex((prev) => (prev + 1) % photos.length);
  const prevImage = () => setLightboxIndex((prev) => (prev - 1 + photos.length) % photos.length);

  const handleSendMessage = () => {
    if (!contactMessage.trim()) return;
    setContactSent(true);
    setContactMessage('');
    setTimeout(() => setContactSent(false), 3000);
  };

  const handleShare = async () => {
    const shareData = {
      title: farm.name,
      text: `Check out ${farm.name} on Organic Roots - ${farm.location.address}`,
      url: window.location.href,
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch {
        /* user cancelled */
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;
    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(
          <Star key={i} className="w-4 h-4 fill-harvest-400 text-harvest-400" />
        );
      } else if (i === fullStars && hasHalf) {
        stars.push(
          <Star key={i} className="w-4 h-4 fill-harvest-400/50 text-harvest-400" />
        );
      } else {
        stars.push(<Star key={i} className="w-4 h-4 text-gray-300" />);
      }
    }
    return stars;
  };

  const certifications = farm.certifications || [];
  const practices = farm.practices || {};

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ===== Photo Gallery Header ===== */}
      <section className="relative">
        {/* Hero Image */}
        <div
          className="relative h-[50vh] md:h-[60vh] cursor-pointer group overflow-hidden"
          onClick={() => openLightbox(0)}
        >
          <img
            src={heroImage}
            alt={farm.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
          <div className="absolute bottom-6 left-6 flex items-center gap-2 text-white/80 text-sm bg-black/30 backdrop-blur-sm px-3 py-1.5 rounded-lg">
            <Eye className="w-4 h-4" />
            Click to view larger
          </div>
        </div>

        {/* Thumbnail Row */}
        {thumbnails.length > 0 && (
          <div className="section-padding -mt-12 relative z-10">
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin">
              {thumbnails.map((photo, idx) => (
                <button
                  key={idx}
                  onClick={() => openLightbox(idx + 1)}
                  className="flex-shrink-0 w-24 h-24 md:w-32 md:h-32 rounded-xl overflow-hidden border-2 border-white shadow-lg hover:border-primary-400 transition-all duration-200 hover:scale-105"
                >
                  <img
                    src={photo}
                    alt={`${farm.name} photo ${idx + 2}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Back Button */}
        <Link
          to="/discover"
          className="absolute top-6 left-6 flex items-center gap-1.5 bg-white/90 backdrop-blur-sm text-gray-700 px-4 py-2 rounded-xl shadow-lg hover:bg-white transition-colors text-sm font-medium"
        >
          <ChevronLeft className="w-4 h-4" />
          Back
        </Link>
      </section>

      <div className="section-padding pb-16">
        {/* ===== Farm Info Bar ===== */}
        <section className="mt-8 mb-6">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-3">
                {farm.name}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-sm">
                <span className="flex items-center gap-1.5 text-gray-600">
                  <MapPin className="w-4 h-4 text-primary-600" />
                  {farm.location.address}
                </span>
                <span className="flex items-center gap-1">
                  {renderStars(farm.rating || 0)}
                  <span className="ml-1 font-semibold text-gray-900">
                    {farm.rating || 'N/A'}
                  </span>
                  <span className="text-gray-500">
                    ({farm.reviewCount || 0} reviews)
                  </span>
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-3 mt-3">
                {farm.verified && (
                  <span className="inline-flex items-center gap-1.5 bg-primary-100 text-primary-700 px-3 py-1.5 rounded-full text-sm font-semibold">
                    <BadgeCheck className="w-4 h-4" />
                    Verified Farm
                  </span>
                )}
                {farm.farmVisit && (
                  <span className="inline-flex items-center gap-1.5 bg-harvest-100 text-harvest-700 px-3 py-1.5 rounded-full text-sm font-semibold">
                    <TreePine className="w-4 h-4" />
                    Farm Visit Available
                  </span>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ===== Action Buttons Row ===== */}
        <section className="flex flex-wrap gap-3 mb-10">
          <button
            onClick={() => setContactModalOpen(true)}
            className="btn-primary"
          >
            <Phone className="w-4 h-4 mr-2" />
            Contact Farmer
          </button>
          <button className="btn-secondary">
            <Truck className="w-4 h-4 mr-2" />
            Request Harvest Delivery
          </button>
          {farm.farmVisit && (
            <button className="btn-earth">
              <CalendarCheck className="w-4 h-4 mr-2" />
              Schedule Farm Visit
            </button>
          )}
          <button
            onClick={handleShare}
            className="inline-flex items-center justify-center px-4 py-3 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition-all duration-200"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </section>

        {/* ===== About Section ===== */}
        <section className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100 mb-8">
          <h2 className="text-xl font-display font-bold text-gray-900 mb-4">About the Farm</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            {farm.description || 'No description available.'}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {farm.joinedDate && (
              <div className="flex items-center gap-3 bg-gray-50 rounded-xl p-4">
                <div className="w-10 h-10 bg-earth-100 rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5 text-earth-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wide">Member Since</p>
                  <p className="text-sm font-semibold text-gray-900">{formatDate(farm.joinedDate)}</p>
                </div>
              </div>
            )}
            {farm.owner && (
              <div className="flex items-center gap-3 bg-gray-50 rounded-xl p-4">
                <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                  <Sprout className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wide">Owner</p>
                  <p className="text-sm font-semibold text-gray-900">{farm.owner}</p>
                </div>
              </div>
            )}
            {farm.farmSize && (
              <div className="flex items-center gap-3 bg-gray-50 rounded-xl p-4">
                <div className="w-10 h-10 bg-harvest-100 rounded-lg flex items-center justify-center">
                  <Leaf className="w-5 h-5 text-harvest-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wide">Farm Size</p>
                  <p className="text-sm font-semibold text-gray-900">{farm.farmSize}</p>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ===== Farming Practices (THE USP) ===== */}
        <section className="mb-8">
          <div className="bg-gradient-to-br from-primary-50 via-white to-earth-50 rounded-2xl p-6 md:p-8 shadow-sm border border-primary-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-primary-600 rounded-xl flex items-center justify-center">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-display font-bold text-gray-900">Farming Practices</h2>
                <p className="text-sm text-gray-500">What makes this farm special</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              {/* Soil Practices */}
              <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-earth-100 rounded-lg flex items-center justify-center">
                    <Sprout className="w-5 h-5 text-earth-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900">Soil Practices</h3>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {practices.soil || 'Natural soil enrichment through crop rotation, cover crops, and organic composting. No synthetic fertilizers used.'}
                </p>
              </div>

              {/* Irrigation Method */}
              <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Droplets className="w-5 h-5 text-blue-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900">Irrigation Method</h3>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {practices.irrigation || 'Sustainable drip irrigation and rainwater harvesting systems to minimize water waste.'}
                </p>
              </div>

              {/* Composting Methods */}
              <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-harvest-100 rounded-lg flex items-center justify-center">
                    <Recycle className="w-5 h-5 text-harvest-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900">Composting Methods</h3>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {practices.compost || 'On-farm vermicomposting and green manuring. All farm waste is recycled back into the soil.'}
                </p>
              </div>

              {/* Pesticide Usage */}
              <div className="bg-white rounded-xl p-5 border-2 border-primary-200 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 bg-primary-50 rounded-bl-[3rem]" />
                <div className="flex items-center gap-3 mb-3 relative">
                  <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5 text-primary-600" />
                  </div>
                  <h3 className="font-semibold text-primary-800">Pesticide Usage</h3>
                </div>
                <p className="text-sm font-semibold text-primary-700 leading-relaxed relative">
                  {practices.pesticides || 'None - 100% Chemical Free'}
                </p>
                <span className="inline-block mt-2 bg-primary-100 text-primary-700 text-xs font-bold px-2.5 py-1 rounded-full">
                  Zero Chemicals
                </span>
              </div>
            </div>

            {/* No Chemical Declaration Banner */}
            <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-xl p-5 text-white flex flex-col sm:flex-row items-center gap-4">
              <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                <ShieldCheck className="w-7 h-7 text-white" />
              </div>
              <div className="text-center sm:text-left">
                <h3 className="text-lg font-bold mb-1">No Chemical Declaration</h3>
                <p className="text-primary-100 text-sm">
                  This farm has declared that absolutely no chemical pesticides, synthetic fertilizers,
                  or harmful substances are used in any stage of production. All practices follow
                  organic farming standards.
                </p>
              </div>
              <BadgeCheck className="w-10 h-10 text-primary-200 flex-shrink-0 hidden sm:block" />
            </div>
          </div>
        </section>

        {/* ===== Certifications ===== */}
        {certifications.length > 0 && (
          <section className="mb-8">
            <h2 className="text-xl font-display font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Award className="w-5 h-5 text-harvest-500" />
              Certifications
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {certifications.map((cert, idx) => {
                const certName = typeof cert === 'string' ? cert : (cert.type || cert.name);
                return (
                  <div
                    key={idx}
                    className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-primary-100">
                          <ShieldCheck className="w-5 h-5 text-primary-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{certName}</h3>
                          <p className="text-xs text-gray-500">Certified Organic</p>
                        </div>
                      </div>
                      <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-primary-100 text-primary-700">
                        Valid
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-4">
                      This farm is certified under the {certName} organic certification standard.
                    </p>
                    <button className="w-full flex items-center justify-center gap-2 text-sm font-medium text-primary-600 bg-primary-50 hover:bg-primary-100 rounded-lg py-2 transition-colors">
                      <ExternalLink className="w-3.5 h-3.5" />
                      View Certificate
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* ===== Available Products ===== */}
        <section className="mb-8">
          <h2 className="text-xl font-display font-bold text-gray-900 mb-4 flex items-center gap-2">
            <ShoppingBasket className="w-5 h-5 text-primary-600" />
            Available Products
            {farmProducts.length > 0 && (
              <span className="text-sm font-normal text-gray-500">
                ({farmProducts.length} items)
              </span>
            )}
          </h2>
          {farmProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {farmProducts.map((product) => {
                const isAvailable =
                  product.availability === 'available' ||
                  product.availability === 'in-stock' ||
                  product.inStock !== false;
                return (
                  <div
                    key={product.id}
                    className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden group"
                  >
                    {product.image && (
                      <div className="h-40 overflow-hidden">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    )}
                    <div className="p-4">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="font-semibold text-gray-900 text-sm">{product.name}</h3>
                        <span
                          className={`flex-shrink-0 text-xs font-bold px-2 py-0.5 rounded-full ${
                            isAvailable
                              ? 'bg-primary-100 text-primary-700'
                              : 'bg-red-100 text-red-600'
                          }`}
                        >
                          {isAvailable ? 'Available' : 'Sold Out'}
                        </span>
                      </div>
                      {product.category && (
                        <span className="inline-flex items-center gap-1 text-xs bg-earth-100 text-earth-700 px-2 py-0.5 rounded-full mb-2">
                          <Tag className="w-3 h-3" />
                          {product.category}
                        </span>
                      )}
                      <div className="flex items-end justify-between mt-2">
                        <div>
                          <span className="text-lg font-bold text-gray-900">
                            {formatPrice(product.price)}
                          </span>
                          {product.unit && (
                            <span className="text-xs text-gray-500 ml-1">
                              / {product.unit}
                            </span>
                          )}
                        </div>
                      </div>
                      {product.harvestDate && (
                        <p className="text-xs text-gray-400 mt-2 flex items-center gap-1">
                          <CalendarCheck className="w-3 h-3" />
                          Harvested: {formatDate(product.harvestDate)}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-gray-100 p-8 text-center">
              <ShoppingBasket className="w-10 h-10 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">No products currently listed for this farm.</p>
            </div>
          )}
        </section>

        {/* ===== Location Map ===== */}
        {farm.location?.lat && (
          <section className="mb-8">
            <h2 className="text-xl font-display font-bold text-gray-900 mb-4 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary-600" />
              Farm Location
            </h2>
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
              <div className="h-72 md:h-96">
                <MapContainer
                  center={[farm.location.lat, farm.location.lng]}
                  zoom={13}
                  scrollWheelZoom={false}
                  className="h-full w-full rounded-2xl z-0"
                >
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />
                  <Marker position={[farm.location.lat, farm.location.lng]}>
                    <Popup>
                      <div className="text-center">
                        <p className="font-bold text-gray-900">{farm.name}</p>
                        <p className="text-sm text-gray-500">{farm.location.address}</p>
                      </div>
                    </Popup>
                  </Marker>
                </MapContainer>
              </div>
              <div className="px-5 py-3 bg-gray-50 border-t border-gray-100">
                <p className="text-sm text-gray-500 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-gray-400" />
                  {farm.location.address}
                  <span className="text-gray-300 mx-1">|</span>
                  Coordinates: {farm.location.lat},{' '}
                  {farm.location.lng}
                </p>
              </div>
            </div>
          </section>
        )}
      </div>

      {/* ===== Photo Lightbox Modal ===== */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors z-10"
          >
            <X className="w-8 h-8" />
          </button>

          {photos.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  prevImage();
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white bg-black/30 hover:bg-black/50 rounded-full p-2 transition-colors z-10"
              >
                <ChevronLeft className="w-8 h-8" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  nextImage();
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white bg-black/30 hover:bg-black/50 rounded-full p-2 transition-colors z-10"
              >
                <ChevronRight className="w-8 h-8" />
              </button>
            </>
          )}

          <img
            src={photos[lightboxIndex]}
            alt={`${farm.name} - Photo ${lightboxIndex + 1}`}
            className="max-h-[85vh] max-w-[90vw] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/70 text-sm">
            {lightboxIndex + 1} / {photos.length}
          </div>
        </div>
      )}

      {/* ===== Contact Modal ===== */}
      {contactModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setContactModalOpen(false)}
          />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto animate-fade-in-up">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <div>
                <h3 className="text-lg font-display font-bold text-gray-900">Contact Farmer</h3>
                <p className="text-sm text-gray-500">{farm.name}</p>
              </div>
              <button
                onClick={() => setContactModalOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-5">
              {/* Phone */}
              {farm.phone && (
                <div className="flex items-center gap-3 bg-gray-50 rounded-xl p-4">
                  <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                    <Phone className="w-5 h-5 text-primary-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide">Phone</p>
                    <a
                      href={`tel:${farm.phone}`}
                      className="text-sm font-semibold text-gray-900 hover:text-primary-600 transition-colors"
                    >
                      {farm.phone}
                    </a>
                  </div>
                </div>
              )}

              {/* Email */}
              {farm.email && (
                <div className="flex items-center gap-3 bg-gray-50 rounded-xl p-4">
                  <div className="w-10 h-10 bg-harvest-100 rounded-lg flex items-center justify-center">
                    <Mail className="w-5 h-5 text-harvest-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide">Email</p>
                    <a
                      href={`mailto:${farm.email}`}
                      className="text-sm font-semibold text-gray-900 hover:text-primary-600 transition-colors"
                    >
                      {farm.email}
                    </a>
                  </div>
                </div>
              )}

              {/* In-App Message */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                  <MessageSquare className="w-4 h-4 text-gray-400" />
                  Send a Message
                </label>
                <textarea
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  placeholder="Hi, I am interested in your organic produce..."
                  rows={4}
                  className="input-field resize-none"
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!contactMessage.trim()}
                  className="btn-primary w-full mt-3"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Send Message
                </button>
                {contactSent && (
                  <p className="text-sm text-primary-600 font-medium mt-2 text-center">
                    Message sent successfully!
                  </p>
                )}
              </div>

              {/* Request Callback */}
              <button className="w-full flex items-center justify-center gap-2 bg-earth-50 hover:bg-earth-100 text-earth-700 font-semibold rounded-xl py-3 transition-colors border border-earth-200">
                <PhoneCall className="w-4 h-4" />
                Request Callback
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
