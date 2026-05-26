import { Prisma, PrismaClient, Role } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

const SEED_USERS = [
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

const SEED_PRODUCTS = [
  {
    id: '00000000-0000-4000-8000-000000000001',
    title: 'EGLAS Starter Pack',
    description: 'Базовый пакет для старта работы с платформой.',
    price: new Prisma.Decimal('99.99'),
    imageUrl: null,
  },
  {
    id: '00000000-0000-4000-8000-000000000002',
    title: 'EGLAS Pro',
    description: 'Расширенный набор возможностей для активных пользователей.',
    price: new Prisma.Decimal('199.99'),
    imageUrl: null,
  },
  {
    id: '00000000-0000-4000-8000-000000000003',
    title: 'EGLAS Enterprise',
    description: 'Корпоративное решение с расширенной поддержкой.',
    price: new Prisma.Decimal('499.99'),
    imageUrl: null,
  },
  {
    id: '00000000-0000-4000-8000-000000000004',
    title: 'EGLAS Support Plan',
    description: 'Годовая подписка на техническую поддержку.',
    price: new Prisma.Decimal('49.99'),
    imageUrl: null,
  },
] as const;

async function seedUsers(): Promise<void> {
  for (const item of SEED_USERS) {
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

async function seedProducts(): Promise<void> {
  for (const item of SEED_PRODUCTS) {
    await prisma.product.upsert({
      where: { id: item.id },
      update: {
        title: item.title,
        description: item.description,
        price: item.price,
        imageUrl: item.imageUrl,
      },
      create: {
        id: item.id,
        title: item.title,
        description: item.description,
        price: item.price,
        imageUrl: item.imageUrl,
      },
    });
  }
}

async function main(): Promise<void> {
  await seedUsers();
  await seedProducts();
  console.log(`Seeded ${SEED_USERS.length} users and ${SEED_PRODUCTS.length} products.`);
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (error: unknown) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
