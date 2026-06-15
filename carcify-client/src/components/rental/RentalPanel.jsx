/**
 * RentalPanel.jsx — Modal panel for renting a car from the CarDetails page.
 * Collects pickup showroom, start/end dates, and driver license number.
 * Shows calculated daily rate and total price before confirming the rental booking.
 */

import { useState, useEffect } from 'react';
import api from '../../api/axios';
import LoadingSpinner from '../shared/LoadingSpinner';

const RentalPanel = ({ car, onClose }) => {
  const [showrooms, setShowrooms] = useState([]);
  const [loadingShowrooms, setLoadingShowrooms] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [step, setStep] = useState('form'); // 'form' | 'submitted'
  const [error, setError] = useState('');

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const dayAfter = new Date();
  dayAfter.setDate(dayAfter.getDate() + 4);

  const [form, setForm] = useState({
    showroomId: '',
    startDate: tomorrow.toISOString().split('T')[0],
    endDate: dayAfter.toISOString().split('T')[0],
    driverLicenseNo: '',
    notes: '',
  });

  useEffect(() => {
    api.get('/showrooms')
      .then((res) => setShowrooms(res.data))
      .catch(() => {})
      .finally(() => setLoadingShowrooms(false));
  }, []);

  // Daily rate = 0.15% of car price (mirrors backend logic)
  const dailyRate = Math.round(car.price * 0.0015);
  const totalDays = form.startDate && form.endDate
    ? Math.max(1, Math.ceil((new Date(form.endDate) - new Date(form.startDate)) / (1000 * 60 * 60 * 24)))
    : 0;
  const totalPrice = dailyRate * totalDays;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.showroomId || !form.driverLicenseNo) {
      setError('Please fill all required fields.');
      return;
    }
    setSubmitting(true);
    setError('');
    try {
      await api.post('/rentals', { carId: car._id, ...form });
      setStep('submitted');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit rental request.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-t-3xl sm:rounded-2xl w-full max-w-lg max-h-[92vh] flex flex-col shadow-2xl border border-car-border overflow-y-auto">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-car-border flex-shrink-0 bg-white sticky top-0 z-10">
          <div>
            <h2 className="text-lg font-black text-car-text">Rent This Car</h2>
            <p className="text-sm text-car-muted">{car.brand} {car.model} · ${dailyRate.toLocaleString()}/day</p>
          </div>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-car-gray text-car-muted transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Success state */}
        {step === 'submitted' ? (
          <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
            <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mb-5">
              <svg className="w-10 h-10 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-2xl font-black text-car-text mb-2">Rental Requested!</h3>
            <p className="text-car-muted text-sm mb-6 max-w-sm">Your rental request has been submitted. The showroom will contact you to confirm pickup details.</p>
            <button onClick={onClose} className="btn-primary px-8">Done</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-5">

            {/* Price summary */}
            <div className="bg-accent border border-primary/20 rounded-2xl p-4 flex items-center justify-between">
              <div>
                <p className="text-xs text-car-muted">Estimated total</p>
                <p className="text-2xl font-black text-primary">${totalPrice.toLocaleString()}</p>
                <p className="text-xs text-car-muted">{totalDays} day{totalDays !== 1 ? 's' : ''} × ${dailyRate.toLocaleString()}/day</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-car-muted">Car value</p>
                <p className="text-sm font-bold text-car-text">${car.price.toLocaleString()}</p>
                <p className="text-xs text-car-muted">{car.year} {car.brand}</p>
              </div>
            </div>

            {/* Showroom */}
            <div>
              <label className="block text-xs font-bold text-car-muted mb-1.5 uppercase tracking-wider">
                Pickup Showroom <span className="text-red-500">*</span>
              </label>
              {loadingShowrooms ? <LoadingSpinner /> : (
                <select value={form.showroomId} onChange={(e) => setForm({ ...form, showroomId: e.target.value })}
                  className="input-field" required>
                  <option value="">Select a showroom</option>
                  {showrooms.map((s) => (
                    <option key={s._id} value={s._id}>{s.name} — {s.city}</option>
                  ))}
                </select>
              )}
            </div>

            {/* Dates */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-car-muted mb-1.5 uppercase tracking-wider">Start Date <span className="text-red-500">*</span></label>
                <input type="date" value={form.startDate}
                  min={tomorrow.toISOString().split('T')[0]}
                  onChange={(e) => setForm({ ...form, startDate: e.target.value })}
                  className="input-field" required />
              </div>
              <div>
                <label className="block text-xs font-bold text-car-muted mb-1.5 uppercase tracking-wider">End Date <span className="text-red-500">*</span></label>
                <input type="date" value={form.endDate}
                  min={form.startDate}
                  onChange={(e) => setForm({ ...form, endDate: e.target.value })}
                  className="input-field" required />
              </div>
            </div>

            {/* Driver License */}
            <div>
              <label className="block text-xs font-bold text-car-muted mb-1.5 uppercase tracking-wider">
                Driver License No. <span className="text-red-500">*</span>
              </label>
              <input type="text" value={form.driverLicenseNo}
                onChange={(e) => setForm({ ...form, driverLicenseNo: e.target.value })}
                placeholder="e.g. DL-1420110012345"
                className="input-field" required />
            </div>

            {/* Notes */}
            <div>
              <label className="block text-xs font-bold text-car-muted mb-1.5 uppercase tracking-wider">Notes (optional)</label>
              <textarea value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="Any special requirements..."
                rows={2} className="input-field resize-none" maxLength={1000} />
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl">
                {error}
              </div>
            )}

            <button type="submit" disabled={submitting}
              className="btn-primary w-full justify-center flex items-center gap-2 py-3.5 disabled:opacity-50 disabled:cursor-not-allowed">
              {submitting && <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
              {submitting ? 'Submitting...' : `Confirm Rental — $${totalPrice.toLocaleString()}`}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default RentalPanel;
