// =============================================================
// user.controller.ts — User Management HTTP Handlers
// =============================================================

import { Request, Response } from 'express';
import { Role } from '@prisma/client';
import { UserService } from '../services/user.service';
import { ApiResponse } from '../utils/apiResponse';

export class UserController {
  /**
   * GET /api/users
   */
  static async getAllUsers(req: Request, res: Response): Promise<void> {
    try {
      const { role, wardId } = req.query;
      const users = await UserService.getAllUsers({
        role: role as Role | undefined,
        wardId: wardId as string | undefined,
      });
      ApiResponse.success(res, users, 'Users retrieved successfully');
    } catch (error: any) {
      ApiResponse.error(res, 'Failed to fetch users', error.message, 500);
    }
  }

  /**
   * GET /api/users/:id
   */
  static async getUserById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const user = await UserService.getUserById(id);
      if (!user) {
        ApiResponse.error(res, 'User not found', `No user exists with ID '${id}'`, 404);
        return;
      }
      ApiResponse.success(res, user, 'User details retrieved');
    } catch (error: any) {
      ApiResponse.error(res, 'Failed to fetch user', error.message, 500);
    }
  }
}
