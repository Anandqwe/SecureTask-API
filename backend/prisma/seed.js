/**
 * prisma/seed.js
 * Seeds the database with an initial admin user.
 * Run: npm run prisma:seed
 */

const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database…');

  // Create admin user
  const hashedPassword = await bcrypt.hash('Admin@123', 12);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@securetask.com' },
    update: {},
    create: {
      name: 'Admin User',
      email: 'admin@securetask.com',
      password: hashedPassword,
      role: 'admin',
    },
  });

  console.log(`✅ Admin user created: ${admin.email}`);

  // Create sample regular user
  const userPassword = await bcrypt.hash('User@123', 12);

  const user = await prisma.user.upsert({
    where: { email: 'user@securetask.com' },
    update: {},
    create: {
      name: 'Regular User',
      email: 'user@securetask.com',
      password: userPassword,
      role: 'user',
    },
  });

  console.log(`✅ Regular user created: ${user.email}`);

  // Create sample tasks
  await prisma.task.createMany({
    data: [
      {
        title: 'Setup project structure',
        description: 'Initialize the backend and frontend projects with proper folder structure',
        status: 'completed',
        userId: user.id,
      },
      {
        title: 'Implement authentication',
        description: 'Add JWT-based authentication with register and login endpoints',
        status: 'in_progress',
        userId: user.id,
      },
      {
        title: 'Write unit tests',
        description: 'Add comprehensive unit tests for all service layers',
        status: 'pending',
        userId: admin.id,
      },
    ],
    skipDuplicates: true,
  });

  console.log('✅ Sample tasks created');
  console.log('🎉 Seeding complete!');
}

main()
  .catch((e) => {
    console.error('❌ Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
