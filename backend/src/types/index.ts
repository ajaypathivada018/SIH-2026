// =============================================================
// types/index.ts — Shared Types and Interfaces
// =============================================================

import { Role, User, Ward } from '@prisma/client';
import { Request } from 'express';

// Re-export Prisma types
export { Role, User, Ward };

// JWT Payload
export interface JwtPayload {
  userId: string;
  role: Role;
  wardId: string | null;
  iat?: number;
  exp?: number;
}

// User without sensitive password field
export type SafeUser = Omit<User, 'password'> & {
  ward?: Ward | null;
};

// Authenticated Express Request with user data from DB
export interface AuthenticatedRequest extends Request {
  user?: SafeUser & {
    userId: string;
  };
}

// Standard API Response Formats
export interface ApiResponseSuccess<T = unknown> {
  success: true;
  message: string;
  data: T;
}

export interface ApiResponseError {
  success: false;
  message: string;
  error?: string;
}

export type ApiResponse<T = unknown> = ApiResponseSuccess<T> | ApiResponseError;

// Register DTO
export interface RegisterDTO {
  name: string;
  email: string;
  password: string;
  phone?: string;
  role?: Role;
  wardId?: string;
  wardNumber?: number;
}

// Login DTO
export interface LoginDTO {
  email: string;
  password: string;
}

// Auth Response with Token
export interface AuthResponseData {
  token: string;
  user: SafeUser;
}
