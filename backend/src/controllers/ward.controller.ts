// =============================================================
// ward.controller.ts — Ward HTTP Handlers
// =============================================================

import { Request, Response } from 'express';
import { WardService } from '../services/ward.service';
import { ApiResponse } from '../utils/apiResponse';

export class WardController {
  /**
   * GET /api/wards
   */
  static async getAllWards(req: Request, res: Response): Promise<void> {
    try {
      const wards = await WardService.getAllWards();
      ApiResponse.success(res, wards, 'Wards retrieved successfully');
    } catch (error: any) {
      ApiResponse.error(res, 'Failed to fetch wards', error.message, 500);
    }
  }

  /**
   * GET /api/wards/:id
   */
  static async getWardById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const ward = await WardService.getWardById(id);
      if (!ward) {
        ApiResponse.error(res, 'Ward not found', `No ward exists with ID '${id}'`, 404);
        return;
      }
      ApiResponse.success(res, ward, 'Ward details retrieved');
    } catch (error: any) {
      ApiResponse.error(res, 'Failed to fetch ward', error.message, 500);
    }
  }

  /**
   * POST /api/wards (Admin only)
   */
  static async createWard(req: Request, res: Response): Promise<void> {
    try {
      const { wardNumber, name, description } = req.body;
      if (!wardNumber || !name) {
        ApiResponse.error(res, 'Validation error', 'wardNumber and name are required', 400);
        return;
      }

      const ward = await WardService.createWard({
        wardNumber: Number(wardNumber),
        name,
        description,
      });

      ApiResponse.success(res, ward, 'Ward created successfully', 201);
    } catch (error: any) {
      ApiResponse.error(res, 'Failed to create ward', error.message, 400);
    }
  }
}
