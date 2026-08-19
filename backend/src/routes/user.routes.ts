// =============================================================
// user.routes.ts — User Management Routes
// =============================================================

import { Router } from 'express';
import { Role } from '@prisma/client';
import { UserController } from '../controllers/user.controller';
import { authenticateToken, authorizeRoles } from '../middleware/auth.middleware';

const router = Router();

/**
 * @route   GET /api/users
 * @desc    Get all users (Filter by role or wardId)
 * @access  Private (ADMIN, WARD_MEMBER)
 */
router.get(
  '/',
  authenticateToken,
  authorizeRoles(Role.ADMIN, Role.WARD_MEMBER),
  UserController.getAllUsers
);

/**
 * @route   GET /api/users/:id
 * @desc    Get single user by ID
 * @access  Private (Authenticated users)
 */
router.get('/:id', authenticateToken, UserController.getUserById);

export default router;
