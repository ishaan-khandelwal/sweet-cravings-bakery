import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
    return (
        <div className="card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <div style={{ position: 'relative', height: '250px', overflow: 'hidden' }}>
                <img
                    src={product.image}
                    alt={product.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }}
                    onMouseOver={(e) => e.target.style.transform = 'scale(1.1)'}
                    onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                />
                <div style={{
                    position: 'absolute',
                    top: '15px',
                    right: '15px',
                    background: 'rgba(255, 255, 255, 0.9)',
                    padding: '5px 12px',
                    borderRadius: '20px',
                    fontSize: '0.8rem',
                    fontWeight: '600',
                    color: 'var(--primary)'
                }}>
                    {product.category}
                </div>
            </div>

            <div style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ marginBottom: '10px', fontSize: '1.2rem' }}>{product.name}</h3>
                <p style={{ color: 'var(--text-light)', fontSize: '0.9rem', marginBottom: '20px' }}>
                    {product.description || 'Deliciously handcrafted with premium ingredients.'}
                </p>

                <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '1.3rem', fontWeight: '700', color: 'var(--primary)' }}>${product.price}</span>
                    <div style={{ display: 'flex', gap: '10px' }}>
                        <Link to={`/product/${product.id}`} className="btn btn-outline" style={{ padding: '8px 15px', fontSize: '0.8rem' }}>
                            View
                        </Link>
                        <button
                            className="btn btn-primary"
                            style={{ padding: '8px 12px', display: 'flex', alignItems: 'center', gap: '5px' }}
                            onClick={() => alert('Added to cart!')}
                        >
                            <ShoppingCart size={18} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
