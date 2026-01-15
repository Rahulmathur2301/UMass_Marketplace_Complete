// Use relative path for production (Vercel handles proxy/rewrites).
// In local dev, Vite proxy will handle request to localhost:3001
const API_URL = '/api';

export const api = {
    login: async (email: string, name?: string) => {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, name }),
        });
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Login failed');
        }
        return response.json();
    },

    getItems: async (category?: string, query?: string, sellerId?: string) => {
        const params = new URLSearchParams();
        if (category && category !== 'All') params.append('category', category);
        if (query) params.append('q', query);
        if (sellerId) params.append('sellerId', sellerId);

        const response = await fetch(`${API_URL}/items?${params.toString()}`);
        if (!response.ok) throw new Error('Failed to fetch items');
        return response.json();
    },

    getItem: async (id: string) => {
        const response = await fetch(`${API_URL}/items/${id}`);
        if (!response.ok) throw new Error('Failed to fetch item');
        return response.json();
    },

    createItem: async (data: any) => {
        const response = await fetch(`${API_URL}/items`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });
        if (!response.ok) throw new Error('Failed to create item');
        return response.json();
    }
};
