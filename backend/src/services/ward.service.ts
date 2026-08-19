// =============================================================
// ward.service.ts — Ward Data Management Service
// =============================================================

import prisma from '../config/database';
import { Ward } from '@prisma/client';

export class WardService {
  /**
   * Get all wards with user counts
   */
  static async getAllWards(): Promise<Ward[]> {
    return prisma.ward.findMany({
      orderBy: { wardNumber: 'asc' },
      include: {
        _count: {
          select: { users: true },
        },
      },
    });
  }

  /**
   * Get single ward by ID
   */
  static async getWardById(id: string): Promise<Ward | null> {
    return prisma.ward.findUnique({
      where: { id },
      include: {
        users: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
            phone: true,
            createdAt: true,
          },
        },
      },
    });
  }

  /**
   * Get single ward by ward number
   */
  static async getWardByNumber(wardNumber: number): Promise<Ward | null> {
    return prisma.ward.findUnique({
      where: { wardNumber },
      include: {
        _count: {
          select: { users: true },
        },
      },
    });
  }

  /**
   * Create a new ward (Admin only)
   */
  static async createWard(data: { wardNumber: number; name: string; description?: string }): Promise<Ward> {
    const existing = await prisma.ward.findUnique({
      where: { wardNumber: data.wardNumber },
    });

    if (existing) {
      throw new Error(`Ward Number ${data.wardNumber} already exists`);
    }

    return prisma.ward.create({
      data: {
        wardNumber: data.wardNumber,
        name: data.name.trim(),
        description: data.description ? data.description.trim() : null,
      },
    });
  }
}
