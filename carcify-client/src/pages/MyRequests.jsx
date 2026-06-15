/**
 * MyRequests.jsx — Page displaying the logged-in user's car customization requests.
 * Groups requests by status (Pending / Approved / Rejected) using tab filters.
 * Each card shows car thumbnail, showroom, option chips, price add, and timeline date.
 */

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import LoadingSpinner from '../components/shared/LoadingSpinner';

const STATUS_CONFIG = {
  pending:  { label: 'Pending',  cls: 'bg-amber-50 text-amber-700 border-amber-200',    dot: 'bg-amber-400' },
  approved: { label: 'Approved', cls: 'bg-emerald-50 text-emerald-700 border-emerald-200', dot: 'bg-emerald-500' },
  rejected: { label: 'Rejected', cls: 'bg-red-50 text-red-600 border-red-200',          dot: 'bg-red-500' },
};

const TABS = ['all', 'pending', 'approved', 'rejected'];

const MyRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [tab, setTab] = useState('all');

  useEffect(() => {
    api.get('/customizations/my-requests')
      .then((res) => setRequests(res.data))
      .catch((err) => setError(err.response?.data?.message || 'Failed to load requests'))
      .finally(() => setLoading(false));
  }, []);

  const filtered = tab === 'all' ? requests : requests.filter((r) => r.status === tab);
  const counts = TABS.reduce((acc, t) => ({
    ...acc,
    [t]: t === 'all' ? requests.length : requests.filter((r) => r.status === t).length,
  }), {});

  return (
    <div className="bg-car-gray min-h-screen">
      {/* Header */}
      <div className="bg-white border-b border-car-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-primary text-xs font-bold uppercase tracking-widest mb-1">Account</p>
          <h1 className="text-3xl font-black text-car-text">My Customization Requests</h1>
          <p className="text-car-muted mt-1 text-sm">Track the status of your submitted customization orders</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Status tabs */}
        {!loading && !error && requests.length > 0 && (
          <div className="flex gap-2 mb-6 flex-wrap">
            {TABS.map((t) => (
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

        {loading ? (
          <LoadingSpinner />
        ) : error ? (
          <p className="text-red-500 text-center py-20">{error}</p>
        ) : requests.length === 0 ? (
          <div className="text-center py-24">
            <div className="w-20 h-20 bg-car-blue-light rounded-full flex items-center justify-center mx-auto mb-5">
              <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <h2 className="text-xl font-black text-car-text mb-2">No requests yet</h2>
            <p className="text-car-muted text-sm mb-6 max-w-sm mx-auto">
              Browse our cars, select a model, and click "Customize This Car" to submit your first request.
            </p>
            <Link to="/cars" className="btn-primary">Browse Cars</Link>
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-car-muted">No {tab} requests found.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((req) => {
              const s = STATUS_CONFIG[req.status] || STATUS_CONFIG.pending;
              return (
                <div key={req._id}
                  className="bg-white rounded-2xl border border-car-border shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 overflow-hidden">
                  {/* Colored top accent bar */}
                  <div className={`h-1 w-full ${s.dot}`} />
                  <div className="p-5">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      {/* Car info */}
                      <div className="flex items-center gap-4">
                        {req.carId?.images?.[0] && (
                          <img src={req.carId.images[0]} alt=""
                            className="w-20 h-14 rounded-xl object-cover flex-shrink-0 border border-car-border"
                            onError={(e) => { e.target.style.display = 'none'; }} />
                        )}
                        <div>
                          <Link to={`/cars/${req.carId?._id}`}
                            className="font-black text-car-text hover:text-primary transition-colors text-base">
                            {req.carId?.brand} {req.carId?.model}
                          </Link>
                          <p className="text-car-muted text-xs mt-0.5">{req.carId?.year} · {req.showroomId?.name}</p>
                          <div className="flex items-center gap-1.5 mt-1">
                            <svg className="w-3.5 h-3.5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            </svg>
                            <span className="text-car-muted text-xs">{req.showroomId?.city}</span>
                          </div>
                        </div>
                      </div>
                      {/* Status badge */}
                      <span className={`self-start flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full border ${s.cls}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
                        {s.label}
                      </span>
                    </div>

                    {/* Options chips */}
                    {req.options?.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {req.options.map((opt) => (
                          <span key={opt._id} className="text-xs bg-accent border border-primary/20 text-primary px-2.5 py-1 rounded-full font-semibold">
                            {opt.name}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Footer */}
                    <div className="mt-4 pt-3 border-t border-car-border flex items-center justify-between flex-wrap gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-primary font-black text-sm">+${req.totalPriceAdd?.toLocaleString()}</span>
                        <span className="text-car-muted text-xs">estimated addition</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-car-muted text-xs">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {new Date(req.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}
                      </div>
                    </div>

                    {req.notes && (
                      <div className="mt-3 bg-car-gray rounded-lg px-3 py-2 text-xs text-car-muted italic">"{req.notes}"</div>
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

export default MyRequests;
