
import express from 'express';

import {
    registerStudent,
    registerTeacher
} from '../controllers/authController.js';

const router = express.Router();

// Student registration
router.post('/register/student', registerStudent);

// Teacher registration
router.post('/register/teacher', registerTeacher);

export default router;
