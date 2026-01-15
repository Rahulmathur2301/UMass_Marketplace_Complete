import express from 'express';
import cors from 'cors';
import { initDb } from './db';
import authRoutes from './routes/auth';
import itemRoutes from './routes/items';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/items', itemRoutes);

// Basic health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'UMass Marketplace API is running' });
});

// Initialize DB immediately for Vercel cold starts (async but we don't block export)
initDb().catch(console.error);

// Export for Vercel
export default app;

// Only listen if not creating a Vercel build (i.e., running locally)
if (require.main === module) {
    const startServer = async () => {
        try {
            await initDb();
            app.listen(PORT, () => {
                console.log(`Server running on http://localhost:${PORT}`);
            });
        } catch (error) {
            console.error('Failed to start server:', error);
        }
    };
    startServer();
}
