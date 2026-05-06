const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const subject = 'Tarjuma Tul Quran';
  const className = '9';
  
  console.log(`Checking questions for ${subject} Class ${className}...`);
  
  const counts = await prisma.question.groupBy({
    by: ['type', 'difficulty', 'chapter'],
    where: {
      subject,
      className,
      verified: true
    },
    _count: {
      _all: true
    }
  });
  
  console.log('Question Counts:');
  console.table(counts);

  const longQs = await prisma.question.findMany({
    where: {
      subject,
      className,
      type: 'LONG'
    }
  });

  console.log(`Total LONG questions found: ${longQs.length}`);
  if (longQs.length > 0) {
    console.log('Sample LONG question:', longQs[0]);
  }
}

main()
  .catch(e => console.error(e))
  .finally(async () => await prisma.$disconnect());
