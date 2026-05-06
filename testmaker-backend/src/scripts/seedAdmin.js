const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const prisma = new PrismaClient();

async function main() {
  console.log('Seeding admin user...');
  const hashedPassword = await bcrypt.hash('admin123', 10);
  
  const admin = await prisma.user.upsert({
    where: { email: 'admin@testmaker.pk' },
    update: {},
    create: {
      name: 'Super Admin',
      email: 'admin@testmaker.pk',
      password: hashedPassword,
      role: 'ADMIN',
      isActive: true
    }
  });

  console.log('✅ Admin created successfully:');
  console.log('Email:', admin.email);
  console.log('Password: admin123');
}

main()
  .catch(e => {
    console.error('❌ Error seeding admin:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
