import { describe, expect, it } from "vitest";
import app from "../src/index";

describe("Stage 0 Smoke Test", () => {
  it("GET / returns running status envelope", async () => {
    const res = await app.request("/");

    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body).toEqual({
      data: {
        name: "Islamic Quotes API",
        message: "Islamic Quotes API is running",
        environment: "development",
      },
      meta: null,
    });
  });
});
