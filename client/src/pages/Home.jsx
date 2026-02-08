import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

const Home = () => {
    // Mock data for featured products
    const featuredProducts = [
        { id: 1, name: 'Strawberry Dream Cake', price: 25.99, image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500&auto=format', category: 'Cakes' },
        { id: 2, name: 'Chocolate Heaven', price: 18.50, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&auto=format', category: 'Pastries' },
        { id: 3, name: 'Handmade Almond Cookies', price: 12.00, image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500&auto=format', category: 'Cookies' },
        { id: 4, name: 'Artisan Sourdough', price: 8.50, image: 'https://images.unsplash.com/photo-1585478259715-876a6a81fc08?w=500&auto=format', category: 'Breads' },
    ];

    return (
        <div>
            {/* Hero Section */}
            <section style={{
                background: 'linear-gradient(135deg, #FFF5F7 0%, #FFFFFF 100%)',
                minHeight: '80vh',
                display: 'flex',
                alignItems: 'center',
                padding: '40px 0'
            }}>
                <div className="container" style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '40px',
                    alignItems: 'center'
                }}>
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 style={{ fontSize: '4rem', marginBottom: '20px', lineHeight: '1.2' }}>
                            Baking Dreams <br />
                            <span style={{ color: 'var(--primary)' }}>One Slice at a Time</span>
                        </h1>
                        <p style={{ fontSize: '1.2rem', color: 'var(--text-light)', marginBottom: '30px', maxWidth: '500px' }}>
                            Discover the most delicious, handcrafted pastries and cakes delivered right to your doorstep. Pure ingredients, pure love.
                        </p>
                        <div style={{ display: 'flex', gap: '20px' }}>
                            <Link to="/shop" className="btn btn-primary">Order Now</Link>
                            <Link to="/about" className="btn btn-outline">Our Story</Link>
                        </div>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        style={{ position: 'relative' }}
                    >
                        <img
                            src="https://images.unsplash.com/photo-1517433670267-08bbd4be890f?w=800&auto=format"
                            alt="Delicious Pastries"
                            style={{ width: '100%', borderRadius: '30px', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
                        />
                        <div style={{
                            position: 'absolute',
                            bottom: '-30px',
                            left: '-30px',
                            background: 'white',
                            padding: '20px',
                            borderRadius: '20px',
                            boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '15px'
                        }}>
                            <div style={{ background: 'var(--accent)', padding: '10px', borderRadius: '50%' }}>🍰</div>
                            <div>
                                <strong style={{ display: 'block' }}>Freshly Baked</strong>
                                <span style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>Daily at 6:00 AM</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Categories */}
            <section className="container">
                <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '50px' }}>Our Categories</h2>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                    gap: '20px'
                }}>
                    {['Cakes', 'Pastries', 'Cookies', 'Breads', 'Custom Cakes'].map((cat) => (
                        <div key={cat} className="card" style={{ padding: '30px', textAlign: 'center', cursor: 'pointer' }}>
                            <div style={{ fontSize: '2.5rem', marginBottom: '15px' }}>
                                {cat === 'Cakes' ? '🎂' : cat === 'Pastries' ? '🥐' : cat === 'Cookies' ? '🍪' : cat === 'Breads' ? '🍞' : '✨'}
                            </div>
                            <h4>{cat}</h4>
                        </div>
                    ))}
                </div>
            </section>

            {/* Featured Products */}
            <section className="container" style={{ background: 'var(--white)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '50px' }}>
                    <div>
                        <h2 style={{ fontSize: '2.5rem' }}>Featured Delights</h2>
                        <p style={{ color: 'var(--text-light)' }}>Bestsellers that everyone loves!</p>
                    </div>
                    <Link to="/shop" style={{ color: 'var(--primary)', fontWeight: '600' }}>View All Products →</Link>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                    gap: '30px'
                }}>
                    {featuredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </section>

            {/* Newsletter */}
            <section style={{ background: 'var(--secondary)', borderRadius: '40px', margin: '80px 20px', padding: '80px 40px' }}>
                <div className="container" style={{ textAlign: 'center', maxWidth: '600px' }}>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '20px' }}>Join the Sweet Club</h2>
                    <p style={{ marginBottom: '30px' }}>Subscribe to get 10% off your first order and exclusive updates on new arrivals!</p>
                    <div style={{ display: 'flex', gap: '10px' }}>
                        <input
                            type="email"
                            placeholder="Your email address"
                            style={{
                                flex: 1,
                                padding: '15px 25px',
                                borderRadius: '30px',
                                border: 'none',
                                outline: 'none',
                                boxShadow: '0 4px 10px rgba(0,0,0,0.05)'
                            }}
                        />
                        <button className="btn btn-primary">Subscribe</button>
                    </div>
                </div>
            </section>

            <style>{`
        @media (max-width: 768px) {
          section { padding: 40px 0; }
          .container > div { grid-template-columns: 1fr !important; }
          h1 { fontSize: 2.5rem !important; }
        }
      `}</style>
        </div>
    );
};

export default Home;
