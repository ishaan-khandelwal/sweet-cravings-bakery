import React from 'react';

const OrderHistory = () => {
    // Mock orders
    const orders = [
        {
            id: '#SC1001',
            date: 'May 12, 2024',
            total: 45.50,
            status: 'Delivered',
            items: ['Strawberry Dream Cake', 'Almond Cookies x 2']
        },
        {
            id: '#SC1002',
            date: 'June 05, 2024',
            total: 28.00,
            status: 'Preparing',
            items: ['Chocolate Heaven']
        }
    ];

    return (
        <div className="container" style={{ padding: '60px 20px' }}>
            <h1 style={{ marginBottom: '40px' }}>Your Orders</h1>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {orders.map(order => (
                    <div key={order.id} className="card" style={{ padding: '30px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                            <div>
                                <h4 style={{ fontSize: '1.2rem' }}>Order {order.id}</h4>
                                <span style={{ color: 'var(--text-light)', fontSize: '0.8rem' }}>Placed on {order.date}</span>
                            </div>
                            <div style={{
                                padding: '8px 20px',
                                borderRadius: '20px',
                                background: order.status === 'Delivered' ? '#e8f5e9' : '#fff3e0',
                                color: order.status === 'Delivered' ? '#2e7d32' : '#ef6c00',
                                fontWeight: '600',
                                fontSize: '0.9rem'
                            }}>
                                {order.status}
                            </div>
                        </div>

                        <div style={{ marginBottom: '20px', color: 'var(--text-light)' }}>
                            {order.items.join(', ')}
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '20px', borderTop: '1px solid #eee' }}>
                            <div style={{ fontWeight: '700', fontSize: '1.1rem' }}>
                                Total Paid: <span style={{ color: 'var(--primary)' }}>${order.total.toFixed(2)}</span>
                            </div>
                            <button className="btn btn-outline" style={{ padding: '8px 20px', fontSize: '0.9rem' }}>Reorder</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default OrderHistory;
