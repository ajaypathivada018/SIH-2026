// =============================================================
// ward.routes.ts — Ward Management Routes
// =============================================================

import { Router } from 'express';
import { Role } from '@prisma/client';
import { WardController } from '../controllers/ward.controller';
import { authenticateToken, authorizeRoles } from '../middleware/auth.middleware';

const router = Router();

/**
 * @route   GET /api/wards
 * @desc    Get all wards
 * @access  Public
 */
router.get('/', WardController.getAllWards);

/**
 * @route   GET /api/wards/:id
 * @desc    Get ward by ID
 * @access  Public
 */
router.get('/:id', WardController.getWardById);

/**
 * @route   POST /api/wards
 * @desc    Create a new ward
 * @access  Private (ADMIN only)
 */
router.post('/', authenticateToken, authorizeRoles(Role.ADMIN), WardController.createWard);

export default router;
