/**
 * CarCard.jsx — Premium car listing card with taller image, brand tag, heart toggle,
 * price as the visual hero, fuel/HP badges, and a strong "View Details" CTA.
 * Handles favorite add/remove via API calls internally with optimistic UI state.
 */

import { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';

const FUEL_BADGE = {
  Petrol:   'bg-orange-50 text-orange-600 border-orange-200',
  Electric: 'bg-emerald-50 text-emerald-600 border-emerald-200',
  Hybrid:   'bg-teal-50 text-teal-600 border-teal-200',
  Diesel:   'bg-slate-50 text-slate-600 border-slate-200',
};

const CarCard = ({ car, favoriteId: initialFavId = null }) => {
  const [favId, setFavId] = useState(initialFavId);
  const [toggling, setToggling] = useState(false);

  const handleFavorite = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (toggling) return;
    setToggling(true);
    try {
      if (favId) {
        await api.delete(`/favorites/${favId}`);
        setFavId(null);
      } else {
        const res = await api.post('/favorites', { carId: car._id });
        setFavId(res.data._id);
      }
    } catch { /* silent fail */ } finally {
      setToggling(false);
    }
  };

  return (
    <Link to={`/cars/${car._id}`}
      className="bg-white rounded-2xl border border-car-border shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col overflow-hidden group">

      {/* Image — taller for premium feel */}
      <div className="relative h-56 bg-gray-100 overflow-hidden flex-shrink-0">
        <img
          src={car.images?.[0] || 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&auto=format&fit=crop'}
          alt={`${car.brand} ${car.model}`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&auto=format&fit=crop'; }}
        />
        {/* Dark gradient at bottom */}
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/60 to-transparent" />

        {/* Brand chip */}
        <div className="absolute top-3 left-3">
          <span className="bg-primary text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
            {car.brand}
          </span>
        </div>

        {/* Favorite button */}
        <button onClick={handleFavorite} disabled={toggling}
          className={`absolute top-3 right-3 w-9 h-9 flex items-center justify-center rounded-full shadow-md transition-all ${
            favId ? 'bg-red-500' : 'bg-white/90 hover:bg-white'
          }`}>
          <svg className={`w-4 h-4 ${favId ? 'text-white fill-white' : 'text-gray-400'}`}
            xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>

        {/* Year on image */}
        <span className="absolute bottom-3 left-3 text-white/90 text-xs font-medium">{car.year}</span>
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col flex-1">
        {/* Name + Price */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex-1 min-w-0">
            <h3 className="font-black text-car-text text-base leading-tight truncate">{car.model}</h3>
            <p className="text-car-muted text-xs mt-0.5">{car.engine}</p>
          </div>
          <div className="text-right flex-shrink-0">
            <p className="text-primary font-black text-lg">${car.price.toLocaleString()}</p>
            <p className="text-car-muted text-xs">MSRP</p>
          </div>
        </div>

        {/* Badges — just fuel + HP, keep it clean */}
        <div className="flex gap-2 mb-4">
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-lg border ${FUEL_BADGE[car.fuelType] || 'bg-gray-50 text-gray-600 border-gray-200'}`}>
            {car.fuelType}
          </span>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-lg border bg-purple-50 text-purple-600 border-purple-200">
            {car.horsepower} HP
          </span>
        </div>

        {/* Strong CTA */}
        <div className="mt-auto">
          <div className="w-full bg-primary text-white text-sm font-bold py-2.5 rounded-xl flex items-center justify-center gap-2 group-hover:bg-primary-light transition-colors">
            View Details
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default CarCard;
