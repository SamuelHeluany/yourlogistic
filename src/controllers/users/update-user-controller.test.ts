import { app } from "@/app.js";
import { prisma } from "@/database/prisma.js";
import { createTestUser } from "@/tests/helpers/user-created-test.js";
import { afterAll, describe, expect, it } from "@jest/globals";
import { compare } from "bcrypt";
import { before } from "node:test";
import request from "supertest";

describe("UpdateUserController", () => {
  const DOMAIN = "update-user.teste.com";
  const newDOMAIN = "testeupdate@teste.com";
  // monta a sessão de login, com email e senha e retorna o token
  async function login(email: string, password: string) {
    const response = await request(app).post("/sessions").send({ email, password });
    return response.body.token;
  }

  afterAll(async () => {
    await prisma.user.deleteMany({ where: { email: { endsWith: DOMAIN } } });
    await prisma.user.deleteMany({ where: { email: { endsWith: newDOMAIN } } });
  });

  it("should update the name", async () => {
    // pega o usuario criado e faz login com o token passando email e senha
    const user = await createTestUser(DOMAIN);
    const token = await login(user.email, user.plainPassword);

    const response = await request(app)
      .patch(`/users/${user.id}`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Update name user",
      });

    expect(response.status).toBe(200);
    expect(response.body.userWithoutPassword.name).toBe("Update name user");
    expect(response.body.userWithoutPassword.email).toBe(user.email);
  });

  it("should throw an error if name is empty ", async () => {
    const user = await createTestUser(DOMAIN);
    const token = await login(user.email, user.plainPassword);

    const response = await request(app)
      .patch(`/users/${user.id}`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "     ",
      });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Name is required.");
  });

  it("should update the email", async () => {
    const user = await createTestUser(DOMAIN);
    const token = await login(user.email, user.plainPassword);

    const response = await request(app)
      .patch(`/users/${user.id}`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        email: "testeupdate@teste.com",
      });
    console.log(response.status, response.body);
    expect(response.status).toBe(200);
    expect(response.body.userWithoutPassword.email).toBe("testeupdate@teste.com");
    expect(response.body.userWithoutPassword.name).toBe(user.name);
  });

  it("should throw an error if email is invalid", async () => {
    const user = await createTestUser(DOMAIN);
    const token = await login(user.email, user.plainPassword);

    const response = await request(app)
      .patch(`/users/${user.id}`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        email: "testeupdateteste.com",
      });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Email must be valid.");
  });

  it("should update the password", async () => {
    const user = await createTestUser(DOMAIN);
    const token = await login(user.email, user.plainPassword);

    const response = await request(app)
      .patch(`/users/${user.id}`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        password: "newpassword123",
      });

    expect(response.status).toBe(200);
    expect(response.body.userWithoutPassword).not.toHaveProperty("password");

    // pega o usuario pelo id
    const updatedPassword = await prisma.user.findUnique({ where: { id: user.id } });
    // aqui compara com o compare do hash se nova senha é a senha alterada retornando true
    expect(await compare("newpassword123", updatedPassword!.password)).toBe(true);
  });

  it("should throw an error if password has less then 6 characters", async () => {
    const user = await createTestUser(DOMAIN);
    const token = await login(user.email, user.plainPassword);

    const response = await request(app)
      .patch(`/users/${user.id}`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        password: "1234",
      });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Password must be least at 6 characters.");
  });
});
