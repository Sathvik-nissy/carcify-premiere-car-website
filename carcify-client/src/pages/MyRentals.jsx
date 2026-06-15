/**
 * MyRentals.jsx — Page showing all rental bookings submitted by the logged-in user.
 * Displays car thumbnail, showroom, dates, total price, daily rate, and rental status.
 * Status tabs allow filtering by pending / confirmed / active / completed / cancelled.
 */

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import LoadingSpinner from '../components/shared/LoadingSpinner';

const STATUS_CONFIG = {
  pending:   { label: 'Pending',   cls: 'bg-amber-50 text-amber-700 border-amber-200',    dot: 'bg-amber-400' },
  confirmed: { label: 'Confirmed', cls: 'bg-blue-50 text-blue-700 border-blue-200',       dot: 'bg-blue-500' },
  active:    { label: 'Active',    cls: 'bg-emerald-50 text-emerald-700 border-emerald-200', dot: 'bg-emerald-500' },
  completed: { label: 'Completed', cls: 'bg-gray-50 text-gray-600 border-gray-200',       dot: 'bg-gray-400' },
  cancelled: { label: 'Cancelled', cls: 'bg-red-50 text-red-600 border-red-200',          dot: 'bg-red-500' },
};

const MyRentals = () => {
  const [rentals, setRentals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [tab, setTab] = useState('all');

  useEffect(() => {
    api.get('/rentals/my-rentals')
      .then((res) => setRentals(res.data))
      .catch((err) => setError(err.response?.data?.message || 'Failed to load rentals'))
      .finally(() => setLoading(false));
  }, []);

  const statuses = ['all', ...Object.keys(STATUS_CONFIG)];
  const filtered = tab === 'all' ? rentals : rentals.filter((r) => r.status === tab);
  const counts = statuses.reduce((acc, t) => ({
    ...acc,
    [t]: t === 'all' ? rentals.length : rentals.filter((r) => r.status === t).length,
  }), {});

  const fmtDate = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

  return (
    <div className="bg-car-gray min-h-screen">
      <div className="bg-white border-b border-car-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-primary text-xs font-bold uppercase tracking-widest mb-1">Account</p>
          <h1 className="text-3xl font-black text-car-text">My Rentals</h1>
          <p className="text-car-muted mt-1 text-sm">Track and manage all your rental bookings</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Status tabs */}
        {!loading && !error && rentals.length > 0 && (
          <div className="flex gap-2 mb-6 flex-wrap">
            {statuses.filter((t) => counts[t] > 0 || t === 'all').map((t) => (
              <button key={t} onClick={() => setTab(t)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-all capitalize flex items-center gap-2 ${
                  tab === t
                    ? 'bg-primary text-white border-primary shadow-sm'
                    : 'bg-white text-car-muted border-car-border hover:border-primary hover:text-primary'
                }`}>
                {t === 'all' ? 'All' : t}
                <span className={`text-xs font-bold px-1.5 py-0.5 rounded-full ${tab === t ? 'bg-white/20 text-white' : 'bg-car-gray text-car-muted'}`}>
                  {counts[t]}
                </span>
              </button>
            ))}
          </div>
        )}

        {loading ? <LoadingSpinner /> : error ? (
          <p className="text-red-500 text-center py-20">{error}</p>
        ) : rentals.length === 0 ? (
          <div className="text-center py-24">
            <div className="w-20 h-20 bg-car-blue-light rounded-full flex items-center justify-center mx-auto mb-5">
              <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 9a2 2 0 10-4 0v5a2 2 0 01-2 2h6m-6-4h4m8 0a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 className="text-xl font-black text-car-text mb-2">No rentals yet</h2>
            <p className="text-car-muted text-sm mb-6 max-w-sm mx-auto">
              Browse our fleet and click "Rent This Car" on any car detail page to book your first rental.
            </p>
            <Link to="/cars" className="btn-primary">Browse Cars</Link>
          </div>
        ) : filtered.length === 0 ? (
          <p className="text-center text-car-muted py-16">No {tab} rentals found.</p>
        ) : (
          <div className="space-y-4">
            {filtered.map((rental) => {
              const s = STATUS_CONFIG[rental.status] || STATUS_CONFIG.pending;
              return (
                <div key={rental._id}
                  className="bg-white rounded-2xl border border-car-border shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 overflow-hidden">
                  <div className={`h-1 w-full ${s.dot}`} />
                  <div className="p-5">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      {/* Car info */}
                      <div className="flex items-center gap-4">
                        {rental.carId?.images?.[0] && (
                          <img src={rental.carId.images[0]} alt=""
                            className="w-20 h-14 rounded-xl object-cover flex-shrink-0 border border-car-border"
                            onError={(e) => { e.target.style.display = 'none'; }} />
                        )}
                        <div>
                          <Link to={`/cars/${rental.carId?._id}`}
                            className="font-black text-car-text hover:text-primary transition-colors text-base">
                            {rental.carId?.brand} {rental.carId?.model}
                          </Link>
                          <p className="text-car-muted text-xs mt-0.5">{rental.carId?.year}</p>
                          <div className="flex items-center gap-1.5 mt-1">
                            <svg className="w-3.5 h-3.5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            </svg>
                            <span className="text-car-muted text-xs">{rental.showroomId?.name} · {rental.showroomId?.city}</span>
                          </div>
                        </div>
                      </div>
                      {/* Status */}
                      <span className={`self-start flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full border ${s.cls}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
                        {s.label}
                      </span>
                    </div>

                    {/* Dates + pricing */}
                    <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {[
                        { label: 'Pickup', value: fmtDate(rental.startDate) },
                        { label: 'Return', value: fmtDate(rental.endDate) },
                        { label: 'Duration', value: `${rental.totalDays} day${rental.totalDays !== 1 ? 's' : ''}` },
                        { label: 'Daily Rate', value: `$${rental.dailyRate?.toLocaleString()}` },
                      ].map(({ label, value }) => (
                        <div key={label} className="bg-car-gray rounded-xl px-3 py-2.5">
                          <p className="text-car-muted text-xs mb-0.5">{label}</p>
                          <p className="font-bold text-car-text text-sm">{value}</p>
                        </div>
                      ))}
                    </div>

                    {/* Footer */}
                    <div className="mt-4 pt-3 border-t border-car-border flex items-center justify-between flex-wrap gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-primary font-black text-base">${rental.totalPrice?.toLocaleString()}</span>
                        <span className="text-car-muted text-xs">total rental cost</span>
                      </div>
                      <span className="text-car-muted text-xs">
                        Booked {new Date(rental.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}
                      </span>
                    </div>

                    {rental.notes && (
                      <div className="mt-3 bg-car-gray rounded-lg px-3 py-2 text-xs text-car-muted italic">"{rental.notes}"</div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyRentals;
