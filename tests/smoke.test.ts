import request from "supertest";
import { describe, expect, it } from "vitest";
import app from "../src/app";

describe("Stage 0 Smoke Test (Express 5 + Supertest)", () => {
  it("GET / returns running status envelope", async () => {
    const res = await request(app).get("/");

    expect(res.status).toBe(200);
    expect(res.headers["content-type"]).toMatch(/application\/json/);
    expect(res.body).toEqual({
      data: {
        name: "Islamic Quotes API",
        message: "Islamic Quotes API is running",
        environment: "test",
      },
      meta: null,
    });
  });

  it("GET /health returns shallow liveness status", async () => {
    const res = await request(app).get("/health");

    expect(res.status).toBe(200);
    expect(res.headers["cache-control"]).toBe("no-store");
    expect(res.body.meta).toBeNull();
    expect(res.body.data).toMatchObject({
      status: "healthy",
      app: "Islamic Quotes API",
      environment: "test",
    });
    expect(typeof res.body.data.timestamp).toBe("string");
  });
});
