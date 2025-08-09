import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import ProductCard from '../components/ProductCard';
import CartTable from '../components/CartTable';
import AddProductModal from '../components/AddProductModal';

export default function Home() {
  const products = useSelector(state => state.products);
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Products</h1>
        <button
          onClick={() => setShowModal(true)}
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          Add Product
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {products.map(prod => (
          <ProductCard key={prod.id} product={prod} />
        ))}
      </div>

      <CartTable />

      <AddProductModal isOpen={showModal} onClose={() => setShowModal(false)} />
    </div>
  );
}
