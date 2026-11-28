// eslint-disable-next-line @typescript-eslint/no-require-imports
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  console.log("Starting seed...");
  await prisma.article.deleteMany();
  await prisma.category.deleteMany();

  const manual = await prisma.category.create({
    data: { slug: "manual-testing", title: "Manual Testing", description: "Learn manual testing from scratch", icon: "🧪", order: 1 }
  });
  const api = await prisma.category.create({
    data: { slug: "api-testing", title: "API Testing", description: "Postman, REST, API testing", icon: "🔌", order: 2 }
  });
  const automation = await prisma.category.create({
    data: { slug: "automation", title: "Automation", description: "Selenium, Playwright, Cypress", icon: "🤖", order: 3 }
  });

  await prisma.article.createMany({
    data: [
      { slug: "what-is-software-testing", title: "What is Software Testing?", excerpt: "Complete beginner guide", content: "# What is Software Testing?\n\nTesting checks if software works.", difficulty: "BEGINNER", readTime: 5, tags: ["basics"], categoryId: manual.id },
      { slug: "what-is-api-testing", title: "What is API Testing?", excerpt: "Learn API testing with Postman", content: "# API Testing\n\nAPI testing checks APIs.", difficulty: "BEGINNER", readTime: 7, tags: ["api"], categoryId: api.id },
      { slug: "selenium-basics", title: "Selenium Basics", excerpt: "Your first Selenium script", content: "# Selenium Basics\n\nSelenium automates browsers.", difficulty: "INTERMEDIATE", readTime: 10, tags: ["selenium"], categoryId: automation.id },
    ]
  });
  console.log("✅ Seeded 3 categories, 3 articles");
}

main().then(() => prisma.$disconnect()).catch((e) => { console.error(e); prisma.$disconnect(); });