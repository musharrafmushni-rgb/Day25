import React from 'react';
import { useCounter } from '../hooks/useCounter';

const ProductCard = ({ product }) => {
  // Custom Hook usage
  const { count, increase, decrease, reset } = useCounter(product.quantity);

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden border border-gray-100 flex flex-col">
      <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
      
      <div className="p-5 flex flex-col flex-grow">
        <span className="text-xs font-semibold text-indigo-500 uppercase">{product.category}</span>
        <h3 className="text-lg font-bold text-gray-800 truncate">{product.name}</h3>
        <p className="text-sm text-gray-500 mb-3">{product.brand}</p>
        
        <div className="flex justify-between items-center mb-4">
          <span className="text-xl font-bold text-gray-900">Rs. {product.price.toLocaleString()}</span>
        </div>

        {/* Inventory Counter Section */}
        <div className="mt-auto bg-gray-50 p-3 rounded-xl">
          <p className="text-xs text-gray-500 font-semibold mb-2">Available Quantity</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button onClick={decrease} className="w-8 h-8 bg-white border border-gray-300 rounded flex items-center justify-center hover:bg-gray-100 active:scale-90 transition">
                <i className="fa-solid fa-minus text-xs"></i>
              </button>
              <span className={`font-bold text-lg w-6 text-center ${count === 0 ? 'text-red-500' : 'text-gray-800'}`}>{count}</span>
              <button onClick={increase} className="w-8 h-8 bg-white border border-gray-300 rounded flex items-center justify-center hover:bg-gray-100 active:scale-90 transition">
                <i className="fa-solid fa-plus text-xs"></i>
              </button>
            </div>
            <button onClick={reset} className="text-xs text-indigo-600 font-semibold hover:underline">
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;