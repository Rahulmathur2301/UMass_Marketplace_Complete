import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { Card, CardContent } from '../components/Card';
import { Button } from '../components/Button';
import { useNavigate } from 'react-router-dom';
import { DollarSign, Package, MessageCircle } from 'lucide-react';
import './Dashboard.css';

export const Dashboard: React.FC = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [items, setItems] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user) {
            api.getItems(undefined, undefined, user.id)
                .then(setItems)
                .catch(console.error)
                .finally(() => setLoading(false));
        }
    }, [user]);

    if (!user) {
        return <div className="container">Please sign in.</div>;
    }

    return (
        <div className="dashboard-page container">
            <div className="dashboard-header">
                <div className="user-welcome">
                    <div className="user-avatar-large">{user.name.charAt(0)}</div>
                    <div>
                        <h1>Hello, {user.name}</h1>
                        <p className="user-email">{user.email}</p>
                    </div>
                </div>
                <Button onClick={() => navigate('/post')}>Create New Listing</Button>
            </div>

            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-icon"><Package /></div>
                    <div className="stat-value">{items.length}</div>
                    <div className="stat-label">Active Listings</div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon"><MessageCircle /></div>
                    <div className="stat-value">0</div>
                    <div className="stat-label">Messages</div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon"><DollarSign /></div>
                    <div className="stat-value">$0.00</div>
                    <div className="stat-label">Total Earnings</div>
                </div>
            </div>

            <div className="dashboard-section">
                <h2>My Listings</h2>
                {loading ? (
                    <div>Loading listings...</div>
                ) : items.length > 0 ? (
                    <div className="my-items-list">
                        {items.map(item => (
                            <div key={item.id} className="my-item-row">
                                <img src={item.images[0] || 'https://via.placeholder.com/100'} alt={item.title} className="my-item-thumb" />
                                <div className="my-item-info">
                                    <h3>{item.title}</h3>
                                    <span className="my-item-price">${item.price}</span>
                                    <span className="my-item-status">{item.status}</span>
                                </div>
                                <div className="my-item-actions">
                                    <Button size="sm" variant="outline" onClick={() => navigate(`/items/${item.id}`)}>View</Button>
                                    <Button size="sm" variant="ghost">Edit</Button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="empty-state">
                        <p>You haven't listed any items yet.</p>
                        <Button variant="outline" onClick={() => navigate('/post')}>Start Selling</Button>
                    </div>
                )}
            </div>
        </div>
    );
};
