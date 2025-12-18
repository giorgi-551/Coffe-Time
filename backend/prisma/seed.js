import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  // Create admin user
  const adminEmail = "admin@gmail.com";
  const adminExists = await prisma.user.findUnique({
    where: { email: adminEmail }
  });

  if (!adminExists) {
    const adminHashed = await bcrypt.hash("admin123", 10);
    await prisma.user.create({
      data: {
        name: "Admin",
        email: adminEmail,
        password: adminHashed,
        role: "ADMIN"
      }
    });
    console.log("✅ Admin created: admin@gmail.com / admin123");
  } else {
    console.log("ℹ️  Admin already exists");
  }

  // Create regular user
  const userEmail = "user@test.com";
  const userExists = await prisma.user.findUnique({
    where: { email: userEmail }
  });

  if (!userExists) {
    const userHashed = await bcrypt.hash("user123", 10);
    await prisma.user.create({
      data: {
        name: "User",
        email: userEmail,
        password: userHashed,
        role: "USER"
      }
    });
    console.log("✅ User created: user@test.com / user123");
  } else {
    console.log("ℹ️  User already exists");
  }
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
