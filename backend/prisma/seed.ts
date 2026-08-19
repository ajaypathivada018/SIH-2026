// =============================================================
// SmartWard – Prisma Seed Script (MySQL)
// Inserts realistic demo wards and users using upsert
// =============================================================

import { PrismaClient, Role } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

const SALT_ROUNDS = 10;

async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, SALT_ROUNDS);
}

async function main() {
  console.log('🌱 Starting SmartWard database seed (MySQL)...\n');

  // ============================================================
  // 1. Seed 5 Wards (using upsert by wardNumber)
  // ============================================================
  console.log('🏙️  Seeding 5 Wards...');

  const wardData = [
    {
      wardNumber: 1,
      name: 'Ward 1 — Indira Nagar North',
      description: 'High-density residential and commercial zone with established daily waste pickup routes.',
    },
    {
      wardNumber: 2,
      name: 'Ward 2 — Koramangala West',
      description: 'Mixed residential sector with commercial food hubs and high wet waste volume.',
    },
    {
      wardNumber: 3,
      name: 'Ward 3 — MVP Colony',
      description: 'Large residential colony with focus on segregation compliance and hotspot remediation.',
    },
    {
      wardNumber: 4,
      name: 'Ward 4 — Electronics City',
      description: 'Technology corridor and gated townships with mechanized collection system.',
    },
    {
      wardNumber: 5,
      name: 'Ward 5 — Green Valley',
      description: 'Eco-sensitive residential sector with active citizen compost initiatives.',
    },
  ];

  const wards = [];
  for (const w of wardData) {
    const ward = await prisma.ward.upsert({
      where: { wardNumber: w.wardNumber },
      update: {
        name: w.name,
        description: w.description,
      },
      create: {
        wardNumber: w.wardNumber,
        name: w.name,
        description: w.description,
      },
    });
    wards.push(ward);
    console.log(`  ✓ Ward ${ward.wardNumber}: ${ward.name}`);
  }

  console.log('✅ All 5 wards created/verified.\n');

  // ============================================================
  // 2. Hash Demo Passwords
  // ============================================================
  console.log('🔐 Hashing demo passwords with bcrypt...');
  const adminPasswordHash = await hashPassword('Admin@2026');
  const wardMemberPasswordHash = await hashPassword('WardMember@2026');
  const collectorPasswordHash = await hashPassword('Collector@2026');
  const citizenPasswordHash = await hashPassword('Citizen@2026');

  // ============================================================
  // 3. Seed Demo Users (using upsert by unique email)
  // ============================================================
  console.log('👤 Seeding demo users...');

  // ── 1. ADMIN USER (wardId = null) ──────────────────────────
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@smartward.gov.in' },
    update: {
      name: 'Rajesh Kumar (Municipal Admin)',
      password: adminPasswordHash,
      phone: '+91-9876500001',
      role: Role.ADMIN,
      wardId: null,
    },
    create: {
      name: 'Rajesh Kumar (Municipal Admin)',
      email: 'admin@smartward.gov.in',
      password: adminPasswordHash,
      phone: '+91-9876500001',
      role: Role.ADMIN,
      wardId: null,
    },
  });
  console.log(`  ✓ Admin: ${adminUser.email} (Role: ${adminUser.role})`);

  // ── 2. WARD MEMBER USER (Ward 1) ───────────────────────────
  const wardMemberUser = await prisma.user.upsert({
    where: { email: 'wardmember@smartward.gov.in' },
    update: {
      name: 'Anita Sharma (Ward 1 Councillor)',
      password: wardMemberPasswordHash,
      phone: '+91-9876500002',
      role: Role.WARD_MEMBER,
      wardId: wards[0].id,
    },
    create: {
      name: 'Anita Sharma (Ward 1 Councillor)',
      email: 'wardmember@smartward.gov.in',
      password: wardMemberPasswordHash,
      phone: '+91-9876500002',
      role: Role.WARD_MEMBER,
      wardId: wards[0].id,
    },
  });
  console.log(`  ✓ Ward Member: ${wardMemberUser.email} (Role: ${wardMemberUser.role}, Ward: ${wards[0].wardNumber})`);

  // ── 3. COLLECTOR USER (Ward 1) ─────────────────────────────
  const collectorUser = await prisma.user.upsert({
    where: { email: 'collector@smartward.gov.in' },
    update: {
      name: 'Suresh V. (Sanitation Field Lead)',
      password: collectorPasswordHash,
      phone: '+91-9876500003',
      role: Role.COLLECTOR,
      wardId: wards[0].id,
    },
    create: {
      name: 'Suresh V. (Sanitation Field Lead)',
      email: 'collector@smartward.gov.in',
      password: collectorPasswordHash,
      phone: '+91-9876500003',
      role: Role.COLLECTOR,
      wardId: wards[0].id,
    },
  });
  console.log(`  ✓ Collector: ${collectorUser.email} (Role: ${collectorUser.role}, Ward: ${wards[0].wardNumber})`);

  // ── 4. CITIZEN USER (Ward 1) ───────────────────────────────
  const citizenUser = await prisma.user.upsert({
    where: { email: 'citizen@smartward.gov.in' },
    update: {
      name: 'Dheeraj Kumar (Resident)',
      password: citizenPasswordHash,
      phone: '+91-9876500004',
      role: Role.CITIZEN,
      wardId: wards[0].id,
    },
    create: {
      name: 'Dheeraj Kumar (Resident)',
      email: 'citizen@smartward.gov.in',
      password: citizenPasswordHash,
      phone: '+91-9876500004',
      role: Role.CITIZEN,
      wardId: wards[0].id,
    },
  });
  console.log(`  ✓ Citizen: ${citizenUser.email} (Role: ${citizenUser.role}, Ward: ${wards[0].wardNumber})`);

  console.log('\n═══════════════════════════════════════════════════════════');
  console.log('✅ DATABASE SEED COMPLETE (MySQL — smartward_db)');
  console.log('═══════════════════════════════════════════════════════════');
  console.log('📋 DEMO LOGIN CREDENTIALS:');
  console.log('-----------------------------------------------------------');
  console.log('  1. ADMIN:');
  console.log('     Email:    admin@smartward.gov.in');
  console.log('     Password: Admin@2026');
  console.log('     Role:     ADMIN (Municipality-Wide Access)');
  console.log('-----------------------------------------------------------');
  console.log('  2. WARD MEMBER:');
  console.log('     Email:    wardmember@smartward.gov.in');
  console.log('     Password: WardMember@2026');
  console.log('     Role:     WARD_MEMBER (Ward 1 Scoped)');
  console.log('-----------------------------------------------------------');
  console.log('  3. COLLECTOR:');
  console.log('     Email:    collector@smartward.gov.in');
  console.log('     Password: Collector@2026');
  console.log('     Role:     COLLECTOR (Ward 1 Field Operations)');
  console.log('-----------------------------------------------------------');
  console.log('  4. CITIZEN:');
  console.log('     Email:    citizen@smartward.gov.in');
  console.log('     Password: Citizen@2026');
  console.log('     Role:     CITIZEN (Resident Portal)');
  console.log('═══════════════════════════════════════════════════════════\n');
}

main()
  .catch((e) => {
    console.error('❌ Error executing MySQL seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
