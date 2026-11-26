import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import SearchBar from '../components/SearchBar';
import ProductCard from '../components/ProductCard';
import { useSearch } from '../hooks/useSearch';
import { initialProducts } from '../data/products';

const Dashboard = () => {
  const [products] = useState(initialProducts);
  
  // Custom Hook usage for Search
  const { searchTerm, setSearchTerm, filteredItems } = useSearch(products);

  // Calculate Statistics
  const totalProducts = products.length;
  const availableProducts = products.filter(p => p.quantity > 0).length;
  const outOfStock = products.filter(p => p.quantity === 0).length;
  const totalValue = products.reduce((sum, p) => sum + (p.price * p.quantity), 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Statistics Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
            <p className="text-gray-500 text-sm">Total Products</p>
            <h2 className="text-2xl font-bold text-gray-800">{totalProducts}</h2>
          </div>
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
            <p className="text-gray-500 text-sm">Available Products</p>
            <h2 className="text-2xl font-bold text-green-600">{availableProducts}</h2>
          </div>
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
            <p className="text-gray-500 text-sm">Out of Stock</p>
            <h2 className="text-2xl font-bold text-red-500">{outOfStock}</h2>
          </div>
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
            <p className="text-gray-500 text-sm">Total Inventory Value</p>
            <h2 className="text-xl font-bold text-indigo-600">Rs. {totalValue.toLocaleString()}</h2>
          </div>
        </div>

        {/* Search Bar */}
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

        {/* Product Grid */}
        {filteredItems.length === 0 ? (
          <p className="text-center text-gray-500 text-lg">No products found matching your search.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;