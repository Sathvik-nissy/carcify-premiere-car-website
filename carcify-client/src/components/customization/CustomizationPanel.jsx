import { useState, useEffect } from 'react';
import api from '../../api/axios';
import LoadingSpinner from '../shared/LoadingSpinner';

const CATEGORIES = [
  { key: 'engine',        label: 'Engine / Motor',   icon: 'M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18' },
  { key: 'color_interior',label: 'Color & Interior',  icon: 'M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01' },
  { key: 'performance',   label: 'Performance',       icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
  { key: 'wheels_brakes', label: 'Wheels & Brakes',   icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
];

const CustomizationPanel = ({ car, onClose }) => {
  const [activeTab, setActiveTab]           = useState('engine');
  const [optionsByCategory, setByCategory]  = useState({});
  const [selected, setSelected]             = useState(new Set());
  const [step, setStep]                     = useState('select');
  const [compatibleShowrooms, setShowrooms] = useState([]);
  const [loading, setLoading]               = useState(true);
  const [checking, setChecking]             = useState(false);
  const [submitting, setSubmitting]         = useState(false);
  const [notes, setNotes]                   = useState('');
  const [error, setError]                   = useState('');

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      try {
        const results = await Promise.all(
          CATEGORIES.map((c) => api.get('/customizations', { params: { brand: car.brand, category: c.key } }))
        );
        const map = {};
        CATEGORIES.forEach((c, i) => { map[c.key] = results[i].data; });
        setByCategory(map);
      } catch { setError('Failed to load options'); }
      finally { setLoading(false); }
    };
    fetch();
  }, [car.brand]);

  const toggle = (id) => setSelected((prev) => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });

  const allOptions   = Object.values(optionsByCategory).flat();
  const selectedOpts = allOptions.filter((o) => selected.has(o._id));
  const totalPrice   = selectedOpts.reduce((s, o) => s + o.priceAdd, 0);

  const handleCheck = async () => {
    if (!selected.size) return;
    setChecking(true); setError('');
    try {
      const res = await api.get('/customizations/check', { params: { optionIds: [...selected].join(',') } });
      setShowrooms(res.data); setStep('showrooms');
    } catch (e) { setError(e.response?.data?.message || 'Failed to check availability'); }
    finally { setChecking(false); }
  };

  const handleSubmit = async (showroomId) => {
    setSubmitting(true); setError('');
    try {
      await api.post('/customizations/requests', { carId: car._id, showroomId, optionIds: [...selected], notes });
      setStep('submitted');
    } catch (e) { setError(e.response?.data?.message || 'Failed to submit request'); }
    finally { setSubmitting(false); }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />

      <div className="relative bg-white rounded-t-3xl sm:rounded-2xl w-full max-w-2xl max-h-[92vh] flex flex-col shadow-2xl border border-car-border">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-car-border flex-shrink-0">
          <div>
            <h2 className="text-lg font-bold text-car-text">Customize Your Car</h2>
            <p className="text-sm text-car-muted">{car.brand} {car.model}</p>
          </div>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-car-gray text-car-muted hover:text-car-text transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto">

          {/* ── SUBMITTED ── */}
          {step === 'submitted' && (
            <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-5">
                <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-car-text mb-2">Request Submitted!</h3>
              <p className="text-car-muted text-sm mb-6 max-w-sm">Your customization request has been sent. The showroom will contact you to confirm the details.</p>
              <button onClick={onClose} className="btn-primary px-8">Done</button>
            </div>
          )}

          {/* ── SHOWROOMS ── */}
          {step === 'showrooms' && (
            <div className="p-5">
              <button onClick={() => setStep('select')} className="flex items-center gap-1 text-sm text-primary hover:underline mb-4 font-medium">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to options
              </button>

              <h3 className="font-bold text-car-text mb-0.5">Compatible Showrooms</h3>
              <p className="text-sm text-car-muted mb-4">
                {compatibleShowrooms.length > 0
                  ? `${compatibleShowrooms.length} showroom${compatibleShowrooms.length > 1 ? 's' : ''} can fulfill all selected options`
                  : 'No showrooms support all selected options. Try removing some.'}
              </p>

              {error && <p className="text-red-500 text-sm mb-4 bg-red-50 p-3 rounded-lg">{error}</p>}

              <div className="mb-4">
                <label className="block text-xs font-semibold text-car-muted mb-1.5">Additional Notes (optional)</label>
                <textarea value={notes} onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any specific requirements..." rows={2}
                  className="input-field resize-none" maxLength={1000} />
              </div>

              <div className="space-y-3">
                {compatibleShowrooms.map((sr) => (
                  <div key={sr._id} className="flex items-center justify-between bg-car-gray border border-car-border rounded-xl p-4 gap-4">
                    <div>
                      <p className="font-semibold text-car-text text-sm">{sr.name}</p>
                      <p className="text-car-muted text-xs">{sr.city}, {sr.state}</p>
                    </div>
                    <button onClick={() => handleSubmit(sr._id)} disabled={submitting}
                      className="btn-sm flex-shrink-0 disabled:opacity-50">
                      {submitting ? 'Submitting...' : 'Submit Request'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── SELECT ── */}
          {step === 'select' && (
            <>
              {/* Category tabs */}
              <div className="flex border-b border-car-border overflow-x-auto flex-shrink-0 bg-car-gray/50">
                {CATEGORIES.map((cat) => {
                  const hasSelected = (optionsByCategory[cat.key] || []).some((o) => selected.has(o._id));
                  return (
                    <button key={cat.key} onClick={() => setActiveTab(cat.key)}
                      className={`flex items-center gap-1.5 px-4 py-3.5 text-sm font-medium whitespace-nowrap border-b-2 transition-all ${
                        activeTab === cat.key
                          ? 'border-primary text-primary bg-white'
                          : 'border-transparent text-car-muted hover:text-car-text hover:bg-white/70'
                      }`}
                    >
                      {cat.label}
                      {hasSelected && <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />}
                    </button>
                  );
                })}
              </div>

              <div className="p-5">
                {loading ? <LoadingSpinner /> : error ? <p className="text-red-500 text-sm">{error}</p>
                  : (optionsByCategory[activeTab] || []).length === 0 ? (
                    <p className="text-car-muted text-sm text-center py-10">
                      No options available for {car.brand} in this category
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {(optionsByCategory[activeTab] || []).map((opt) => {
                        const isSel = selected.has(opt._id);
                        return (
                          <button key={opt._id} onClick={() => toggle(opt._id)}
                            className={`w-full text-left rounded-xl border-2 p-4 transition-all ${
                              isSel ? 'border-primary bg-accent shadow-sm' : 'border-car-border bg-white hover:border-primary/40 hover:bg-car-gray'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div className="flex-1">
                                <p className="font-semibold text-car-text text-sm">{opt.name}</p>
                                <p className="text-car-muted text-xs mt-0.5 leading-relaxed">{opt.description}</p>
                              </div>
                              <div className="flex-shrink-0 flex flex-col items-end gap-2">
                                <p className="text-primary font-bold text-sm">+${opt.priceAdd.toLocaleString()}</p>
                                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                                  isSel ? 'bg-primary border-primary' : 'border-car-border'
                                }`}>
                                  {isSel && (
                                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                    </svg>
                                  )}
                                </div>
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
              </div>
            </>
          )}
        </div>

        {/* Sticky footer */}
        {step === 'select' && (
          <div className="flex-shrink-0 border-t border-car-border px-5 py-4 bg-white flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-bold text-car-text">
                {selected.size} option{selected.size !== 1 ? 's' : ''} selected
              </p>
              {totalPrice > 0 && (
                <p className="text-xs text-primary font-medium">+${totalPrice.toLocaleString()} estimated addition</p>
              )}
            </div>
            <button onClick={handleCheck} disabled={!selected.size || checking}
              className="btn-primary text-sm py-2.5 px-5 flex-shrink-0 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2">
              {checking && <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
              {checking ? 'Checking...' : 'Check Showroom Availability'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomizationPanel;
