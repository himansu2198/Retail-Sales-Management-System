// src/components/Filters/RegionFilter.jsx
export default function RegionFilter({ selected, onSelect }) {
  const regions = [
    { value: "north", label: "North", count: 312 },
    { value: "south", label: "South", count: 289 },
    { value: "east", label: "East", count: 267 },
    { value: "west", label: "West", count: 198 },
    { value: "central", label: "Central", count: 281 }
  ];

  return (
    <div className="filter-group">
      <div className="filter-group-header">
        <h3 className="filter-group-title">Customer Region</h3>
        {selected && (
          <button 
            onClick={() => onSelect(selected)}
            className="filter-clear-btn"
          >
            Clear
          </button>
        )}
      </div>
      
      <div className="filter-options">
        {regions.map((region) => (
          <button
            key={region.value}
            onClick={() => onSelect(region.value)}
            className={`
              filter-option
              ${selected === region.value ? 'filter-option-active' : ''}
            `}
          >
            <div className="filter-option-content">
              <span className="filter-option-label">{region.label}</span>
              <span className="filter-option-count">{region.count}</span>
            </div>
            {selected === region.value && (
              <div className="filter-option-indicator">
                ✓
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}