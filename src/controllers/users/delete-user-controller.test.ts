import request from "supertest";
import { afterAll, beforeAll, describe, expect, it } from "@jest/globals";
import { prisma } from "@/database/prisma.js";
import { app } from "@/app.js";
import { createTestUser } from "@/tests/helpers/user-created-test.js";

describe("DeleteUserController", () => {
  const DOMAIN = "delete-user.teste.com";
  // caso exista o teste de um teste anterior, deleta por email
  beforeAll(async () => {
    await prisma.user.deleteMany({ where: { email: { endsWith: `@${DOMAIN}` } } });
  });

  // depois do teste, deleta o user criado
  afterAll(async () => {
    await prisma.user.deleteMany({ where: { email: { endsWith: `@${DOMAIN}` } } });
  });

  async function login(email: string, password: string) {
    const response = await request(app).post("/sessions").send({ email, password });
    return response.body.token;
  }

  it("should delete user sucessfully", async () => {
    const user = await createTestUser(DOMAIN);
    const token = await login(user.email, user.plainPassword);

    const response = await request(app)
      .delete(`/users/${user.id}`)
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(200);
  });

  it("should throw an error if user not exists", async () => {
    const user = await createTestUser(DOMAIN);
    const token = await login(user.email, user.plainPassword);

    const response = await request(app)
      .delete("/users/e44dfed0-4035-4e8a-9cdc-14862b28c2ee")
      .set("Authorization", `Bearer ${token}`);
    console.log(response.status, response.body);
    expect(response.status).toBe(404);
    expect(response.body.message).toBe("User not found");
  });
});
