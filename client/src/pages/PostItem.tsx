import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { Input, Select } from '../components/Input';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Card, CardMedia, CardContent } from '../components/Card';
import './PostItem.css';

const CATEGORIES = ['Furniture', 'Electronics', 'Textbooks', 'Dorm Essentials', 'Other'];
const CONDITIONS = ['New', 'Like New', 'Good', 'Fair', 'Poor'];

export const PostItem: React.FC = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const [loading, setLoading] = useState(false);
    const [preview, setPreview] = useState(false);

    const [formData, setFormData] = useState({
        title: '',
        price: '',
        category: '',
        condition: '',
        description: '',
        image: ''
    });

    const handleChange = (e: any) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;

        setLoading(true);
        try {
            await api.createItem({
                ...formData,
                price: parseFloat(formData.price),
                sellerId: user.id,
                images: [formData.image || 'https://via.placeholder.com/400']
            });
            navigate('/browse');
        } catch (error) {
            alert('Failed to post item');
        } finally {
            setLoading(false);
        }
    };

    if (!user) {
        return <div className="container" style={{ padding: '4rem', textAlign: 'center' }}>Please sign in to list items.</div>;
    }

    return (
        <div className="post-item-page container">
            <h1>List an Item</h1>

            <div className="post-layout">
                <form onSubmit={handleSubmit} className="post-form">
                    <Input
                        name="title" label="Item Name" placeholder="e.g. IKEA Desk Lamp" required
                        value={formData.title} onChange={handleChange}
                    />

                    <div className="form-row">
                        <Input
                            name="price" label="Price ($)" type="number" placeholder="20" required
                            value={formData.price} onChange={handleChange}
                            min="0"
                        />
                        <Select
                            name="category" label="Category" options={CATEGORIES} required
                            value={formData.category} onChange={handleChange}
                        />
                    </div>

                    <Select
                        name="condition" label="Condition" options={CONDITIONS} required
                        value={formData.condition} onChange={handleChange}
                    />

                    <div className="input-wrapper">
                        <label className="input-label">Description</label>
                        <textarea
                            name="description"
                            className="input-field"
                            rows={5}
                            required
                            value={formData.description} onChange={handleChange}
                        ></textarea>
                    </div>

                    <Input
                        name="image" label="Image URL (Optional)" placeholder="https://..."
                        value={formData.image} onChange={handleChange}
                    />

                    <div className="form-actions">
                        <Button type="button" variant="secondary" onClick={() => setPreview(!preview)}>
                            {preview ? 'Hide Preview' : 'Show Preview'}
                        </Button>
                        <Button type="submit" disabled={loading}>
                            {loading ? 'Posting...' : 'Post Listing'}
                        </Button>
                    </div>
                </form>

                {preview && (
                    <div className="preview-pane">
                        <h3>Preview</h3>
                        <Card className="preview-card">
                            <CardMedia
                                src={formData.image || 'https://via.placeholder.com/300?text=No+Image'}
                                alt="Preview"
                                height={220}
                            />
                            <CardContent>
                                <div className="item-price">${formData.price || '0'}</div>
                                <h3 className="item-title">{formData.title || 'Item Name'}</h3>
                                <div className="item-meta">
                                    <span>{formData.category}</span>
                                    <span>{formData.condition}</span>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                )}
            </div>
        </div>
    );
};
