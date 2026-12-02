import { app } from "@/app.js";
import request from "supertest";
import { prisma } from "@/database/prisma.js";
import { afterAll, it, describe, expect } from "@jest/globals";

describe("SessionController", () => {
  const testEmail = "testuser@teste.com";
  const testPassword = "testpassword123";

  afterAll(async () => {
    await prisma.user.deleteMany({ where: { email: testEmail } });
  });

  it("should session user successfully", async () => {
    const user = await request(app).post("/users").send({
      name: "Test user",
      email: testEmail,
      password: testPassword,
    });

    const response = await request(app).post("/sessions").send({
      email: testEmail,
      password: testPassword,
    });

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty("token");
    expect(response.body.user.email).toBe(testEmail);
    expect(response.body.user).not.toHaveProperty("password");
  });

  it("should throw an error if user email is wrong", async () => {
    const user = await request(app).post("/users").send({
      name: "Test user",
      email: testEmail,
      password: testPassword,
    });

    const response = await request(app).post("/sessions").send({
      email: "fakeemail@fake.com",
      password: testPassword,
    });

    expect(response.status).toBe(401);
    expect(response.body.message).toBe("Invalid email or password");
  });

  it("should throw an error if user password is wrong", async () => {
    const fakePassword = "fakepassword123";

    const user = await request(app).post("/users").send({
      name: "Test user",
      email: testEmail,
      password: testPassword,
    });

    const response = await request(app).post("/sessions").send({
      email: testEmail,
      password: fakePassword,
    });

    expect(response.status).toBe(401);
    expect(response.body.message).toBe("Invalid email or password");
  });
});
