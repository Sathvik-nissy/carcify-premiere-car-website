/**
 * CarDetails.jsx — Full detail page for a single car, loaded by /cars/:id.
 * Shows image gallery, specs grid, CTA buttons (test drive, rent, customize, favorite),
 * and a showroom availability section populated from the inventory API.
 */

import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/axios';
import ShowroomCard from '../components/showrooms/ShowroomCard';
import LoadingSpinner from '../components/shared/LoadingSpinner';
import CustomizationPanel from '../components/customization/CustomizationPanel';
import RentalPanel from '../components/rental/RentalPanel';

/* ── Icon helpers ── */
const SpecIcon = ({ d }) => (
  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d={d} />
  </svg>
);

const SPEC_ICONS = {
  engine: 'M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18',
  horsepower: 'M13 10V3L4 14h7v7l9-11h-7z',
  torque: 'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15',
  speed: 'M13 10V3L4 14h7v7l9-11h-7z',
  topSpeed: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
  mileage: 'M12 19V3M5 12l7-9 7 9',
  seating: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z',
  drive: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
  acceleration: 'M13 10V3L4 14h7v7l9-11h-7z',
};

const TAG_COLORS = {
  Petrol: 'bg-orange-100 text-orange-700',
  Electric: 'bg-green-100 text-green-700',
  Hybrid: 'bg-teal-100 text-teal-700',
  Diesel: 'bg-gray-100 text-gray-700',
  Automatic: 'bg-blue-100 text-blue-700',
  Manual: 'bg-purple-100 text-purple-700',
};

