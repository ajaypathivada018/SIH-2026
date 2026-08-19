// =============================================================
// user.service.ts — User Management Service
// =============================================================

import { Role } from '@prisma/client';
import prisma from '../config/database';
import { SafeUser } from '../types';

export class UserService {
  /**
   * Get all users (filterable by role or wardId)
   */
  static async getAllUsers(filters?: { role?: Role; wardId?: string }): Promise<SafeUser[]> {
    const where: any = {};
    if (filters?.role) where.role = filters.role;
    if (filters?.wardId) where.wardId = filters.wardId;

    const users = await prisma.user.findMany({
      where,
      include: { ward: true },
      orderBy: { createdAt: 'desc' },
    });

    return users.map(({ password: _, ...u }) => u);
  }

  /**
   * Get single user by ID
   */
  static async getUserById(id: string): Promise<SafeUser | null> {
    const user = await prisma.user.findUnique({
      where: { id },
      include: { ward: true },
    });

    if (!user) return null;
    const { password: _, ...safeUser } = user;
    return safeUser;
  }
}
