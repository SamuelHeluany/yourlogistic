import { prisma } from "@/database/prisma.js";
import { createTestUser } from "./user-created-test.js";
import { Prisma } from "@/generated/prisma/client.js";

export async function createTestDelivery(
  userId?: string,
  description = "Teste delivery",
  status: Prisma.DeliveryCreateInput["status"] = "processing",
) {
  const haveUserId = userId ?? (await createTestUser()).id;

  const delivery = await prisma.delivery.create({
    data: {
      userId: haveUserId,
      description,
      status,
    },
  });

  return delivery;
}
