const CarSpecs = ({ car }) => {
  const topSpecs = [
    { label: 'Engine', value: car.engine },
    { label: 'Horsepower', value: `${car.horsepower} HP` },
    { label: 'Fuel Type', value: car.fuelType },
    { label: 'Transmission', value: car.transmission },
    { label: 'Mileage', value: car.mileage || 'N/A' },
    { label: 'Year', value: car.year },
  ];

  const extendedSpecs = car.specifications
    ? Object.entries(car.specifications).filter(([, v]) => v !== null && v !== undefined)
    : [];

  const formatKey = (key) =>
    key.replace(/([A-Z])/g, ' $1').replace(/^./, (s) => s.toUpperCase());

  return (
    <div className="space-y-6">
      {/* Standard specs */}
      <div>
        <h3 className="text-lg font-semibold text-white mb-3">Performance & Specs</h3>
        <div className="grid grid-cols-2 gap-px bg-carcify-border rounded-xl overflow-hidden">
          {topSpecs.map(({ label, value }) => (
            <div key={label} className="bg-carcify-surface2 px-4 py-3">
              <p className="text-xs text-gray-500 mb-0.5 uppercase tracking-wider">{label}</p>
              <p className="text-sm text-white font-medium">{value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Extended specs */}
      {extendedSpecs.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Detailed Specifications</h3>
          <div className="grid grid-cols-1 gap-px bg-carcify-border rounded-xl overflow-hidden">
            {extendedSpecs.map(([key, value], i) => (
              <div
                key={key}
                className={`flex justify-between px-4 py-3 ${
                  i % 2 === 0 ? 'bg-carcify-surface' : 'bg-carcify-surface2'
                }`}
              >
                <span className="text-sm text-gray-400">{formatKey(key)}</span>
                <span className="text-sm text-white font-medium text-right ml-4">{String(value)}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CarSpecs;
