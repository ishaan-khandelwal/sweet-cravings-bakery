import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

const OrderConfirmation = () => {
    return (
        <div className="container" style={{ padding: '100px 20px', textAlign: 'center' }}>
            <div style={{ color: '#2ecc71', marginBottom: '30px', display: 'flex', justifyContent: 'center' }}>
                <CheckCircle size={100} />
            </div>
            <h1 style={{ fontSize: '3rem', marginBottom: '15px' }}>Thank You!</h1>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-light)', marginBottom: '40px', maxWidth: '600px', margin: '0 auto 40px' }}>
                Your order has been successfully placed. We're currently preparing your treats and will notify you once they're out for delivery.
            </p>
            <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
                <Link to="/" className="btn btn-primary">Back to Home</Link>
                <Link to="/orders" className="btn btn-outline">View Order History</Link>
            </div>
        </div>
    );
};

export default OrderConfirmation;
