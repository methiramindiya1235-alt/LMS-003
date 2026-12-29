import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import db from './config/database.js';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Home route
app.get('/', (req, res) => {
    res.json({
        message: 'Smart Tuition Manager Backend is running!'
    });
});

// Test database connection
app.get('/api/db-check', async (req, res) => {

    try {
        const [result] = await db.query('SELECT 1 AS result');

        res.status(200).json({
            success: true,
            message: 'MySQL database connected successfully!',
            database_test: result[0]
        });

    } catch (error) {

        console.error('Database error:', error.message);

        res.status(500).json({
            success: false,
            message: 'Database connection failed'
        });
    }
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});