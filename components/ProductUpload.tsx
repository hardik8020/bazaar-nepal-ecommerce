'use client';

import { useState } from 'react';

export default function ProductUpload() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    category: '',
    condition: 'used',
    location: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const response = await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...formData,
        price: parseFloat(formData.price),
      }),
    });
    const data = await response.json();
    if (response.ok) {
      alert('Product added successfully!');
      setFormData({
        title: '',
        description: '',
        price: '',
        category: '',
        condition: 'used',
        location: '',
      });
    } else {
      alert(data.error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Product Title</label>
          <input
            type="text"
            placeholder="Title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors bg-white text-gray-900"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
          <input
            type="text"
            placeholder="e.g., Electronics"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors bg-white text-gray-900"
            required
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
        <textarea
          placeholder="Describe your product"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          className="w-full px-4 py-3 border border-gray-300 rounded-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors bg-white text-gray-900"
          rows={3}
          required
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Price (NPR)</label>
          <input
            type="number"
            placeholder="0"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors bg-white text-gray-900"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Condition</label>
          <select
            value={formData.condition}
            onChange={(e) => setFormData({ ...formData, condition: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors bg-white text-gray-900"
          >
            <option value="new">New</option>
            <option value="used">Used</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
          <input
            type="text"
            placeholder="City"
            value={formData.location}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors bg-white text-gray-900"
          />
        </div>
      </div>
      <button
        type="submit"
        className="w-full bg-red-600 text-white py-3 px-4 rounded-none hover:bg-red-700 focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors font-medium text-sm uppercase tracking-wider"
      >
        List Product
      </button>
    </form>
  );
}