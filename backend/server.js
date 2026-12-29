
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import db from './config/database.js';
import authRoutes from './routes/authRoutes.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Authentication routes
app.use('/api/auth', authRoutes);

// Home API
app.get('/', (req, res) => {
    res.json({
        message: 'Smart Tuition Manager Backend is running!'
    });
});

// Database connection test
app.get('/api/db-check', async (req, res) => {

    try {
        const [result] = await db.query(
            'SELECT DATABASE() AS database_name'
        );

        res.status(200).json({
            success: true,
            message: 'Database connected successfully!',
            database: result[0].database_name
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

app.listen(PORT, async () => {

    console.log(`Server running on http://localhost:${PORT}`);

    try {
        const connection = await db.getConnection();

        console.log('MySQL connected successfully!');

        connection.release();

    } catch (error) {
        console.error('MySQL connection failed:', error.message);
    }
});
