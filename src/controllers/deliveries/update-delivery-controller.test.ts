import { app } from "@/app.js";
import { prisma } from "@/database/prisma.js";
import { createTestDelivery } from "@/tests/helpers/delivery-created-test.js";
import { createTestUser } from "@/tests/helpers/user-created-test.js";
import { afterAll, describe, expect, it } from "@jest/globals";
import request from "supertest";

describe("UpdateDeliveryController", () => {
  const DOMAIN = "update-delivery.teste.com";
  async function login(email: string, password: string) {
    const response = await request(app).post("/sessions").send({ email, password });
    return response.body.token;
  }

  afterAll(async () => {
    await prisma.delivery.deleteMany({ where: { user: { email: { endsWith: `@${DOMAIN}` } } } });
    await prisma.user.deleteMany({ where: { email: { endsWith: `@${DOMAIN}` } } });
  });

  it("should update delivery successfully", async () => {
    const user = await createTestUser(DOMAIN, "sale");
    const token = await login(user.email, user.plainPassword);
    const delivery = await createTestDelivery(user.id);

    const response = await request(app)
      .patch(`/deliveries/${delivery.id}`)
      .set("Authorization", `Bearer ${token}`)
      .send({ description: "New update description" });

    console.log(response.body, response.status);
    expect(response.status).toBe(200);
    expect(response.body.updatedDelivery.description).toBe("New update description");
  });

  it("should throw an error if invalid delivery_id", async () => {
    const user = await createTestUser(DOMAIN, "sale");
    const token = await login(user.email, user.plainPassword);

    const response = await request(app)
      .patch("/deliveries/3db5ead0-3a68-4f8e-a534-f91fafc2ed6d")
      .set("Authorization", `Bearer ${token}`)
      .send({ description: "New update description" });

    expect(response.status).toBe(404);
    expect(response.body.message).toBe("Delivery not found");
  });

  it("should throw an error if description is empty", async () => {
    const user = await createTestUser(DOMAIN, "sale");
    const token = await login(user.email, user.plainPassword);
    const delivery = await createTestDelivery(user.id);

    const response = await request(app)
      .patch(`/deliveries/${delivery.id}`)
      .set("Authorization", `Bearer ${token}`)
      .send({ description: "    " });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Description required.");
  });
});
