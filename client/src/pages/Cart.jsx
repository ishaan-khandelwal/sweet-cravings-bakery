import React from 'react';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Minus, Plus, ArrowRight } from 'lucide-react';

const Cart = () => {
    const { cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();
    const navigate = useNavigate();

    if (cartItems.length === 0) {
        return (
            <div className="container" style={{ padding: '100px 20px', textAlign: 'center' }}>
                <div style={{ fontSize: '5rem', marginBottom: '20px' }}>🛒</div>
                <h2>Your cart is empty</h2>
                <p style={{ color: 'var(--text-light)', marginBottom: '30px' }}>Looks like you haven't added any treats yet.</p>
                <Link to="/shop" className="btn btn-primary">Start Shopping</Link>
            </div>
        );
    }

    return (
        <div className="container" style={{ padding: '60px 20px' }}>
            <h1 style={{ marginBottom: '40px' }}>Shopping Cart</h1>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '40px' }}>
                {/* Cart Items */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {cartItems.map((item) => (
                        <div key={item.id} className="card" style={{ padding: '20px', display: 'flex', gap: '20px', alignItems: 'center' }}>
                            <img
                                src={item.image}
                                alt={item.name}
                                style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '15px' }}
                            />
                            <div style={{ flex: 1 }}>
                                <h4 style={{ fontSize: '1.2rem' }}>{item.name}</h4>
                                <p style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>{item.category}</p>
                                {item.specialInstructions && (
                                    <p style={{ fontSize: '0.8rem', color: 'var(--primary)', marginTop: '5px' }}>
                                        Note: {item.specialInstructions}
                                    </p>
                                )}
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', background: '#f9f9f9', padding: '5px 15px', borderRadius: '25px' }}>
                                <button onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}><Minus size={16} /></button>
                                <span style={{ fontWeight: '600' }}>{item.quantity}</span>
                                <button onClick={() => updateQuantity(item.id, item.quantity + 1)}><Plus size={16} /></button>
                            </div>

                            <div style={{ minWidth: '80px', textAlign: 'right', fontWeight: '700' }}>
                                ${(item.price * item.quantity).toFixed(2)}
                            </div>

                            <button
                                onClick={() => removeFromCart(item.id)}
                                style={{ color: '#ff4d4d', padding: '10px' }}
                            >
                                <Trash2 size={20} />
                            </button>
                        </div>
                    ))}
                </div>

                {/* Summary */}
                <div>
                    <div className="card" style={{ padding: '30px', position: 'sticky', top: '120px' }}>
                        <h3 style={{ marginBottom: '25px' }}>Order Summary</h3>

                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                            <span>Subtotal</span>
                            <span>${cartTotal.toFixed(2)}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                            <span>Delivery Fee</span>
                            <span style={{ color: '#2ecc71' }}>FREE</span>
                        </div>

                        <hr style={{ border: 'none', borderTop: '1px solid #eee', margin: '20px 0' }} />

                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '30px', fontWeight: '700', fontSize: '1.2rem' }}>
                            <span>Total</span>
                            <span style={{ color: 'var(--primary)' }}>${cartTotal.toFixed(2)}</span>
                        </div>

                        <button
                            className="btn btn-primary"
                            style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}
                            onClick={() => navigate('/checkout')}
                        >
                            Checkout Now <ArrowRight size={20} />
                        </button>
                    </div>
                </div>
            </div>

            <style>{`
                @media (max-width: 992px) {
                    div[style*="grid-template-columns: 2fr 1fr"] { grid-template-columns: 1fr !important; }
                }
            `}</style>
        </div>
    );
};

export default Cart;
