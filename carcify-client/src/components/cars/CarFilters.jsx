/**
 * CarFilters.jsx — Sticky sidebar filter panel for the car browse page.
 * Renders active filter chips at the top so the user always sees what's applied.
 * Supports brand dropdown, fuel type chips, transmission toggle, and price range inputs.
 */

const BRANDS = ['BMW','Mercedes-Benz','Ferrari','Lamborghini','Porsche','Audi','Bentley','Rolls-Royce','McLaren'];
const FUEL_TYPES = ['Petrol','Electric','Hybrid','Diesel'];
const TRANSMISSIONS = ['Automatic','Manual'];

const FUEL_COLORS = {
  Petrol:   'bg-orange-50 text-orange-600 border-orange-200',
  Electric: 'bg-emerald-50 text-emerald-600 border-emerald-200',
  Hybrid:   'bg-teal-50 text-teal-600 border-teal-200',
  Diesel:   'bg-slate-50 text-slate-600 border-slate-200',
};

const CarFilters = ({ filters, onFilterChange, onReset }) => {
  const set = (field, value) => onFilterChange({ ...filters, [field]: value });

  // Build active filter chips for display
  const activeChips = [
    filters.brand && { key: 'brand', label: filters.brand },
    filters.fuelType && { key: 'fuelType', label: filters.fuelType },
    filters.transmission && { key: 'transmission', label: filters.transmission },
    (filters.priceMin || filters.priceMax) && { key: 'price', label: `$${filters.priceMin || '0'} – $${filters.priceMax || '∞'}` },
  ].filter(Boolean);

  return (
    <div className="sticky top-4 bg-white rounded-2xl border border-car-border shadow-sm overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-car-border">
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z" />
          </svg>
          <h3 className="font-black text-car-text text-sm">Filters</h3>
        </div>
        {activeChips.length > 0 && (
          <button onClick={onReset} className="text-xs text-red-500 hover:text-red-700 font-semibold flex items-center gap-1 transition-colors">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
            Reset all
          </button>
        )}
      </div>

      {/* Active filter chips */}
      {activeChips.length > 0 && (
        <div className="px-5 py-3 border-b border-car-border flex flex-wrap gap-1.5">
          {activeChips.map(({ key, label }) => (
            <span key={key}
              className="inline-flex items-center gap-1 bg-accent text-primary text-xs font-semibold px-3 py-1 rounded-full border border-primary/20">
              {label}
              <button onClick={() => {
                if (key === 'price') { set('priceMin', ''); set('priceMax', ''); }
                else set(key, '');
              }} className="hover:text-red-500 transition-colors ml-0.5">×</button>
            </span>
          ))}
        </div>
      )}

      <div className="p-5 space-y-6">
        {/* Brand */}
        <div>
          <label className="block text-xs font-bold text-car-muted mb-2 uppercase tracking-widest">Brand</label>
          <select value={filters.brand} onChange={(e) => set('brand', e.target.value)} className="input-field">
            <option value="">All Brands</option>
            {BRANDS.map((b) => <option key={b} value={b}>{b}</option>)}
          </select>
        </div>

        {/* Fuel Type — chips */}
        <div>
          <label className="block text-xs font-bold text-car-muted mb-2 uppercase tracking-widest">Fuel Type</label>
          <div className="grid grid-cols-2 gap-2">
            {FUEL_TYPES.map((f) => (
              <button key={f} onClick={() => set('fuelType', filters.fuelType === f ? '' : f)}
                className={`text-xs py-2 px-3 rounded-xl border font-semibold transition-all ${
                  filters.fuelType === f
                    ? `${FUEL_COLORS[f]} border-current shadow-sm`
                    : 'border-car-border text-car-muted hover:border-primary hover:text-primary bg-car-gray'
                }`}>
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Transmission */}
        <div>
          <label className="block text-xs font-bold text-car-muted mb-2 uppercase tracking-widest">Transmission</label>
          <div className="flex gap-2">
            {TRANSMISSIONS.map((t) => (
              <button key={t} onClick={() => set('transmission', filters.transmission === t ? '' : t)}
                className={`flex-1 text-xs py-2.5 rounded-xl border font-semibold transition-all ${
                  filters.transmission === t
                    ? 'bg-primary text-white border-primary shadow-sm'
                    : 'border-car-border text-car-muted hover:border-primary hover:text-primary bg-white'
                }`}>
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Price Range */}
        <div>
          <label className="block text-xs font-bold text-car-muted mb-2 uppercase tracking-widest">Price Range (USD)</label>
          <div className="space-y-2">
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-car-muted text-sm font-medium">$</span>
              <input type="number" placeholder="Min price" value={filters.priceMin}
                onChange={(e) => set('priceMin', e.target.value)}
                className="input-field pl-7" min={0} />
            </div>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-car-muted text-sm font-medium">$</span>
              <input type="number" placeholder="Max price" value={filters.priceMax}
                onChange={(e) => set('priceMax', e.target.value)}
                className="input-field pl-7" min={0} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarFilters;
