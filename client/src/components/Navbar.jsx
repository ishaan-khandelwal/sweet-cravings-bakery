import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, User, Menu, X } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav style={{
            padding: '20px 0',
            background: 'white',
            boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
            position: 'sticky',
            top: 0,
            zIndex: 1000
        }}>
            <div className="container" style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}>
                <Link to="/" className="brand" style={{ fontSize: '1.8rem', color: 'var(--primary)', fontWeight: 'bold' }}>
                    Sweet Cravings
                </Link>

                {/* Desktop Menu */}
                <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }} className="desktop-menu">
                    <Link to="/">Home</Link>
                    <Link to="/shop">Shop</Link>
                    <Link to="/about">About Us</Link>
                    <div style={{ display: 'flex', gap: '20px', marginLeft: '20px' }}>
                        <Link to="/cart" style={{ position: 'relative' }}>
                            <ShoppingCart size={24} />
                            <span style={{
                                position: 'absolute',
                                top: '-8px',
                                right: '-8px',
                                background: 'var(--primary)',
                                color: 'white',
                                borderRadius: '50%',
                                padding: '2px 6px',
                                fontSize: '0.7rem'
                            }}>0</span>
                        </Link>
                        <Link to="/login"><User size={24} /></Link>
                    </div>
                </div>

                {/* Mobile Toggle */}
                <div style={{ display: 'none' }} className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div style={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    width: '100%',
                    background: 'white',
                    padding: '20px',
                    boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '15px'
                }}>
                    <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
                    <Link to="/shop" onClick={() => setIsOpen(false)}>Shop</Link>
                    <Link to="/cart" onClick={() => setIsOpen(false)}>Cart</Link>
                    <Link to="/login" onClick={() => setIsOpen(false)}>Login</Link>
                </div>
            )}

            <style>{`
        @media (max-width: 768px) {
          .desktop-menu { display: none !important; }
          .mobile-toggle { display: block !important; }
        }
      `}</style>
        </nav>
    );
};

export default Navbar;
