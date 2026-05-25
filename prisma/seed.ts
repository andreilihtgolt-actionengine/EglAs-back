import { PrismaClient, Role } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main(): Promise<void> {
  const users = [
    {
      email: 'superadmin@eglas.local',
      name: 'Super Admin',
      role: Role.SUPER_ADMIN,
      password: 'password123',
    },
    {
      email: 'admin@eglas.local',
      name: 'Admin',
      role: Role.ADMIN,
      password: 'password123',
    },
    {
      email: 'user@eglas.local',
      name: 'User',
      role: Role.USER,
      password: 'password123',
    },
  ] as const;

  for (const item of users) {
    const passwordHash = await bcrypt.hash(item.password, 10);
    await prisma.user.upsert({
      where: { email: item.email },
      update: {
        name: item.name,
        role: item.role,
        passwordHash,
      },
      create: {
        email: item.email,
        name: item.name,
        role: item.role,
        passwordHash,
      },
    });
  }
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (error: unknown) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
