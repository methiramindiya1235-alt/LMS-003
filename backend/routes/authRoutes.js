
import express from 'express';

import {
    registerStudent,
    registerTeacher,
    login
} from '../controllers/authController.js';

import {
    verifyStudent
} from '../middleware/authMiddleware.js';

const router = express.Router();

// Registration
router.post('/register/student', registerStudent);
router.post('/register/teacher', registerTeacher);

// Login
router.post('/login', login);

// Student authentication test
router.get('/student-check', verifyStudent, (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Student authenticated successfully.',
        user: req.user
    });
});

export default router;
