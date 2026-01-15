import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { api } from '../services/api';
import { ArrowLeft, User, DollarSign, Tag, Clock } from 'lucide-react';
import './ItemDetail.css';

interface ItemDetailData {
    id: string;
    title: string;
    price: number;
    description: string;
    category: string;
    condition: string;
    images: string[];
    sellerName: string;
    sellerId: string;
    createdAt: string;
    isVerified: boolean;
}

export const ItemDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [item, setItem] = useState<ItemDetailData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [contactRevealed, setContactRevealed] = useState(false);

    useEffect(() => {
        if (id) {
            api.getItem(id)
                .then(setItem)
                .catch(() => setError('Item not found'))
                .finally(() => setLoading(false));
        }
    }, [id]);

    if (loading) return <div className="loading-state">Loading details...</div>;
    if (error || !item) return <div className="error-state">Item not found.</div>;

    return (
        <div className="item-detail-page container">
            <Button variant="ghost" className="back-btn" onClick={() => navigate(-1)}>
                <ArrowLeft size={18} /> Back to Browse
            </Button>

            <div className="item-detail-grid">
                <div className="item-images">
                    <img
                        src={item.images[0] || 'https://via.placeholder.com/600?text=No+Image'}
                        alt={item.title}
                        className="main-image"
                    />
                    {/* Gallery thumbnails could go here */}
                </div>

                <div className="item-info">
                    <div className="item-header">
                        <h1 className="detail-title">{item.title}</h1>
                        <div className="detail-price">${item.price}</div>
                    </div>

                    <div className="detail-meta">
                        <div className="meta-tag"><Tag size={16} /> {item.category}</div>
                        <div className="meta-tag"><DollarSign size={16} /> {item.condition}</div>
                        <div className="meta-tag"><Clock size={16} /> Posted {new Date(item.createdAt).toLocaleDateString()}</div>
                    </div>

                    <div className="detail-description">
                        <h3>Description</h3>
                        <p>{item.description}</p>
                    </div>

                    <div className="seller-card">
                        <div className="seller-header">
                            <div className="seller-avatar"><User /></div>
                            <div className="seller-info-text">
                                <span className="seller-name">{item.sellerName}</span>
                                {item.isVerified && <span className="verified-badge">✔ Verified UMass Student</span>}
                            </div>
                        </div>

                        {!contactRevealed ? (
                            <Button fullWidth size="lg" onClick={() => setContactRevealed(true)}>
                                Contact Seller
                            </Button>
                        ) : (
                            <div className="contact-info-box">
                                <p><strong>Email:</strong> seller@umass.edu (Hidden for demo)</p>
                                <p className="fee-notice">
                                    <span className="notice-icon">ℹ</span>
                                    Success! A 5% platform fee will be deducted if you complete this transaction via the app wallet.
                                </p>
                                <Button variant="outline" fullWidth onClick={() => setContactRevealed(false)}>
                                    Close
                                </Button>
                            </div>
                        )}
                        {!contactRevealed && (
                            <p className="fee-disclaimer">5% platform fee applies on successful connection/transaction.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
