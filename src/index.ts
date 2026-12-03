import { Hono } from "hono";

export type AppBindings = {
  APP_ENV: string;
  CORS_ORIGIN: string;
};

const app = new Hono<{ Bindings: AppBindings }>();

app.get("/", (c) => {
  return c.json({
    data: {
      name: "Islamic Quotes API",
      message: "Islamic Quotes API is running",
      environment: c.env?.APP_ENV ?? "development",
    },
    meta: null,
  });
});

export default app;
