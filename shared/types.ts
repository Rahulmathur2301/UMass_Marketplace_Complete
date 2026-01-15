
export interface User {
    id: string;
    email: string;
    name: string;
    isVerified: boolean; // UMass email verification
    profileImage?: string;
    joinedAt: string;
}

export interface Item {
    id: string;
    sellerId: string;
    title: string;
    description: string;
    price: number;
    category: 'Furniture' | 'Electronics' | 'Textbooks' | 'Dorm Essentials' | 'Other';
    condition: 'New' | 'Like New' | 'Good' | 'Fair' | 'Poor';
    images: string[];
    status: 'Available' | 'Sold' | 'Reserved';
    createdAt: string;
}

export interface Transaction {
    id: string;
    itemId: string;
    sellerId: string;
    buyerId: string;
    amount: number;
    platformFee: number; // 5%
    status: 'Pending' | 'Completed' | 'Cancelled';
    createdAt: string;
}

export const CATEGORIES = ['Furniture', 'Electronics', 'Textbooks', 'Dorm Essentials', 'Other'];
export const CONDITIONS = ['New', 'Like New', 'Good', 'Fair', 'Poor'];
export const PLATFORM_FEE_PERCENTAGE = 0.05;
