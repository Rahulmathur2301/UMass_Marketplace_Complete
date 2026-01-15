import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { useAuth } from '../context/AuthContext';
import { ArrowRight, CheckCircle, Shield, DollarSign } from 'lucide-react';
import './Landing.css';

export const Landing: React.FC = () => {
    const { login, isAuthenticated } = useAuth();
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email.endsWith('@umass.edu')) {
            setError('Please use a valid @umass.edu email address.');
            return;
        }
        setError('');
        setLoading(true);
        try {
            await login(email);
            navigate('/browse');
        } catch (err: any) {
            setError(err.message || 'Login failed.');
        } finally {
            setLoading(false);
        }
    };

    if (isAuthenticated) {
        return (
            <div className="landing-authenticated">
                <h1>Welcome back!</h1>
                <div className="landing-actions">
                    <Button onClick={() => navigate('/browse')} size="lg">Browse Items</Button>
                    <Button variant="outline" onClick={() => navigate('/post')} size="lg">List an Item</Button>
                </div>
            </div>
        );
    }

    return (
        <div className="landing-page">
            <section className="hero-section">
                <div className="container hero-content">
                    <div className="hero-text">
                        <h1>Buy & Sell Used Items at <span className="text-primary">UMass Amherst</span></h1>
                        <p className="hero-subtitle">
                            Furniture, electronics, dorm essentials — all from fellow verified students.
                            The safest way to trade on campus.
                        </p>

                        <form onSubmit={handleLogin} className="login-form">
                            <div className="email-input-group">
                                <Input
                                    type="email"
                                    placeholder="student@umass.edu"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    error={error}
                                    required
                                />
                                <Button type="submit" disabled={loading} size="lg">
                                    {loading ? 'Verifying...' : 'Sign in with UMass Email'}
                                </Button>
                            </div>
                            <p className="form-note">No password required. We'll simply verify your student status.</p>
                        </form>
                    </div>
                    <div className="hero-image">
                        {/* Abstract shape or illustration represented by CSS/blocks for now or placeholder image */}
                        <div className="hero-placeholder-visual">
                            <div className="floating-card card-1">
                                <div className="card-skeleton-img"></div>
                                <div className="card-skeleton-text">Study Lamp</div>
                                <div className="card-skeleton-price">$15</div>
                            </div>
                            <div className="floating-card card-2">
                                <div className="card-skeleton-img"></div>
                                <div className="card-skeleton-text">Mini Fridge</div>
                                <div className="card-skeleton-price">$40</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="how-it-works">
                <div className="container">
                    <h2 className="section-title">How it works</h2>
                    <div className="steps-grid">
                        <div className="step-card">
                            <div className="step-icon"><CheckCircle size={32} /></div>
                            <h3>1. List an Item</h3>
                            <p>Snap a photo, add details, and post your item in seconds. It's free to list.</p>
                        </div>
                        <div className="step-card">
                            <div className="step-icon"><Shield size={32} /></div>
                            <h3>2. Connect Safely</h3>
                            <p>Chat with verified UMass students. No random strangers, just your campus community.</p>
                        </div>
                        <div className="step-card">
                            <div className="step-icon"><DollarSign size={32} /></div>
                            <h3>3. Pay & Exchange</h3>
                            <p>Meet up on campus. A 5% platform fee is applied only when you successfully connect.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};
