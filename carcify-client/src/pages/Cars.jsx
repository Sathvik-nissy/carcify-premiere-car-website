/**
 * Cars.jsx — Browsable car catalogue page with sidebar filters and a responsive card grid.
 * Reads filter values from URL search params so links are shareable and the back button works.
 * Fetches /api/cars with brand, fuelType, transmission, priceMin, priceMax query parameters.
 */

import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../api/axios';
import CarCard from '../components/cars/CarCard';
import CarFilters from '../components/cars/CarFilters';
import LoadingSpinner from '../components/shared/LoadingSpinner';

const EMPTY = { brand: '', fuelType: '', transmission: '', priceMin: '', priceMax: '', search: '' };

const Cars = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchInput, setSearchInput] = useState(searchParams.get('search') || '');
  const [filters, setFilters] = useState({
    brand: searchParams.get('brand') || '',
    fuelType: searchParams.get('fuelType') || '',
    transmission: searchParams.get('transmission') || '',
    priceMin: searchParams.get('priceMin') || '',
    priceMax: searchParams.get('priceMax') || '',
    search: searchParams.get('search') || '',
  });

  useEffect(() => {
    const fetchCars = async () => {
      setLoading(true);
      setError('');
      try {
        const params = Object.fromEntries(Object.entries(filters).filter(([, v]) => v !== ''));
        const res = await api.get('/cars', { params });
        setCars(res.data);
        const urlParams = {};
        Object.entries(filters).forEach(([k, v]) => { if (v) urlParams[k] = v; });
        setSearchParams(urlParams, { replace: true });
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load cars');
      } finally {
        setLoading(false);
      }
    };
    fetchCars();
  }, [filters]);

  const handleFilterChange = (f) => setFilters(f);
  const handleReset = () => { setFilters(EMPTY); setSearchInput(''); };
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setFilters((f) => ({ ...f, search: searchInput }));
  };

  const activeCount = Object.values(filters).filter((v) => v !== '').length;

  return (
    <div className="bg-car-gray min-h-screen">
      {/* Page header */}
      <div className="bg-white border-b border-car-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-car-text text-center">Cars</h1>
          <p className="text-car-muted text-center mt-1 mb-6">Browse our collection of premium cars</p>

          {/* Search bar */}
          <form onSubmit={handleSearchSubmit} className="max-w-xl mx-auto flex gap-0">
            <div className="relative flex-1">
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-car-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search for cars..."
                className="w-full pl-12 pr-4 py-3.5 text-sm bg-car-gray border border-car-border rounded-l-xl focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
              />
            </div>
            <button type="submit" className="bg-primary text-white font-semibold px-5 py-3.5 rounded-r-xl hover:bg-primary-light transition-colors text-sm">
              Search
            </button>
          </form>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar */}
          <aside className="w-full lg:w-64 flex-shrink-0">
            <CarFilters filters={filters} onFilterChange={handleFilterChange} onReset={handleReset} />
          </aside>

          {/* Results */}
          <div className="flex-1">
            {/* Result count bar */}
            <div className="flex items-center justify-between mb-5">
              <p className="text-sm text-car-muted">
                {loading ? 'Loading...' : (
                  <>
                    Showing <span className="font-semibold text-car-text">{cars.length}</span> car{cars.length !== 1 ? 's' : ''}
                    {activeCount > 0 && <span className="text-primary ml-1">· {activeCount} filter{activeCount > 1 ? 's' : ''} applied</span>}
                  </>
                )}
              </p>
              {activeCount > 0 && (
                <button onClick={handleReset} className="text-sm text-primary hover:underline font-medium flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  Reset
                </button>
              )}
            </div>

            {loading ? (
              <LoadingSpinner />
            ) : error ? (
              <div className="text-center py-20 text-red-500">{error}</div>
            ) : cars.length === 0 ? (
              <div className="text-center py-20">
                <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-car-muted text-lg mb-2">No cars match your filters</p>
                <button onClick={handleReset} className="btn-sm mt-2">Clear Filters</button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {cars.map((car) => <CarCard key={car._id} car={car} />)}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cars;
