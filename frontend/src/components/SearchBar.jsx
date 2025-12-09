// src/components/SearchBar.jsx
import { Search } from 'lucide-react';
import { useState } from 'react';

export default function SearchBar({ value, onChange }) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className={`search-container ${isFocused ? 'search-container-focused' : ''}`}>
      <Search className="search-icon" size={20} />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        className="search-input"
        placeholder="Search by customer name, phone number..."
      />
      {value && (
        <button 
          onClick={() => onChange('')}
          className="search-clear-btn"
        >
          ×
        </button>
      )}
    </div>
  );
}