import { app } from "@/app.js";
import { prisma } from "@/database/prisma.js";
import { createTestUser } from "@/tests/helpers/user-created-test.js";
import { afterAll, describe, expect, it } from "@jest/globals";
import request from "supertest";

describe("CreateDeliveryController", () => {
  const DOMAIN = "create-delivery.teste.com";
  async function login(email: string, password: string) {
    const response = await request(app).post("/sessions").send({ email, password });
    return response.body.token;
  }

  afterAll(async () => {
    await prisma.delivery.deleteMany({ where: { user: { email: { endsWith: `@${DOMAIN}` } } } });
    await prisma.user.deleteMany({ where: { email: { endsWith: `@${DOMAIN}` } } });
  });

  it("should create delivery successfully", async () => {
    const user = await createTestUser(DOMAIN, "sale");
    const token = await login(user.email, user.plainPassword);

    const response = await request(app)
      .post("/deliveries")
      .set("Authorization", `Bearer ${token}`)
      .send({
        user_id: user.id,
        description: "Teste create delivery test",
      });
    expect(response.status).toBe(201);
  });

  it("should throw an error if user_id not exists", async () => {
    const user = await createTestUser(DOMAIN, "sale");
    const testUserId = "bb8c1060-d1bb-406c-919f-f13c1ec6e9d1";
    const token = await login(user.email, user.plainPassword);

    const response = await request(app)
      .post("/deliveries/")
      .set("Authorization", `Bearer ${token}`)
      .send({
        user_id: testUserId,
        description: "Teste create delivery test",
      });

    expect(response.status).toBe(404);
    expect(response.body.message).toBe("User not found.");
  });
});
