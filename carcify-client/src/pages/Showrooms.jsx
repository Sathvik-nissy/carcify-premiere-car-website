import { useState, useEffect } from 'react';
import api from '../api/axios';
import ShowroomCard from '../components/showrooms/ShowroomCard';
import LoadingSpinner from '../components/shared/LoadingSpinner';

const Showrooms = () => {
  const [showrooms, setShowrooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/showrooms')
      .then((res) => setShowrooms(res.data))
      .catch((err) => setError(err.response?.data?.message || 'Failed to load showrooms'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="bg-car-gray min-h-screen">
      {/* Header */}
      <div className="bg-white border-b border-car-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-center">
          <p className="text-primary text-sm font-semibold uppercase tracking-wider mb-2">Find Us</p>
          <h1 className="text-3xl font-bold text-car-text">Our Showrooms</h1>
          <p className="text-car-muted mt-2 max-w-md mx-auto">
            Visit any of our premium showrooms across India to experience our cars in person
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {loading ? (
          <LoadingSpinner />
        ) : error ? (
          <p className="text-red-500 text-center py-20">{error}</p>
        ) : (
          <>
            <p className="text-car-muted text-sm mb-6">
              {showrooms.length} showroom{showrooms.length !== 1 ? 's' : ''} across India
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {showrooms.map((s) => <ShowroomCard key={s._id} showroom={s} />)}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Showrooms;
