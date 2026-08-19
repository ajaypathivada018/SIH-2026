// =============================================================
// auth.middleware.ts — Authentication and Role Authorization
// Validates JWT against MySQL database directly
// =============================================================

import { Request, Response, NextFunction } from 'express';
import { Role } from '@prisma/client';
import { verifyToken } from '../utils/jwt';
import { ApiResponse } from '../utils/apiResponse';
import prisma from '../config/database';

/**
 * Middleware to authenticate requests using JWT Bearer token
 * Fetches and verifies user state directly from MySQL database
 */
export const authenticateToken = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      ApiResponse.error(
        res,
        'Authentication required',
        'Authorization header missing or invalid format (Bearer token expected)',
        401
      );
      return;
    }

    const token = authHeader.split(' ')[1];
    if (!token) {
      ApiResponse.error(res, 'Authentication token missing', 'No token provided', 401);
      return;
    }

    // Verify JWT signature and expiration
    const decoded = verifyToken(token);

    // Fetch fresh user from MySQL database (do not trust stale token payload)
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      include: { ward: true },
    });

    if (!user) {
      ApiResponse.error(
        res,
        'User not found or session invalid',
        'User associated with this token no longer exists in MySQL',
        401
      );
      return;
    }

    // Strip password and attach safe user object to request
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password: _, ...safeUser } = user;
    req.user = {
      ...safeUser,
      userId: user.id,
    };

    next();
  } catch (error: any) {
    if (error.name === 'TokenExpiredError') {
      ApiResponse.error(res, 'Token expired', 'Please log in again', 401);
      return;
    }
    if (error.name === 'JsonWebTokenError') {
      ApiResponse.error(res, 'Invalid token', 'Token verification failed', 401);
      return;
    }
    ApiResponse.error(res, 'Authentication error', error.message || 'Internal error', 500);
  }
};

/**
 * Middleware to authorize requests based on user roles
 * @param allowedRoles List of roles permitted to access the route
 */
export const authorizeRoles = (...allowedRoles: Role[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      ApiResponse.error(res, 'Unauthorized', 'User context not established', 401);
      return;
    }

    if (!allowedRoles.includes(req.user.role)) {
      ApiResponse.error(
        res,
        'Access Forbidden',
        `Role '${req.user.role}' is not authorized to access this resource. Required: [${allowedRoles.join(', ')}]`,
        403
      );
      return;
    }

    next();
  };
};

/**
 * Middleware to check Ward scope access:
 * - ADMIN: Access all wards
 * - WARD_MEMBER / COLLECTOR: Access own ward only
 * - CITIZEN: Access own ward only
 */
export const enforceWardScope = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  if (!req.user) {
    ApiResponse.error(res, 'Unauthorized', 'User not authenticated', 401);
    return;
  }

  // Admin has global municipality access
  if (req.user.role === Role.ADMIN) {
    return next();
  }

  const requestedWardId = req.params.wardId || req.query.wardId || req.body.wardId;

  if (requestedWardId && req.user.wardId && requestedWardId !== req.user.wardId) {
    ApiResponse.error(
      res,
      'Access Forbidden: Ward Scope Violation',
      `You are assigned to Ward ID '${req.user.wardId}' and cannot access data for Ward ID '${requestedWardId}'`,
      403
    );
    return;
  }

  next();
};
