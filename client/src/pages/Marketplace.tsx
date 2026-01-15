import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardMedia, CardContent } from '../components/Card';
import { Button } from '../components/Button';
import { Input, Select } from '../components/Input';
import { api } from '../services/api';
import { Search, Filter } from 'lucide-react';
import './Marketplace.css';

interface Item {
    id: string;
    title: string;
    price: number;
    category: string;
    images: string[];
    sellerName: string;
    condition: string;
}

const CATEGORIES = ['All', 'Furniture', 'Electronics', 'Textbooks', 'Dorm Essentials', 'Other'];

export const Marketplace: React.FC = () => {
    const navigate = useNavigate();
    const [items, setItems] = useState<Item[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('All');
    const [error, setError] = useState('');

    const fetchItems = async () => {
        setLoading(true);
        try {
            const data = await api.getItems(category === 'All' ? undefined : category, search);
            setItems(data);
        } catch (err) {
            setError('Failed to load items');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        // Debounce search or just search on enter/button?
        // For simplicity, fetch on category change and mount
        fetchItems();
    }, [category]);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        fetchItems();
    };

    return (
        <div className="marketplace-page container">
            <div className="marketplace-header">
                <h1>Marketplace</h1>
                <Button onClick={() => navigate('/post')}>List Item</Button>
            </div>

            <div className="marketplace-controls">
                <form onSubmit={handleSearch} className="search-bar">
                    <Input
                        placeholder="Search items..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="search-input"
                    />
                    <Button type="submit" variant="secondary" className="search-btn">
                        <Search size={18} />
                    </Button>
                </form>

                <div className="filters">
                    <Select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        options={CATEGORIES}
                        className="category-select"
                    />
                </div>
            </div>

            {error && <div className="error-msg">{error}</div>}

            {loading ? (
                <div className="loading">Loading items...</div>
            ) : (
                <div className="items-grid">
                    {items.map((item) => (
                        <Card
                            key={item.id}
                            hoverable
                            onClick={() => navigate(`/items/${item.id}`)}
                            className="item-card"
                        >
                            <CardMedia
                                src={item.images[0] || 'https://via.placeholder.com/300?text=No+Image'}
                                alt={item.title}
                                height={220}
                            />
                            <CardContent>
                                <div className="item-price">${item.price}</div>
                                <h3 className="item-title">{item.title}</h3>
                                <div className="item-meta">
                                    <span className="item-category">{item.category}</span>
                                    <span className="item-condition">{item.condition}</span>
                                </div>
                                <div className="item-seller">Seller: {item.sellerName}</div>
                            </CardContent>
                        </Card>
                    ))}
                    {items.length === 0 && !loading && (
                        <div className="no-items">No items found. Be the first to list one!</div>
                    )}
                </div>
            )}
        </div>
    );
};
