// =============================================================
// auth.service.ts — Authentication Business Logic
// =============================================================

import { Role } from '@prisma/client';
import prisma from '../config/database';
import { hashPassword, comparePassword } from '../utils/password';
import { generateToken } from '../utils/jwt';
import { RegisterDTO, LoginDTO, AuthResponseData, SafeUser } from '../types';

export class AuthService {
  /**
   * Register a new user in MySQL
   */
  static async register(dto: RegisterDTO): Promise<AuthResponseData> {
    const { name, email, password, phone, role = Role.CITIZEN, wardId, wardNumber } = dto;

    // 1. Check if email already exists in MySQL
    const existingUser = await prisma.user.findUnique({
      where: { email: email.toLowerCase().trim() },
    });

    if (existingUser) {
      throw new Error(`Email '${email}' is already registered in the system`);
    }

    // 2. Resolve or validate ward if provided
    let resolvedWardId: string | null = null;

    if (role === Role.ADMIN) {
      resolvedWardId = null; // Admin has no specific ward
    } else if (wardId) {
      const ward = await prisma.ward.findUnique({ where: { id: wardId } });
      if (!ward) {
        throw new Error(`Ward with ID '${wardId}' does not exist`);
      }
      resolvedWardId = ward.id;
    } else if (wardNumber !== undefined && wardNumber !== null) {
      const ward = await prisma.ward.findUnique({ where: { wardNumber: Number(wardNumber) } });
      if (!ward) {
        throw new Error(`Ward number ${wardNumber} does not exist`);
      }
      resolvedWardId = ward.id;
    }

    // 3. Hash password using bcrypt
    const hashedPassword = await hashPassword(password);

    // 4. Create user in MySQL
    const newUser = await prisma.user.create({
      data: {
        name: name.trim(),
        email: email.toLowerCase().trim(),
        password: hashedPassword,
        phone: phone ? phone.trim() : null,
        role: role as Role,
        wardId: resolvedWardId,
      },
      include: {
        ward: true,
      },
    });

    // 5. Generate JWT token
    const token = generateToken({
      userId: newUser.id,
      role: newUser.role,
      wardId: newUser.wardId,
    });

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password: _, ...safeUser } = newUser;

    return {
      token,
      user: safeUser as SafeUser,
    };
  }

  /**
   * Login user by validating email and password against MySQL
   */
  static async login(dto: LoginDTO): Promise<AuthResponseData> {
    const { email, password } = dto;

    // 1. Find user from MySQL
    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase().trim() },
      include: { ward: true },
    });

    if (!user) {
      throw new Error('Invalid email or password');
    }

    // 2. Compare password hash
    const isPasswordValid = await comparePassword(password, user.password);
    if (!isPasswordValid) {
      throw new Error('Invalid email or password');
    }

    // 3. Generate JWT
    const token = generateToken({
      userId: user.id,
      role: user.role,
      wardId: user.wardId,
    });

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password: _, ...safeUser } = user;

    return {
      token,
      user: safeUser as SafeUser,
    };
  }

  /**
   * Get current authenticated user details from MySQL
   */
  static async getMe(userId: string): Promise<SafeUser> {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        ward: true,
      },
    });

    if (!user) {
      throw new Error('User not found in database');
    }

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password: _, ...safeUser } = user;
    return safeUser as SafeUser;
  }
}
