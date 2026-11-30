import { prisma } from "@/database/prisma.js";
import { createTestUser } from "./user-created-test.js";

export async function createTestDelivery(userId?: string, description = "Teste delivery") {
  const haveUserId = userId ?? (await createTestUser()).id;

  const delivery = await prisma.delivery.create({
    data: {
      userId: haveUserId,
      description,
    },
  });

  return delivery;
}