const CarDetails = () => {
  const { id } = useParams();
  const [car, setCar] = useState(null);
  const [inventory, setInventory] = useState([]);
  const [activeImg, setActiveImg] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showCustomize, setShowCustomize] = useState(false);
  const [showRental, setShowRental] = useState(false);
  const [favId, setFavId] = useState(null);
  const [favLoading, setFavLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    Promise.all([api.get(`/cars/${id}`), api.get(`/inventory/car/${id}`)])
      .then(([carRes, invRes]) => { setCar(carRes.data); setInventory(invRes.data); })
      .catch((err) => setError(err.response?.data?.message || 'Failed to load car details'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleFavorite = async () => {
    if (favLoading) return;
    setFavLoading(true);
    try {
      if (favId) {
        await api.delete(`/favorites/${favId}`);
        setFavId(null);
      } else {
        const res = await api.post('/favorites', { carId: id });
        setFavId(res.data._id);
      }
    } catch { /* silent */ } finally { setFavLoading(false); }
  };

  if (loading) return <LoadingSpinner fullScreen />;
  if (error || !car) return (
    <div className="text-center py-20">
      <p className="text-red-500 mb-4">{error || 'Car not found'}</p>
      <Link to="/cars" className="btn-sm">← Back to Cars</Link>
    </div>
  );

  const images = car.images?.length
    ? car.images
    : ['https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&auto=format&fit=crop'];

  const specChips = [
    { icon: SPEC_ICONS.engine, label: 'Engine', value: car.engine },
    { icon: SPEC_ICONS.horsepower, label: 'Horsepower', value: `${car.horsepower} HP` },
    { icon: SPEC_ICONS.torque, label: 'Torque', value: car.specifications?.torque || '—' },
    { icon: SPEC_ICONS.acceleration, label: '0-100 km/h', value: car.specifications?.acceleration || '—' },
    { icon: SPEC_ICONS.topSpeed, label: 'Top Speed', value: car.specifications?.topSpeed || '—' },
    { icon: SPEC_ICONS.mileage, label: 'Fuel Economy', value: car.mileage || '—' },
    { icon: SPEC_ICONS.drive, label: 'Drivetrain', value: car.specifications?.driveType || '—' },
    { icon: SPEC_ICONS.seating, label: 'Seating', value: car.specifications?.seating ? `${car.specifications.seating} passengers` : '—' },
  ];

  return (
    <div className="bg-car-gray min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-car-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 text-sm text-car-muted">
          <Link to="/cars" className="hover:text-primary transition-colors">Cars</Link>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          <span className="text-car-text font-medium">{car.brand} {car.model}</span>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* ── MAIN CARD ── */}
        <div className="card overflow-visible mb-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">

            {/* Image gallery */}
            <div className="p-4 lg:p-6 border-b lg:border-b-0 lg:border-r border-car-border">
              <div className="rounded-xl overflow-hidden h-64 sm:h-80 bg-gray-100 mb-3">
                <img
                  src={images[activeImg]}
                  alt={`${car.brand} ${car.model}`}
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&auto=format&fit=crop'; }}
                />
              </div>
              {images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImg(i)}
                      className={`flex-shrink-0 w-20 h-14 rounded-lg overflow-hidden border-2 transition-all ${
                        activeImg === i ? 'border-primary shadow-sm' : 'border-car-border opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Info panel */}
            <div className="p-6 lg:p-8 flex flex-col">
              <div className="flex items-center gap-2 mb-3">
                <span className="badge bg-primary/10 text-primary border border-primary/20">{car.brand}</span>
                <span className={`badge ${TAG_COLORS[car.fuelType] || 'bg-gray-100 text-gray-700'}`}>{car.fuelType}</span>
                <span className={`badge ${TAG_COLORS[car.transmission] || 'bg-gray-100 text-gray-700'}`}>{car.transmission}</span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-bold text-car-text mb-1">{car.brand} {car.model}</h1>
              <p className="text-car-muted text-sm mb-4">{car.year} Model Year</p>

              <div className="mb-4">
                <p className="text-3xl font-bold text-primary">${car.price.toLocaleString()}</p>
                <p className="text-xs text-car-muted mt-0.5">Starting MSRP</p>
              </div>

              <p className="text-sm text-car-muted leading-relaxed mb-5 border-t border-car-border pt-4">
                <span className="font-semibold text-car-text block mb-1">About This Vehicle</span>
                {car.description}
              </p>

              {/* Color options */}
              {car.colorOptions?.length > 0 && (
                <div className="mb-5">
                  <p className="text-xs font-semibold text-car-muted uppercase tracking-wider mb-2">Available Colors</p>
                  <div className="flex flex-wrap gap-1.5">
                    {car.colorOptions.map((c) => (
                      <span key={c} className="text-xs bg-car-gray border border-car-border text-car-muted px-2.5 py-1 rounded-full">{c}</span>
                    ))}
                  </div>
                </div>
              )}

              {/* CTA buttons */}
              <div className="mt-auto flex flex-col gap-3 pt-4 border-t border-car-border">
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => setShowCustomize(true)}
                    className="btn-primary flex items-center justify-center gap-2 flex-1"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                    </svg>
                    Schedule Test Drive
                  </button>
                  <button
                    onClick={() => setShowRental(true)}
                    className="flex items-center justify-center gap-2 flex-1 px-4 py-3 rounded-lg border-2 border-emerald-500 bg-emerald-50 text-emerald-700 font-semibold text-sm hover:bg-emerald-100 transition-all"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 9a2 2 0 10-4 0v5a2 2 0 01-2 2h6m-6-4h4m8 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Rent This Car
                  </button>
                </div>
                <div className="flex gap-3">
                  <Link
                    to="/showrooms"
                    className="btn-outline flex items-center justify-center gap-2 flex-1"
                  >
                    Contact Dealer
                  </Link>
                  <button
                    onClick={handleFavorite}
                    disabled={favLoading}
                    className={`flex items-center justify-center gap-2 px-4 py-3 rounded-lg border-2 font-semibold text-sm transition-all ${
                      favId ? 'border-red-400 bg-red-50 text-red-500' : 'border-car-border text-car-muted hover:border-primary hover:text-primary'
                    }`}
                  >
                    <svg className={`w-4 h-4 ${favId ? 'fill-red-400 text-red-400' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                    {favId ? 'Saved' : 'Save'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── SPECS GRID ── */}
        <div className="card p-6 mb-6">
          <h2 className="text-lg font-bold text-car-text mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            Special Features &amp; Specifications
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {specChips.map(({ icon, label, value }) => (
              <div key={label} className="spec-chip text-center">
                <SpecIcon d={icon} />
                <span className="text-xs text-car-muted font-medium">{label}</span>
                <span className="text-sm font-bold text-car-text">{value}</span>
              </div>
            ))}
          </div>

          {/* Extended specs table */}
          {car.specifications && Object.keys(car.specifications).length > 0 && (
            <div className="mt-5 border-t border-car-border pt-4">
              <h3 className="text-sm font-bold text-car-text mb-3">Full Specifications</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-0 rounded-xl overflow-hidden border border-car-border">
                {Object.entries(car.specifications)
                  .filter(([, v]) => v !== null && v !== undefined)
                  .map(([key, value], i) => (
                    <div
                      key={key}
                      className={`flex justify-between px-4 py-2.5 text-sm ${i % 2 === 0 ? 'bg-white' : 'bg-car-gray'}`}
                    >
                      <span className="text-car-muted capitalize">{key.replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase())}</span>
                      <span className="font-semibold text-car-text text-right ml-4">{String(value)}</span>
                    </div>
                  ))}
              </div>
            </div>
          )}
        </div>

        {/* ── SHOWROOM AVAILABILITY ── */}
        <div className="card p-6">
          <h2 className="text-lg font-bold text-car-text mb-1 flex items-center gap-2">
            <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Available at Showrooms
          </h2>
          <p className="text-car-muted text-sm mb-5">
            {inventory.length > 0
              ? `This car is available at ${inventory.length} showroom${inventory.length !== 1 ? 's' : ''}`
              : 'Not currently listed at any showroom'}
          </p>

          {inventory.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {inventory.map((inv) => (
                <ShowroomCard
                  key={inv._id}
                  showroom={inv.showroomId}
                  stock={inv.stock}
                  available={inv.available}
                  compact
                />
              ))}
            </div>
          ) : (
            <div className="bg-car-gray rounded-xl p-8 text-center border border-car-border">
              <p className="text-car-muted text-sm">Not available at any showroom currently.</p>
              <Link to="/showrooms" className="text-primary text-sm font-medium hover:underline mt-2 inline-block">
                Browse all showrooms →
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Customization Panel */}
      {showCustomize && <CustomizationPanel car={car} onClose={() => setShowCustomize(false)} />}

      {/* Rental Panel */}
      {showRental && <RentalPanel car={car} onClose={() => setShowRental(false)} />}
    </div>
  );
};

export default CarDetails;
