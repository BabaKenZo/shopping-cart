import React from 'react';
import { useSelector } from 'react-redux';

export default function CartTable() {
  const cart = useSelector(state => state.cart);
  const total = cart.reduce((sum, item) => sum + Number(item.price), 0);

  return (
    <div className="mt-8">
      <h2 className="text-xl font-bold mb-2">Cart</h2>
      <div className="overflow-x-auto">
      <table className="min-w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-4 py-2 text-left">#</th>
            <th className="border px-4 py-2 text-left">Title</th>
            <th className="border px-4 py-2 text-left">Price</th>
          </tr>
        </thead>
        <tbody>
          {cart.map((item, index) => (
            <tr key={index}>
              <td className="border px-4 py-2">{index + 1}</td>
              <td className="border px-4 py-2">{item.title}</td>
              <td className="border px-4 py-2">${item.price}</td>
            </tr>
          ))}
          <tr>
            <td colSpan="2" className="border px-4 py-2 font-bold text-right">Total</td>
            <td className="border px-4 py-2 font-bold">${total}</td>
          </tr>
        </tbody>
      </table>
      </div>
    </div>
  );
}
