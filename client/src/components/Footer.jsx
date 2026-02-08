import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer style={{ background: '#fdf4f5', padding: '60px 0 20px', marginTop: '80px' }}>
            <div className="container" style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '40px'
            }}>
                <div>
                    <h3 className="brand" style={{ color: 'var(--primary)', marginBottom: '20px' }}>Sweet Cravings</h3>
                    <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>
                        Baking happiness since 2010. We use only the finest ingredients to create magical treats for your special moments.
                    </p>
                </div>
                <div>
                    <h4 style={{ marginBottom: '20px' }}>Categories</h4>
                    <ul style={{ color: 'var(--text-light)', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <li><Link to="/shop">Cakes</Link></li>
                        <li><Link to="/shop">Pastries</Link></li>
                        <li><Link to="/shop">Cookies</Link></li>
                        <li><Link to="/shop">Custom Orders</Link></li>
                    </ul>
                </div>
                <div>
                    <h4 style={{ marginBottom: '20px' }}>Quick Links</h4>
                    <ul style={{ color: 'var(--text-light)', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/about">About Us</Link></li>
                        <li><Link to="/contact">Contact</Link></li>
                        <li><Link to="/faq">FAQ</Link></li>
                    </ul>
                </div>
                <div>
                    <h4 style={{ marginBottom: '20px' }}>Contact Us</h4>
                    <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>
                        123 Bakery Lane, Sugar City<br />
                        Phone: +1 234 567 8900<br />
                        Email: hello@sweetcravings.com
                    </p>
                </div>
            </div>
            <div style={{
                textAlign: 'center',
                marginTop: '60px',
                paddingTop: '20px',
                borderTop: '1px solid #eee',
                fontSize: '0.8rem',
                color: 'var(--text-light)'
            }}>
                © 2024 Sweet Cravings Bakery. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
