import { prisma } from "@/database/prisma.js";
import { hash } from "bcrypt";

// cria o user de teste com uma senha na const sem hash
// para retornar ela sem hash para fazer login
export async function createTestUser() {
  const password = "testpassword123";

  const user = await prisma.user.create({
    data: {
      name: "Test user",
      email: `user-${Date.now()}-${Math.random()}@teste.com`,
      password: await hash(password, 8),
    },
  });

  return { ...user, plainPassword: password };
}
