// =============================================================
// routes/index.ts — Master Router
// =============================================================

import { Router } from 'express';
import authRoutes from './auth.routes';
import wardRoutes from './ward.routes';
import userRoutes from './user.routes';
import prisma from '../config/database';
import { ApiResponse } from '../utils/apiResponse';

const router = Router();

// Health Check Endpoint
router.get('/health', async (req, res) => {
  try {
    // Check MySQL database connection with raw query
    await prisma.$queryRaw`SELECT 1`;
    ApiResponse.success(
      res,
      {
        status: 'UP',
        database: 'MySQL (smartward_db)',
        timestamp: new Date().toISOString(),
      },
      'SmartWard Backend API is healthy and connected to MySQL'
    );
  } catch (error: any) {
    ApiResponse.error(
      res,
      'SmartWard Backend is degraded: MySQL connection failed',
      error.message,
      503
    );
  }
});

// Module routes
router.use('/auth', authRoutes);
router.use('/wards', wardRoutes);
router.use('/users', userRoutes);

export default router;
