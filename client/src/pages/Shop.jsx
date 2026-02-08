import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';

const Shop = () => {
    const categories = ['All', 'Cakes', 'Pastries', 'Cookies', 'Breads', 'Custom Cakes'];
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [products, setProducts] = useState([
        { id: 1, name: 'Strawberry Dream Cake', price: 25.99, image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500&auto=format', category: 'Cakes', description: 'Fresh strawberries with cream.' },
        { id: 2, name: 'Chocolate Heaven', price: 18.50, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&auto=format', category: 'Pastries', description: 'Rich Belgian chocolate mousse.' },
        { id: 3, name: 'Handmade Almond Cookies', price: 12.00, image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500&auto=format', category: 'Cookies', description: 'Crunchy almond delight.' },
        { id: 4, name: 'Artisan Sourdough', price: 8.50, image: 'https://images.unsplash.com/photo-1585478259715-876a6a81fc08?w=500&auto=format', category: 'Breads', description: 'Slow fermented sourdough.' },
        { id: 5, name: 'Rainbow Macarons', price: 15.00, image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=500&auto=format', category: 'Pastries', description: 'Assorted flavor macarons.' },
        { id: 6, name: 'Red Velvet Surprise', price: 30.00, image: 'https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=500&auto=format', category: 'Cakes', description: 'Classic red velvet with cream cheese.' },
    ]);

    const filteredProducts = selectedCategory === 'All'
        ? products
        : products.filter(p => p.category === selectedCategory);

    return (
        <div className="container" style={{ padding: '40px 20px' }}>
            <h1 style={{ marginBottom: '10px' }}>Our Collection</h1>
            <p style={{ color: 'var(--text-light)', marginBottom: '40px' }}>Explore our range of freshly baked treats.</p>

            {/* Filter */}
            <div style={{
                display: 'flex',
                gap: '15px',
                flexWrap: 'wrap',
                marginBottom: '50px'
            }}>
                {categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        style={{
                            padding: '10px 25px',
                            borderRadius: '30px',
                            background: selectedCategory === cat ? 'var(--primary)' : 'white',
                            color: selectedCategory === cat ? 'white' : 'var(--text)',
                            border: `1px solid ${selectedCategory === cat ? 'var(--primary)' : '#eee'}`
                        }}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Product Grid */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                gap: '30px'
            }}>
                {filteredProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>

            {filteredProducts.length === 0 && (
                <div style={{ textAlign: 'center', padding: '60px' }}>
                    <p style={{ fontSize: '1.2rem', color: 'var(--text-light)' }}>No products found in this category yet.</p>
                </div>
            )}
        </div>
    );
};

export default Shop;
