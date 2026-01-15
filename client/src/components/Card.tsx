import React from 'react';
import './Card.css';

interface CardProps {
    children: React.ReactNode;
    className?: string;
    onClick?: () => void;
    hoverable?: boolean;
}

export const Card: React.FC<CardProps> = ({
    children,
    className = '',
    onClick,
    hoverable = false
}) => {
    return (
        <div
            className={`card ${hoverable ? 'card-hoverable' : ''} ${className}`}
            onClick={onClick}
        >
            {children}
        </div>
    );
};

export const CardMedia: React.FC<{ src: string; alt: string; height?: number }> = ({ src, alt, height = 200 }) => (
    <div className="card-media" style={{ height }}>
        <img src={src} alt={alt} loading="lazy" />
    </div>
);

export const CardContent: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
    <div className={`card-content ${className}`}>
        {children}
    </div>
);
