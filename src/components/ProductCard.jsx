import React from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../features/cartSlice';

export default function ProductCard({ product }) {
  const dispatch = useDispatch();

  return (
    <div className="border rounded p-4 shadow flex flex-col justify-between">
      <div>
        <h2 className="text-lg font-bold">{product.title}</h2>
        <p className="text-sm text-gray-600">{product.description}</p>
      </div>
      <div className="mt-4 flex items-center justify-between">
        <span className="font-semibold">${product.price}</span>
        <button
          onClick={() => dispatch(addToCart(product))}
          className="bg-blue-500 text-white py-1 px-3 rounded hover:bg-blue-600"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
