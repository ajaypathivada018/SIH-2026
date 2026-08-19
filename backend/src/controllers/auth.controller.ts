// =============================================================
// auth.controller.ts — Authentication HTTP Handlers
// =============================================================

import { Request, Response } from 'express';
import { AuthService } from '../services/auth.service';
import { ApiResponse } from '../utils/apiResponse';
import { RegisterDTO, LoginDTO } from '../types';

export class AuthController {
  /**
   * POST /api/auth/register
   * 1. Validates input
   * 2. Checks email in MySQL
   * 3. Hashes password using bcrypt
   * 4. Stores user in MySQL
   * 5. Returns JWT and user information (without password)
   */
  static async register(req: Request, res: Response): Promise<void> {
    try {
      const { name, email, password, phone, role, wardId, wardNumber }: RegisterDTO = req.body;

      // Basic input validation
      if (!name || !name.trim()) {
        ApiResponse.error(res, 'Validation failed', 'Name is required', 400);
        return;
      }
      if (!email || !email.trim()) {
        ApiResponse.error(res, 'Validation failed', 'Email is required', 400);
        return;
      }
      if (!password || password.length < 6) {
        ApiResponse.error(
          res,
          'Validation failed',
          'Password must be at least 6 characters long',
          400
        );
        return;
      }

      const result = await AuthService.register({
        name,
        email,
        password,
        phone,
        role,
        wardId,
        wardNumber,
      });

      ApiResponse.success(
        res,
        result,
        'User registration successful. Welcome to SmartWard!',
        201
      );
    } catch (error: any) {
      ApiResponse.error(
        res,
        'Registration failed',
        error.message || 'Unable to complete user registration',
        400
      );
    }
  }

  /**
   * POST /api/auth/login
   * 1. Finds user from MySQL
   * 2. Compares password with bcrypt
   * 3. Generates JWT
   * 4. Returns JWT and user information
   */
  static async login(req: Request, res: Response): Promise<void> {
    try {
      const { email, password }: LoginDTO = req.body;

      if (!email || !password) {
        ApiResponse.error(
          res,
          'Validation failed',
          'Both email and password are required',
          400
        );
        return;
      }

      const result = await AuthService.login({ email, password });

      ApiResponse.success(
        res,
        result,
        `Welcome back, ${result.user.name}! Login successful.`,
        200
      );
    } catch (error: any) {
      ApiResponse.error(
        res,
        'Login failed',
        error.message || 'Invalid credentials',
        401
      );
    }
  }

  /**
   * GET /api/auth/me
   * Returns current authenticated user record directly from MySQL
   */
  static async getMe(req: Request, res: Response): Promise<void> {
    try {
      if (!req.user || !req.user.userId) {
        ApiResponse.error(res, 'Unauthorized', 'User not authenticated', 401);
        return;
      }

      const user = await AuthService.getMe(req.user.userId);
      ApiResponse.success(res, user, 'User profile retrieved successfully');
    } catch (error: any) {
      ApiResponse.error(
        res,
        'Failed to fetch user profile',
        error.message || 'Internal error',
        500
      );
    }
  }
}
