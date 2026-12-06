import { app } from "@/app.js";
import { prisma } from "@/database/prisma.js";
import { createTestDelivery } from "@/tests/helpers/delivery-created-test.js";
import { createTestUser } from "@/tests/helpers/user-created-test.js";
import { afterAll, describe, expect, it } from "@jest/globals";
import request from "supertest";

describe("UpdateStatusDeliveryController", () => {
  const DOMAIN = "update-status-delivery.teste.com";
  async function login(email: string, password: string) {
    const response = await request(app).post("/sessions").send({ email, password });
    return response.body.token;
  }
  afterAll(async () => {
    await prisma.delivery.deleteMany({ where: { user: { email: { endsWith: `@${DOMAIN}` } } } });
    await prisma.user.deleteMany({ where: { email: { endsWith: `@${DOMAIN}` } } });
  });

  it("should update delivery status successfully", async () => {
    const user = await createTestUser(DOMAIN, "sale");
    const token = await login(user.email, user.plainPassword);
    const delivery = await createTestDelivery(user.id);

    const response = await request(app)
      .patch(`/deliveries/${delivery.id}/status`)
      .set("Authorization", `Bearer ${token}`)
      .send({ status: "shipped" });

    expect(response.status).toBe(200);
    expect(response.body.updateStatusDelivery.status).toBe("shipped");
    expect(response.body.createLogDelivery.deliveryId).toBe(delivery.id);
    expect(response.body.createLogDelivery.description).toBe("shipped");
  });

  it("should throw an error if delivery_id not exists", async () => {
    const user = await createTestUser(DOMAIN, "sale");
    const token = await login(user.email, user.plainPassword);

    const response = await request(app)
      .patch(`/deliveries/67fc0a9f-bb06-4379-b5b7-d9a488c3325b/status`)
      .set("Authorization", `Bearer ${token}`)
      .send({ status: "shipped" });

    expect(response.status).toBe(404);
    expect(response.body.message).toBe("Delivery not found");
  });

  it("throw an error if update status to delivered but delivery status is processing", async () => {
    const user = await createTestUser(DOMAIN, "sale");
    const token = await login(user.email, user.plainPassword);
    const delivery = await createTestDelivery(user.id);

    const response = await request(app)
      .patch(`/deliveries/${delivery.id}/status`)
      .set("Authorization", `Bearer ${token}`)
      .send({ status: "delivered" });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe(
      `The status can only be changed to shipped. Delivery status: ${delivery.status}`,
    );
  });

  it("throw an error if update status to shipped but delivery status is delivered", async () => {
    const user = await createTestUser(DOMAIN, "sale");
    const token = await login(user.email, user.plainPassword);
    const delivery = await createTestDelivery(user.id, "teste delivery", "delivered");

    const response = await request(app)
      .patch(`/deliveries/${delivery.id}/status`)
      .set("Authorization", `Bearer ${token}`)
      .send({ status: "shipped" });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe(`Order delivered. Delivery status: ${delivery.status}`);
  });

  it("throw an error if update status to processing but delivery status is processing", async () => {
    const user = await createTestUser(DOMAIN, "sale");
    const token = await login(user.email, user.plainPassword);
    const delivery = await createTestDelivery(user.id);

    const response = await request(app)
      .patch(`/deliveries/${delivery.id}/status`)
      .set("Authorization", `Bearer ${token}`)
      .send({ status: "processing" });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe(
      `Your status already processing. Delivery status: ${delivery.status}`,
    );
  });

  it("throw an error if update status to processing but delivery status is shipped", async () => {
    const user = await createTestUser(DOMAIN, "sale");
    const token = await login(user.email, user.plainPassword);
    const delivery = await createTestDelivery(user.id, "teste delivery", "shipped");

    const response = await request(app)
      .patch(`/deliveries/${delivery.id}/status`)
      .set("Authorization", `Bearer ${token}`)
      .send({ status: "processing" });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe(
      `Status cant be update to processing. Delivery status: ${delivery.status}`,
    );
  });

  it("throw an error if update status to processing but delivery status is delivered", async () => {
    const user = await createTestUser(DOMAIN, "sale");
    const token = await login(user.email, user.plainPassword);
    const delivery = await createTestDelivery(user.id, "teste delivery", "delivered");

    const response = await request(app)
      .patch(`/deliveries/${delivery.id}/status`)
      .set("Authorization", `Bearer ${token}`)
      .send({ status: "processing" });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe(
      `Status cant be update to processing. Delivery status: ${delivery.status}`,
    );
  });
});
