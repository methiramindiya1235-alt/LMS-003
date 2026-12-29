
import db from '../config/database.js';
import bcrypt from 'bcryptjs';

// Common registration function
const createAccount = async (req, res, role) => {
    const {
        full_name,
        email,
        password,
        phone,
        specialization
    } = req.body;

    // 1. Validate required fields
    if (!full_name || !email || !password) {
        return res.status(400).json({
            success: false,
            message: 'Name, email and password are required.'
        });
    }

    // 2. Validate input
    if (typeof full_name !== 'string' ||
        typeof email !== 'string' ||
        typeof password !== 'string') {
        return res.status(400).json({
            success: false,
            message: 'Invalid input.'
        });
    }

    const cleanName = full_name.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (cleanName.length < 2 || cleanName.length > 150) {
        return res.status(400).json({
            success: false,
            message: 'Name must contain 2 to 150 characters.'
        });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
        return res.status(400).json({
            success: false,
            message: 'Please enter a valid email address.'
        });
    }

    if (password.length < 8 ||
        Buffer.byteLength(password, 'utf8') > 72) {
        return res.status(400).json({
            success: false,
            message: 'Password must be at least 8 characters and no more than 72 bytes.'
        });
    }

    // 3. Hash the password
    let passwordHash;

    try {
        passwordHash = await bcrypt.hash(password, 12);
    } catch (error) {
        console.error('Password hashing error:', error.message);

        return res.status(500).json({
            success: false,
            message: 'Could not process registration.'
        });
    }

    let connection;

    try {
        // 4. Start database transaction
        connection = await db.getConnection();
        await connection.beginTransaction();

        // 5. Insert common user information
        const [userResult] = await connection.execute(
            `INSERT INTO users
            (full_name, email, password_hash, role)
            VALUES (?, ?, ?, ?)`,
            [cleanName, cleanEmail, passwordHash, role]
        );

        const userId = userResult.insertId;

        // 6. Insert role-specific information
        if (role === 'teacher') {
            await connection.execute(
                `INSERT INTO teachers
                (user_id, phone, specialization)
                VALUES (?, ?, ?)`,
                [
                    userId,
                    phone || null,
                    specialization || null
                ]
            );
        } else {
            await connection.execute(
                `INSERT INTO students
                (user_id, phone)
                VALUES (?, ?)`,
                [userId, phone || null]
            );
        }

        // 7. Save both inserts together
        await connection.commit();

        return res.status(201).json({
            success: true,
            message: `${role} account created successfully.`,
            user: {
                user_id: userId,
                full_name: cleanName,
                email: cleanEmail,
                role: role
            }
        });

    } catch (error) {

        // Undo changes if registration fails
        if (connection) {
            await connection.rollback();
        }

        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                success: false,
                message: 'This email address is already registered.'
            });
        }

        console.error('Registration error:', error.message);

        return res.status(500).json({
            success: false,
            message: 'Registration failed. Please try again.'
        });

    } finally {
        if (connection) {
            connection.release();
        }
    }
};

// Student registration
export const registerStudent = (req, res) => {
    return createAccount(req, res, 'student');
};

// Teacher registration
export const registerTeacher = (req, res) => {
    return createAccount(req, res, 'teacher');
};
