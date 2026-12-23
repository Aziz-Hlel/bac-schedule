import prisma from '@/db';
import logServiceConnect from '../utils/logServiceConnect';

const isPrismaConnected = async () => {
  try {
    // Not $connect(): with a driver adapter it is lazy and succeeds even when Postgres is down.
    await prisma.$queryRaw`SELECT 1`;
    logServiceConnect('Prisma');
  } catch (error) {
    console.error('❌ Prisma connection error:', error);
    process.exit(1);
  }
};

export default isPrismaConnected;
