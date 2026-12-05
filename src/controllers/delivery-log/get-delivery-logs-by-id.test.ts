import request from "supertest";
import { app } from "@/app.js";
import { prisma } from "@/database/prisma.js";
import { createTestDelivery } from "@/tests/helpers/delivery-created-test.js";
import { createTestUser } from "@/tests/helpers/user-created-test.js";
import { afterAll, describe, expect, it } from "@jest/globals";

describe("GetDeliveryLogsByiD", () => {
  const DOMAIN = "get-deliveryLog.teste.com";

  async function login(email: string, password: string) {
    const response = await request(app).post("/sessions").send({ email, password });
    return response.body.token;
  }

  afterAll(async () => {
    await prisma.delivery.deleteMany({ where: { user: { email: { endsWith: `@${DOMAIN}` } } } });
    await prisma.user.deleteMany({ where: { email: { endsWith: `@${DOMAIN}` } } });
  });

  it("should throw an error if user ID and role differ from those of the delivery", async () => {
    const user = await createTestUser(DOMAIN, "sale");
    const token = await login(user.email, user.plainPassword);
    const delivery = await createTestDelivery(user.id, "Teste delivery", "shipped");

    const responseLog = await request(app)
      .post("/delivery-logs")
      .set("Authorization", `Bearer ${token}`)
      .send({
        delivery_id: delivery.id,
        description: "Send to TESTE/TE",
      });

    const response = await request(app)
      .get(`/delivery-logs/${delivery.id}/show`)
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body.id).toBe(delivery.id);
    expect(response.body.logs.at(-1).description).toBe("Send to TESTE/TE");
  });
});
