import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
    const { cartItems, cartTotal, clearCart } = useCart();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        address: '',
        paymentMethod: 'COD'
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        // Mock order creation
        console.log('Order created:', { items: cartItems, total: cartTotal, ...formData });
        clearCart();
        navigate('/confirmation');
    };

    return (
        <div className="container" style={{ padding: '60px 20px' }}>
            <h1 style={{ marginBottom: '40px' }}>Checkout</h1>

            <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '40px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                    {/* Shipping Info */}
                    <div className="card" style={{ padding: '30px' }}>
                        <h3 style={{ marginBottom: '25px' }}>Delivery Details</h3>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem' }}>Full Name</label>
                                <input
                                    type="text" required
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    style={{ width: '100%', padding: '12px 15px', borderRadius: '10px', border: '1px solid #ddd' }}
                                />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem' }}>Phone Number</label>
                                <input
                                    type="tel" required
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                    style={{ width: '100%', padding: '12px 15px', borderRadius: '10px', border: '1px solid #ddd' }}
                                />
                            </div>
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem' }}>Delivery Address</label>
                            <textarea
                                required rows="3"
                                value={formData.address}
                                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                style={{ width: '100%', padding: '12px 15px', borderRadius: '10px', border: '1px solid #ddd', fontFamily: 'inherit' }}
                            ></textarea>
                        </div>
                    </div>

                    {/* Payment Method */}
                    <div className="card" style={{ padding: '30px' }}>
                        <h3 style={{ marginBottom: '25px' }}>Payment Method</h3>
                        <div style={{ display: 'flex', gap: '20px' }}>
                            <label style={{
                                flex: 1,
                                padding: '20px',
                                border: `2px solid ${formData.paymentMethod === 'COD' ? 'var(--primary)' : '#eee'}`,
                                borderRadius: '15px',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '15px',
                                background: formData.paymentMethod === 'COD' ? '#fff9fa' : 'white'
                            }}>
                                <input
                                    type="radio" name="payment" value="COD"
                                    checked={formData.paymentMethod === 'COD'}
                                    onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                                />
                                <div>
                                    <strong>Cash on Delivery</strong>
                                    <p style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>Pay when you receive</p>
                                </div>
                            </label>

                            <label style={{
                                flex: 1,
                                padding: '20px',
                                border: `2px solid ${formData.paymentMethod === 'Online' ? 'var(--primary)' : '#eee'}`,
                                borderRadius: '15px',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '15px',
                                background: formData.paymentMethod === 'Online' ? '#fff9fa' : 'white'
                            }}>
                                <input
                                    type="radio" name="payment" value="Online"
                                    checked={formData.paymentMethod === 'Online'}
                                    onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                                />
                                <div>
                                    <strong>Online Payment</strong>
                                    <p style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>Credit/Debit Card, UPI</p>
                                </div>
                            </label>
                        </div>
                    </div>
                </div>

                {/* Summary */}
                <div>
                    <div className="card" style={{ padding: '30px' }}>
                        <h3 style={{ marginBottom: '25px' }}>Order Summary</h3>
                        {cartItems.map(item => (
                            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', fontSize: '0.9rem' }}>
                                <span>{item.name} x {item.quantity}</span>
                                <span>${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        ))}
                        <hr style={{ border: 'none', borderTop: '1px solid #eee', margin: '20px 0' }} />
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '30px', fontWeight: '700', fontSize: '1.2rem' }}>
                            <span>Total Amount</span>
                            <span style={{ color: 'var(--primary)' }}>${cartTotal.toFixed(2)}</span>
                        </div>
                        <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '15px' }}>
                            Place Order
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default Checkout;
