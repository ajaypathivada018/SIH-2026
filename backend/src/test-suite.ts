// =============================================================
// test-suite.ts — Automated Verification Test Suite
// Verifies DB Connection, Registration, Login, Token, and Roles
// =============================================================

import prisma from './config/database';
import { AuthService } from './services/auth.service';
import { Role } from '@prisma/client';
import { verifyToken } from './utils/jwt';

async function runTests() {
  console.log('🧪 Starting SmartWard Backend Automated Verification...\n');

  try {
    // 1. Test MySQL Connection
    console.log('1️⃣ Testing MySQL connection...');
    await prisma.$connect();
    const result = await prisma.$queryRaw`SELECT 1 as test, DATABASE() as db_name, VERSION() as mysql_ver`;
    console.log('  ✅ MySQL connected successfully!', result);

    // 2. Count Wards and Users
    const wardCount = await prisma.ward.count();
    const userCount = await prisma.user.count();
    console.log(`  📊 Existing Data: ${wardCount} wards, ${userCount} users in MySQL\n`);

    // 3. Test Registration
    const testEmail = `test_citizen_${Date.now()}@smartward.gov.in`;
    console.log(`2️⃣ Testing Registration with: ${testEmail}...`);
    const regResult = await AuthService.register({
      name: 'Verification Test Citizen',
      email: testEmail,
      password: 'TestPassword@123',
      phone: '+91-9999900000',
      role: Role.CITIZEN,
      wardNumber: 1,
    });
    console.log(`  ✅ Registered successfully: ID=${regResult.user.id}, Role=${regResult.user.role}`);
    console.log(`  🔑 Token generated: ${regResult.token.substring(0, 25)}...\n`);

    // 4. Test Login
    console.log('3️⃣ Testing Login...');
    const loginResult = await AuthService.login({
      email: testEmail,
      password: 'TestPassword@123',
    });
    console.log(`  ✅ Login successful: User=${loginResult.user.name}, Ward=${loginResult.user.ward?.name}`);

    // 5. Test JWT Verification
    console.log('4️⃣ Testing JWT verification & payload...');
    const decoded = verifyToken(loginResult.token);
    console.log(`  ✅ Decoded JWT: userId=${decoded.userId}, role=${decoded.role}, wardId=${decoded.wardId}`);

    // 6. Test GET /api/auth/me
    console.log('5️⃣ Testing Get Current User Profile (AuthService.getMe)...');
    const me = await AuthService.getMe(decoded.userId);
    console.log(`  ✅ Profile retrieved from MySQL: ${me.name} (${me.email}) - Ward: ${me.ward?.name}\n`);

    // 7. Clean up test user
    await prisma.user.delete({ where: { id: regResult.user.id } });
    console.log('  🧹 Cleaned up temporary test user.\n');

    console.log('═══════════════════════════════════════════════════════════');
    console.log('🎉 ALL BACKEND TESTS PASSED SUCCESSFULLY ON MYSQL!');
    console.log('═══════════════════════════════════════════════════════════');
  } catch (error: any) {
    console.error('❌ Test failed:', error.message);
  } finally {
    await prisma.$disconnect();
  }
}

runTests();
