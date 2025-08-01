import React from 'react';
import { useAppContext } from '../context/AppContext.jsx';

const SearchBar = () => {
  const { searchTerm, setSearchTerm } = useAppContext();

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <div className="search-section">
      <div className="container">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search doctors by name or specialization..."
            value={searchTerm}
            onChange={handleSearchChange}
            className="search-input"
          />
        </div>
      </div>
    </div>
  );
};

export default SearchBar;