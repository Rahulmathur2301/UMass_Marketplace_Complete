import React from 'react';
import { Navbar } from './Navbar';
import { Outlet } from 'react-router-dom';

export const Layout: React.FC = () => {
    return (
        <div className="app-layout">
            <Navbar />
            <main>
                <Outlet />
            </main>
            <footer style={{ marginTop: 'auto', padding: '2rem', textAlign: 'center', color: '#888', fontSize: '0.8rem' }}>
                <p>&copy; {new Date().getFullYear()} UMass Amherst Student Marketplace. Not officially affiliated with the university.</p>
            </footer>
        </div>
    );
};
