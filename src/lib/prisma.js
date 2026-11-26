// import { PrismaClient } from '@prisma/client';

// const globalForPrisma = globalThis;

// export const prisma = globalForPrisma.prisma ?? new PrismaClient();

// if (process.env.NODE_ENV !== 'production') {
//   globalForPrisma.prisma = prisma;
// }
// src/app/api/zadania/route.js
import { prisma } from '@/lib/prisma';
import { PrismaClient } from '@prisma/client';

export async function GET() {
  const zadania = await prisma.zadanie.findMany();
  return Response.json(zadania);
}

const globalForPrisma = globalThis;

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}
