import React from 'react';

const SearchBar = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className="relative w-full max-w-md mx-auto mb-8">
      <i className="fa-solid fa-magnifying-glass absolute left-4 top-3.5 text-gray-400"></i>
      <input 
        type="text" 
        placeholder="Search by product name or brand..." 
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full pl-12 pr-4 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm"
      />
    </div>
  );
};

export default SearchBar;