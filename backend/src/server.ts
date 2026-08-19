// =============================================================
// server.ts — HTTP Server Entry Point & MySQL Connection Check
// =============================================================

import dotenv from 'dotenv';
dotenv.config();

import { createApp } from './app';
import prisma from './config/database';

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    // 1. Verify MySQL Database Connection
    console.log('⏳ Connecting to MySQL database at localhost:3306 (smartward_db)...');
    await prisma.$connect();
    console.log('✅ Connected to MySQL successfully!');

    // 2. Initialize Express Application
    const app = createApp();

    // 3. Start Listening
    const server = app.listen(PORT, () => {
      console.log('\n═══════════════════════════════════════════════════════════');
      console.log(`🚀 SmartWard Backend API Server running on port ${PORT}`);
      console.log(`📡 URL: http://localhost:${PORT}`);
      console.log(`🩺 Health Check: http://localhost:${PORT}/api/health`);
      console.log('═══════════════════════════════════════════════════════════\n');
    });

    // Graceful Shutdown Handlers
    const shutdown = async (signal: string) => {
      console.log(`\n🛑 Received ${signal}. Shutting down gracefully...`);
      server.close(async () => {
        await prisma.$disconnect();
        console.log('🔌 MySQL disconnected. Process terminated.');
        process.exit(0);
      });
    };

    process.on('SIGINT', () => shutdown('SIGINT'));
    process.on('SIGTERM', () => shutdown('SIGTERM'));
  } catch (error: any) {
    console.error('❌ Failed to start SmartWard backend server:', error.message);
    console.error('💡 Ensure MySQL is running on port 3306 and DATABASE_URL is configured in backend/.env');
    await prisma.$disconnect();
    process.exit(1);
  }
}

startServer();
