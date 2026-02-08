import React, { useState } from 'react';
import { Plus, Edit, Trash2, Package, ShoppingBag } from 'lucide-react';

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('products');

    // Mock data
    const [products, setProducts] = useState([
        { id: 1, name: 'Strawberry Dream Cake', price: 25.99, category: 'Cakes', stock: true },
        { id: 2, name: 'Chocolate Heaven', price: 18.50, category: 'Pastries', stock: true },
    ]);

    const [orders, setOrders] = useState([
        { id: '#SC1002', user: 'Mark Wilson', total: 28.00, status: 'Preparing' },
        { id: '#SC1003', user: 'Lucy Heart', total: 15.00, status: 'Pending' },
    ]);

    return (
        <div className="container" style={{ padding: '60px 20px' }}>
            <h1 style={{ marginBottom: '40px' }}>Admin Dashboard</h1>

            {/* Tabs */}
            <div style={{ display: 'flex', gap: '20px', marginBottom: '40px', borderBottom: '1px solid #eee' }}>
                <button
                    onClick={() => setActiveTab('products')}
                    style={{
                        padding: '15px 30px',
                        borderBottom: `3px solid ${activeTab === 'products' ? 'var(--primary)' : 'transparent'}`,
                        color: activeTab === 'products' ? 'var(--primary)' : 'var(--text-light)',
                        fontWeight: '600'
                    }}
                >
                    <Package size={20} style={{ verticalAlign: 'middle', marginRight: '8px' }} />
                    Products
                </button>
                <button
                    onClick={() => setActiveTab('orders')}
                    style={{
                        padding: '15px 30px',
                        borderBottom: `3px solid ${activeTab === 'orders' ? 'var(--primary)' : 'transparent'}`,
                        color: activeTab === 'orders' ? 'var(--primary)' : 'var(--text-light)',
                        fontWeight: '600'
                    }}
                >
                    <ShoppingBag size={20} style={{ verticalAlign: 'middle', marginRight: '8px' }} />
                    Orders
                </button>
            </div>

            {/* Products Tab */}
            {activeTab === 'products' && (
                <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '30px' }}>
                        <h3>Manage Products</h3>
                        <button className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Plus size={18} /> Add New Product
                        </button>
                    </div>

                    <div className="card" style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead>
                                <tr style={{ background: '#fcfcfc', borderBottom: '1px solid #eee' }}>
                                    <th style={{ padding: '20px' }}>Product</th>
                                    <th style={{ padding: '20px' }}>Category</th>
                                    <th style={{ padding: '20px' }}>Price</th>
                                    <th style={{ padding: '20px' }}>Status</th>
                                    <th style={{ padding: '20px' }}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {products.map(p => (
                                    <tr key={p.id} style={{ borderBottom: '1px solid #eee' }}>
                                        <td style={{ padding: '20px' }}>{p.name}</td>
                                        <td style={{ padding: '20px' }}><span style={{ fontSize: '0.8rem', background: 'var(--secondary)', padding: '4px 12px', borderRadius: '15px' }}>{p.category}</span></td>
                                        <td style={{ padding: '20px' }}>${p.price}</td>
                                        <td style={{ padding: '20px' }}>{p.stock ? 'In Stock' : 'Out of Stock'}</td>
                                        <td style={{ padding: '20px' }}>
                                            <div style={{ display: 'flex', gap: '15px' }}>
                                                <button style={{ color: '#3498db' }}><Edit size={18} /></button>
                                                <button style={{ color: '#e74c3c' }}><Trash2 size={18} /></button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* Orders Tab */}
            {activeTab === 'orders' && (
                <div>
                    <h3>Recent Orders</h3>
                    <div className="card" style={{ marginTop: '30px', overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead>
                                <tr style={{ background: '#fcfcfc', borderBottom: '1px solid #eee' }}>
                                    <th style={{ padding: '20px' }}>Order ID</th>
                                    <th style={{ padding: '20px' }}>Customer</th>
                                    <th style={{ padding: '20px' }}>Total</th>
                                    <th style={{ padding: '20px' }}>Status</th>
                                    <th style={{ padding: '20px' }}>Status Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {orders.map(o => (
                                    <tr key={o.id} style={{ borderBottom: '1px solid #eee' }}>
                                        <td style={{ padding: '20px' }}>{o.id}</td>
                                        <td style={{ padding: '20px' }}>{o.user}</td>
                                        <td style={{ padding: '20px' }}>${o.total.toFixed(2)}</td>
                                        <td style={{ padding: '20px' }}>
                                            <span style={{
                                                fontSize: '0.8rem',
                                                background: o.status === 'Preparing' ? '#fff3e0' : '#e3f2fd',
                                                color: o.status === 'Preparing' ? '#ef6c00' : '#1976d2',
                                                padding: '4px 12px',
                                                borderRadius: '15px',
                                                fontWeight: '600'
                                            }}>
                                                {o.status}
                                            </span>
                                        </td>
                                        <td style={{ padding: '20px' }}>
                                            <select style={{ padding: '5px 10px', borderRadius: '8px', border: '1px solid #ddd' }}>
                                                <option>Update Status</option>
                                                <option>Preparing</option>
                                                <option>Out for Delivery</option>
                                                <option>Delivered</option>
                                            </select>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
