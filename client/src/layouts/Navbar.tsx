import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, MessageSquare, User } from 'lucide-react';
import { Button } from '../components/Button';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

export const Navbar: React.FC = () => {
    const { user, isAuthenticated, logout } = useAuth();

    return (
        <header className="navbar">
            <div className="container navbar-content">
                <Link to="/" className="navbar-brand">
                    <span className="brand-logo">UMass</span>
                    <span className="brand-name">Marketplace</span>
                </Link>

                <nav className="navbar-nav">
                    <Link to="/browse" className="nav-link">Browse</Link>

                    {isAuthenticated ? (
                        <>
                            <Link to="/post" className="nav-link">Sell</Link>
                            <div className="nav-actions">
                                <Link to="/messages" className="icon-btn" title="Messages">
                                    <MessageSquare size={20} />
                                </Link>
                                <Link to="/profile" className="icon-btn" title="Profile">
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <User size={20} />
                                        <span style={{ fontSize: '0.8rem' }}>{user?.name}</span>
                                    </div>
                                </Link>
                                <Button variant="ghost" size="sm" onClick={logout}>Logout</Button>
                            </div>
                        </>
                    ) : (
                        <Button variant="primary" size="sm" onClick={() => window.location.href = '/'}>Sign In</Button>
                    )}
                </nav>
            </div>
        </header>
    );
};
