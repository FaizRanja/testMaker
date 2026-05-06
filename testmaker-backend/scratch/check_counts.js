const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function check() {
  const counts = await prisma.question.groupBy({
    by: ['subject', 'className', 'type', 'verified'],
    _count: {
      id: true
    }
  });
  console.table(counts);
}

check().finally(() => prisma.$disconnect());
