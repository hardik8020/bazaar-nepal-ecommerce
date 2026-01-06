'use client';

import { useState, useEffect } from 'react';

const sampleProducts: Product[] = [
  {
    _id: '1',
    title: 'iPhone 14 Pro',
    description: 'Latest iPhone with amazing camera and performance. Barely used.',
    price: 150000,
    category: 'Electronics',
    images: ['https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400'],
    condition: 'used',
    seller: { name: 'Ram Sharma' },
  },
  {
    _id: '2',
    title: 'Traditional Nepali Kurta',
    description: 'Beautiful handwoven kurta perfect for festivals. Size M.',
    price: 2500,
    category: 'Clothing',
    images: ['https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400'],
    condition: 'new',
    seller: { name: 'Sita Gurung' },
  },
  {
    _id: '3',
    title: 'Mountain Bike',
    description: 'Durable bike for trekking in the Himalayas. Great condition.',
    price: 45000,
    category: 'Sports',
    images: ['https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400'],
    condition: 'used',
    seller: { name: 'Bikash Thapa' },
  },
  {
    _id: '4',
    title: 'Nepali Coffee Beans',
    description: 'Freshly roasted coffee from the hills of Nepal. 1kg pack.',
    price: 1200,
    category: 'Food',
    images: ['https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400'],
    condition: 'new',
    seller: { name: 'Coffee House Nepal' },
  },
  {
    _id: '5',
    title: 'Laptop Dell Inspiron',
    description: 'Powerful laptop for work and gaming. i5 processor, 8GB RAM.',
    price: 65000,
    category: 'Electronics',
    images: ['https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400'],
    condition: 'used',
    seller: { name: 'Tech Nepal' },
  },
  {
    _id: '6',
    title: 'Handmade Singing Bowl',
    description: 'Authentic Tibetan singing bowl for meditation. Beautiful sound.',
    price: 3500,
    category: 'Spiritual',
    images: ['https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400'],
    condition: 'new',
    seller: { name: 'Tibetan Crafts' },
  },
];

export default function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/products')
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.length > 0 ? data : sampleProducts);
        setLoading(false);
      })
      .catch(() => {
        setProducts(sampleProducts);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="text-center py-8">Loading products...</div>;
  }

  if (products.length === 0) {
    return <div className="text-center py-8 text-gray-500">No products available yet.</div>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
      {products.map((product) => (
        <div key={product._id} className="group cursor-pointer">
          <div className="relative overflow-hidden bg-gray-100">
            {product.images[0] ? (
              <img src={product.images[0]} alt={product.title} className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300" />
            ) : (
              <div className="w-full h-80 bg-gray-200 flex items-center justify-center">
                <span className="text-gray-400">No image</span>
              </div>
            )}
            <div className="absolute top-2 right-2">
              <span className={`px-2 py-1 text-xs font-medium ${
                product.condition === 'new' ? 'bg-white text-gray-900' : 'bg-gray-800 text-white'
              }`}>
                {product.condition}
              </span>
            </div>
          </div>
          <div className="mt-4 space-y-1">
            <h3 className="text-sm font-medium text-gray-900">{product.title}</h3>
            <p className="text-sm text-gray-500">{product.category}</p>
            <p className="text-lg font-semibold text-gray-900">Rs. {product.price.toLocaleString()}</p>
          </div>
        </div>
      ))}
    </div>
  );
}