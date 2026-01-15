import express from 'express';
import { getDb } from '../db';
import { v4 as uuidv4 } from 'uuid';

const router = express.Router();

// Get all items with filters
router.get('/', async (req, res) => {
    const { category, q } = req.query;
    const db = getDb();

    let query = 'SELECT items.*, users.name as sellerName FROM items JOIN users ON items.sellerId = users.id WHERE 1=1';
    const params: any[] = [];

    if (category && category !== 'All') {
        query += ' AND category = ?';
        params.push(category);
    }

    if (q) {
        query += ' AND (title LIKE ? OR description LIKE ?)';
        params.push(`%${q}%`, `%${q}%`);
    }

    if (req.query.sellerId) {
        query += ' AND sellerId = ?';
        params.push(req.query.sellerId);
    }

    query += ' ORDER BY createdAt DESC';

    try {
        const items = await db.all(query, params);
        // Parse images JSON
        const parsedItems = items.map(item => ({
            ...item,
            images: JSON.parse(item.images || '[]')
        }));
        res.json(parsedItems);
    } catch (error) {
        console.error('Get items error:', error);
        res.status(500).json({ error: 'Failed to fetch items' });
    }
});

// Get item by ID
router.get('/:id', async (req, res) => {
    const { id } = req.params;
    const db = getDb();

    try {
        const item = await db.get(
            'SELECT items.*, users.name as sellerName, users.isVerified FROM items JOIN users ON items.sellerId = users.id WHERE items.id = ?',
            [id]
        );

        if (!item) {
            return res.status(404).json({ error: 'Item not found' });
        }

        res.json({
            ...item,
            images: JSON.parse(item.images || '[]')
        });
    } catch (error) {
        res.status(500).json({ error: 'Error fetching item' });
    }
});

// Create new item
router.post('/', async (req, res) => {
    const { sellerId, title, description, price, category, condition, images } = req.body;

    if (!sellerId || !title || !price) {
        return res.status(400).json({ error: 'Missing required fields' });
    }

    const id = uuidv4();
    const createdAt = new Date().toISOString();
    const status = 'Available';

    try {
        const db = getDb();
        await db.run(
            `INSERT INTO items (id, sellerId, title, description, price, category, condition, images, status, createdAt) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [id, sellerId, title, description, price, category, condition, JSON.stringify(images || []), status, createdAt]
        );

        res.status(201).json({ id, message: 'Item created successfully' });
    } catch (error) {
        console.error('Create item error:', error);
        res.status(500).json({ error: 'Failed to create item' });
    }
});

export default router;
