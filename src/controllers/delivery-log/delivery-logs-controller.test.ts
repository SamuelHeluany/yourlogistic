import request from "supertest";
import { app } from "@/app.js";
import { prisma } from "@/database/prisma.js";
import { createTestDelivery } from "@/tests/helpers/delivery-created-test.js";
import { createTestUser } from "@/tests/helpers/user-created-test.js";
import { afterAll, describe, expect, it } from "@jest/globals";

describe("CreateDeliveryLogController", () => {
  const DOMAIN = "create-deliveryLog.teste.com";
  async function login(email: string, password: string) {
    const response = await request(app).post("/sessions").send({ email, password });
    return response.body.token;
  }

  afterAll(async () => {
    await prisma.delivery.deleteMany({ where: { user: { email: { endsWith: `@${DOMAIN}` } } } });
    await prisma.user.deleteMany({ where: { email: { endsWith: `@${DOMAIN}` } } });
  });

  it("should create delivery log successfully", async () => {
    const user = await createTestUser(DOMAIN, "sale");
    const token = await login(user.email, user.plainPassword);
    const delivery = await createTestDelivery(user.id, "Teste delivery", "shipped");

    const response = await request(app)
      .post("/delivery-logs")
      .set("Authorization", `Bearer ${token}`)
      .send({
        delivery_id: delivery.id,
        description: "Send to TESTE/TE",
      });

    expect(response.status).toBe(201);
  });

  it("should throw an error if delivery not exists", async () => {
    const user = await createTestUser(DOMAIN, "sale");
    const token = await login(user.email, user.plainPassword);
    const delivery = await createTestDelivery(user.id, "Teste delivery", "shipped");
    const testDeliveryId = "b8e32d60-07b9-4d23-8be6-e3735220d3c1";

    const response = await request(app)
      .post("/delivery-logs")
      .set("Authorization", `Bearer ${token}`)
      .send({
        delivery_id: testDeliveryId,
        description: "Send to TESTE/TE",
      });

    expect(response.status).toBe(404);
    expect(response.body.message).toBe("Delivery not found.");
  });

  it("should throw an error if delivery status is processing", async () => {
    const user = await createTestUser(DOMAIN, "sale");
    const token = await login(user.email, user.plainPassword);
    const delivery = await createTestDelivery(user.id);

    const response = await request(app)
      .post("/delivery-logs")
      .set("Authorization", `Bearer ${token}`)
      .send({
        delivery_id: delivery.id,
        description: "Send to TESTE/TE",
      });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Change delivery status to shipped.");
  });

  it("should throw an error if delivery status is delivered", async () => {
    const user = await createTestUser(DOMAIN, "sale");
    const token = await login(user.email, user.plainPassword);
    const delivery = await createTestDelivery(user.id, "Teste delivery", "delivered");

    const response = await request(app)
      .post("/delivery-logs")
      .set("Authorization", `Bearer ${token}`)
      .send({
        delivery_id: delivery.id,
        description: "Send to TESTE/TE",
      });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("The order has been delivered.");
  });
});
