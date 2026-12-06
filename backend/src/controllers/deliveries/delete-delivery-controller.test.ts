import { app } from "@/app.js";
import { prisma } from "@/database/prisma.js";
import { createTestDelivery } from "@/tests/helpers/delivery-created-test.js";
import { createTestUser } from "@/tests/helpers/user-created-test.js";
import { afterAll, describe, expect, it } from "@jest/globals";
import request from "supertest";

describe("DeleteDeliveryController", () => {
  const DOMAIN = "delete-delivery.teste.com";
  async function login(email: string, password: string) {
    const response = await request(app).post("/sessions").send({ email, password });
    return response.body.token;
  }

  afterAll(async () => {
    await prisma.delivery.deleteMany({ where: { user: { email: { endsWith: `@${DOMAIN}` } } } });
    await prisma.user.deleteMany({ where: { email: { endsWith: `@${DOMAIN}` } } });
  });

  it("should delete delivery successfully", async () => {
    const user = await createTestUser(DOMAIN, "sale");
    const token = await login(user.email, user.plainPassword);
    const delivery = await createTestDelivery(user.id);

    const response = await request(app)
      .delete(`/deliveries/${delivery.id}`)
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(200);
  });

  it("should throw an error if delivery_id not exists", async () => {
    const user = await createTestUser(DOMAIN, "sale");
    const token = await login(user.email, user.plainPassword);
    const delivery_id = "bb8c1060-d1bb-406c-919f-f13c1ec6e9d1";

    const response = await request(app)
      .delete(`/deliveries/${delivery_id}`)
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(404);
    expect(response.body.message).toBe("Delivery not found.");
  });
});
