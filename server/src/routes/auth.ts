import express from 'express';
import { getDb } from '../db';
import { v4 as uuidv4 } from 'uuid';

const router = express.Router();

router.post('/login', async (req, res) => {
    const { email, name } = req.body;

    if (!email || !email.endsWith('@umass.edu')) {
        return res.status(400).json({ error: 'Please use a valid UMass email address (@umass.edu)' });
    }

    try {
        const db = getDb();
        let user = await db.get('SELECT * FROM users WHERE email = ?', [email]);

        if (!user) {
            const id = uuidv4();
            const joinedAt = new Date().toISOString();
            await db.run(
                'INSERT INTO users (id, email, name, isVerified, joinedAt) VALUES (?, ?, ?, 1, ?)',
                [id, email, name || email.split('@')[0], joinedAt]
            );
            user = await db.get('SELECT * FROM users WHERE id = ?', [id]);
        }

        res.json({ user });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

export default router;
