/**
 * ShowroomCard.jsx — Showroom display card with two modes:
 *   compact (used in CarDetails availability list) — inline row with stock badge and actions.
 *   full (used in Showrooms page) — rich card with city photo, address, phone, email, map link, and status dot.
 */

import AvailabilityBadge from './AvailabilityBadge';

// City photo backgrounds using Unsplash (no API key needed)
const CITY_IMAGES = {
  Mumbai:      'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=600&auto=format&fit=crop',
  'New Delhi': 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=600&auto=format&fit=crop',
  Bangalore:   'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=600&auto=format&fit=crop',
  Hyderabad:   'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=600&auto=format&fit=crop',
  Chennai:     'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=600&auto=format&fit=crop',
  Pune:        'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&auto=format&fit=crop',
};

const ShowroomCard = ({ showroom, inventory, compact = false }) => {
  const mapsUrl = `https://maps.google.com/?q=${showroom.coordinates?.lat},${showroom.coordinates?.lng}`;
  const cityImg = CITY_IMAGES[showroom.city] || CITY_IMAGES['Mumbai'];

  if (compact) {
    return (
      <div className="flex items-center justify-between bg-car-gray border border-car-border rounded-xl p-4 gap-4 hover:border-primary/40 transition-colors">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl overflow-hidden flex-shrink-0 border border-car-border">
            <img src={cityImg} alt={showroom.city} className="w-full h-full object-cover" />
          </div>
          <div className="min-w-0">
            <p className="font-bold text-car-text text-sm truncate">{showroom.name}</p>
            <p className="text-car-muted text-xs">{showroom.city}, {showroom.state}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          {inventory && <AvailabilityBadge stock={inventory.stock} available={inventory.available} />}
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-sm text-xs">Map</a>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-car-border shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden group">
      {/* City photo header */}
      <div className="relative h-40 overflow-hidden">
        <img src={cityImg} alt={showroom.city}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&auto=format&fit=crop'; }} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
        {/* Live status dot */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-black/40 backdrop-blur-sm border border-white/20 rounded-full px-3 py-1">
          <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
          <span className="text-white text-xs font-semibold">Open</span>
        </div>
        <div className="absolute bottom-3 left-4">
          <p className="text-white font-black text-lg leading-tight">{showroom.city}</p>
          <p className="text-white/70 text-xs">{showroom.state}</p>
        </div>
      </div>

      {/* Body */}
      <div className="p-5">
        <h3 className="font-black text-car-text text-base mb-3 leading-tight">{showroom.name}</h3>

        <div className="space-y-2 mb-4">
          <div className="flex items-start gap-2.5 text-xs text-car-muted">
            <svg className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            </svg>
            <span>{showroom.address}</span>
          </div>
          <div className="flex items-center gap-2.5 text-xs text-car-muted">
            <svg className="w-4 h-4 text-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <span>{showroom.phone}</span>
          </div>
          <div className="flex items-center gap-2.5 text-xs text-car-muted">
            <svg className="w-4 h-4 text-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <span>{showroom.email}</span>
          </div>
        </div>

        <a href={mapsUrl} target="_blank" rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full py-2.5 bg-primary text-white text-sm font-bold rounded-xl hover:bg-primary-light transition-colors">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          </svg>
          View on Google Maps
        </a>
      </div>
    </div>
  );
};

export default ShowroomCard;
