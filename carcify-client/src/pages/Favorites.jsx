import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import CarCard from '../components/cars/CarCard';
import LoadingSpinner from '../components/shared/LoadingSpinner';

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/favorites')
      .then((res) => setFavorites(res.data))
      .catch((err) => setError(err.response?.data?.message || 'Failed to load favorites'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="bg-car-gray min-h-screen">
      <div className="bg-white border-b border-car-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-car-text">My Favorites</h1>
          <p className="text-car-muted mt-1">
            {!loading && `${favorites.length} saved car${favorites.length !== 1 ? 's' : ''}`}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading ? (
          <LoadingSpinner />
        ) : error ? (
          <p className="text-red-500 text-center py-20">{error}</p>
        ) : favorites.length === 0 ? (
          <div className="text-center py-24">
            <div className="w-20 h-20 bg-car-blue-light rounded-full flex items-center justify-center mx-auto mb-5">
              <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <h2 className="text-xl font-bold text-car-text mb-2">No favorites yet</h2>
            <p className="text-car-muted text-sm mb-6 max-w-sm mx-auto">
              Browse our premium collection and tap the heart icon on any car to save it here
            </p>
            <Link to="/cars" className="btn-primary">Browse Cars</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {favorites.map((fav) => (
              <CarCard key={fav._id} car={fav.carId} favoriteId={fav._id} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Favorites;
