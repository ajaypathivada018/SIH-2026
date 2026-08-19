// =============================================================
// apiResponse.ts — Standardized API Response Utilities
// =============================================================

import { Response } from 'express';
import { ApiResponseSuccess, ApiResponseError } from '../types';

export class ApiResponse {
  static success<T>(
    res: Response,
    data: T,
    message = 'Operation successful',
    statusCode = 200
  ): Response<ApiResponseSuccess<T>> {
    return res.status(statusCode).json({
      success: true,
      message,
      data,
    });
  }

  static error(
    res: Response,
    message = 'An error occurred',
    error?: string,
    statusCode = 400
  ): Response<ApiResponseError> {
    return res.status(statusCode).json({
      success: false,
      message,
      ...(error ? { error } : {}),
    });
  }
}
