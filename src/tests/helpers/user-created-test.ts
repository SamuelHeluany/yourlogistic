import { prisma } from "@/database/prisma.js";
import { UserRole } from "@/generated/prisma/enums.js";
import { hash } from "bcrypt";

// cria o user de teste com uma senha na const sem hash
// para retornar ela sem hash para fazer login
export async function createTestUser(domain = "@teste.com", role: UserRole = "customer") {
  const password = "testpassword123";

  const user = await prisma.user.create({
    data: {
      name: "Test user",
      email: `user-${Date.now()}-${Math.random()}@${domain}`,
      password: await hash(password, 8),
      role: role as any,
    },
  });

  return { ...user, plainPassword: password };
}
