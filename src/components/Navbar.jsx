import React from 'react';

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md p-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2 text-xl font-bold text-indigo-600">
          <i className="fa-solid fa-box"></i> InventoryPro
        </div>
        <div className="hidden md:flex gap-6 font-medium text-gray-600">
          <a href="#" className="text-indigo-600">Dashboard</a>
          <a href="#" className="hover:text-indigo-600">Products</a>
          <a href="#" className="hover:text-indigo-600">Reports</a>
          <a href="#" className="hover:text-red-500">Logout</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;