// =============================================================
// auth.routes.ts — Authentication Routes
// =============================================================

import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';
import { authenticateToken } from '../middleware/auth.middleware';

const router = Router();

/**
 * @route   POST /api/auth/register
 * @desc    Register a new user (Citizen, Collector, Ward Member, Admin)
 * @access  Public
 */
router.post('/register', AuthController.register);

/**
 * @route   POST /api/auth/login
 * @desc    Authenticate user and get JWT token
 * @access  Public
 */
router.post('/login', AuthController.login);

/**
 * @route   GET /api/auth/me
 * @desc    Get currently logged-in user profile from MySQL
 * @access  Private (Requires valid JWT)
 */
router.get('/me', authenticateToken, AuthController.getMe);

export default router;
