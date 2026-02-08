import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Minus, Plus, ShoppingCart } from 'lucide-react';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const [quantity, setQuantity] = useState(1);
    const [instructions, setInstructions] = useState({
        eggless: false,
        sugarFree: false,
        message: ''
    });

    // Mock product data (in real app, fetch from API)
    const product = {
        id: parseInt(id),
        name: 'Strawberry Dream Cake',
        price: 25.99,
        image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800&auto=format',
        category: 'Cakes',
        description: 'Our signature Strawberry Dream Cake is made with fresh organic strawberries, light sponge cake, and velvety cream. Perfect for birthdays, anniversaries, or just because.'
    };

    const handleAddToCart = () => {
        const special = `${instructions.eggless ? 'Eggless, ' : ''}${instructions.sugarFree ? 'Sugar-free, ' : ''}${instructions.message}`;
        addToCart(product, quantity, special);
        navigate('/cart');
    };

    return (
        <div className="container" style={{ padding: '60px 20px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '60px' }}>
                {/* Image */}
                <div style={{ borderRadius: '30px', overflow: 'hidden', boxShadow: 'var(--shadow)' }}>
                    <img
                        src={product.image}
                        alt={product.name}
                        style={{ width: '100%', height: 'auto', display: 'block' }}
                    />
                </div>

                {/* Details */}
                <div>
                    <span style={{ color: 'var(--primary)', fontWeight: '600' }}>{product.category}</span>
                    <h1 style={{ fontSize: '3rem', margin: '10px 0' }}>{product.name}</h1>
                    <p style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--primary)', marginBottom: '20px' }}>${product.price}</p>

                    <p style={{ color: 'var(--text-light)', marginBottom: '30px', lineHeight: '1.8' }}>
                        {product.description}
                    </p>

                    <div style={{ background: '#fcfcfc', padding: '30px', borderRadius: '20px', border: '1px solid #eee' }}>
                        <h4 style={{ marginBottom: '20px' }}>Special Instructions</h4>

                        <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                                <input
                                    type="checkbox"
                                    checked={instructions.eggless}
                                    onChange={(e) => setInstructions({ ...instructions, eggless: e.target.checked })}
                                /> Eggless
                            </label>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                                <input
                                    type="checkbox"
                                    checked={instructions.sugarFree}
                                    onChange={(e) => setInstructions({ ...instructions, sugarFree: e.target.checked })}
                                /> Sugar-free
                            </label>
                        </div>

                        <div style={{ marginBottom: '30px' }}>
                            <label style={{ display: 'block', marginBottom: '10px', fontSize: '0.9rem' }}>Message on Cake</label>
                            <input
                                type="text"
                                placeholder="Happy Birthday..."
                                value={instructions.message}
                                onChange={(e) => setInstructions({ ...instructions, message: e.target.value })}
                                style={{
                                    width: '100%',
                                    padding: '12px 15px',
                                    borderRadius: '10px',
                                    border: '1px solid #ddd',
                                    outline: 'none'
                                }}
                            />
                        </div>

                        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '15px',
                                background: 'white',
                                padding: '10px 20px',
                                borderRadius: '30px',
                                border: '1px solid #eee'
                            }}>
                                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}><Minus size={18} /></button>
                                <span style={{ fontWeight: '700', minWidth: '20px', textAlign: 'center' }}>{quantity}</span>
                                <button onClick={() => setQuantity(quantity + 1)}><Plus size={18} /></button>
                            </div>

                            <button
                                className="btn btn-primary"
                                style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}
                                onClick={handleAddToCart}
                            >
                                <ShoppingCart size={20} /> Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
