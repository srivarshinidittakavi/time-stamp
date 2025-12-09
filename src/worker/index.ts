import { Hono } from "hono";
import {
  exchangeCodeForSessionToken,
  getOAuthRedirectUrl,
  authMiddleware,
  deleteSession,
  MOCHA_SESSION_TOKEN_COOKIE_NAME,
} from "@getmocha/users-service/backend";
import { getCookie, setCookie } from "hono/cookie";
import { z } from "zod";

const app = new Hono<{ Bindings: Env }>();

// Authentication endpoints
app.get("/api/oauth/google/redirect_url", async (c) => {
  const redirectUrl = await getOAuthRedirectUrl("google", {
    apiUrl: c.env.MOCHA_USERS_SERVICE_API_URL,
    apiKey: c.env.MOCHA_USERS_SERVICE_API_KEY,
  });

  return c.json({ redirectUrl }, 200);
});

app.post("/api/sessions", async (c) => {
  const body = await c.req.json();

  if (!body.code) {
    return c.json({ error: "No authorization code provided" }, 400);
  }

  const sessionToken = await exchangeCodeForSessionToken(body.code, {
    apiUrl: c.env.MOCHA_USERS_SERVICE_API_URL,
    apiKey: c.env.MOCHA_USERS_SERVICE_API_KEY,
  });

  setCookie(c, MOCHA_SESSION_TOKEN_COOKIE_NAME, sessionToken, {
    httpOnly: true,
    path: "/",
    sameSite: "none",
    secure: true,
    maxAge: 60 * 24 * 60 * 60, // 60 days
  });

  return c.json({ success: true }, 200);
});

app.get("/api/users/me", authMiddleware, async (c) => {
  return c.json(c.get("user"));
});

app.get("/api/logout", async (c) => {
  const sessionToken = getCookie(c, MOCHA_SESSION_TOKEN_COOKIE_NAME);

  if (typeof sessionToken === "string") {
    await deleteSession(sessionToken, {
      apiUrl: c.env.MOCHA_USERS_SERVICE_API_URL,
      apiKey: c.env.MOCHA_USERS_SERVICE_API_KEY,
    });
  }

  setCookie(c, MOCHA_SESSION_TOKEN_COOKIE_NAME, "", {
    httpOnly: true,
    path: "/",
    sameSite: "none",
    secure: true,
    maxAge: 0,
  });

  return c.json({ success: true }, 200);
});

// Activity endpoints
const ActivitySchema = z.object({
  activity_name: z.string().min(1),
  category: z.enum(['Work', 'Study', 'Sleep', 'Exercise', 'Entertainment', 'Personal', 'Other']),
  duration_minutes: z.number().int().min(1),
  activity_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
});

app.get("/api/activities", authMiddleware, async (c) => {
  const user = c.get("user")!;
  const date = c.req.query("date");

  let query = "SELECT * FROM activities WHERE user_id = ?";
  const params: (string | number)[] = [user.id];

  if (date) {
    query += " AND activity_date = ?";
    params.push(date);
  }

  query += " ORDER BY created_at DESC";

  const { results } = await c.env.DB.prepare(query)
    .bind(...params)
    .all();

  return c.json(results);
});

app.post("/api/activities", authMiddleware, async (c) => {
  const user = c.get("user")!;
  const body = await c.req.json();

  const validated = ActivitySchema.parse(body);

  // Check total minutes for the date doesn't exceed 1440
  const { results } = await c.env.DB.prepare(
    "SELECT SUM(duration_minutes) as total FROM activities WHERE user_id = ? AND activity_date = ?"
  )
    .bind(user.id, validated.activity_date)
    .all();

  const currentTotal = (results[0] as any)?.total || 0;
  if (currentTotal + validated.duration_minutes > 1440) {
    return c.json({ error: "Total duration for the day cannot exceed 1440 minutes" }, 400);
  }

  const result = await c.env.DB.prepare(
    "INSERT INTO activities (user_id, activity_name, category, duration_minutes, activity_date) VALUES (?, ?, ?, ?, ?)"
  )
    .bind(user.id, validated.activity_name, validated.category, validated.duration_minutes, validated.activity_date)
    .run();

  const newActivity = await c.env.DB.prepare(
    "SELECT * FROM activities WHERE id = ?"
  )
    .bind(result.meta.last_row_id)
    .first();

  return c.json(newActivity, 201);
});

app.put("/api/activities/:id", authMiddleware, async (c) => {
  const user = c.get("user")!;
  const id = c.req.param("id");
  const body = await c.req.json();

  const validated = ActivitySchema.parse(body);

  // Check if activity belongs to user
  const activity = await c.env.DB.prepare(
    "SELECT * FROM activities WHERE id = ? AND user_id = ?"
  )
    .bind(id, user.id)
    .first();

  if (!activity) {
    return c.json({ error: "Activity not found" }, 404);
  }

  // Check total minutes for the date doesn't exceed 1440
  const { results } = await c.env.DB.prepare(
    "SELECT SUM(duration_minutes) as total FROM activities WHERE user_id = ? AND activity_date = ? AND id != ?"
  )
    .bind(user.id, validated.activity_date, id)
    .all();

  const currentTotal = (results[0] as any)?.total || 0;
  if (currentTotal + validated.duration_minutes > 1440) {
    return c.json({ error: "Total duration for the day cannot exceed 1440 minutes" }, 400);
  }

  await c.env.DB.prepare(
    "UPDATE activities SET activity_name = ?, category = ?, duration_minutes = ?, activity_date = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?"
  )
    .bind(validated.activity_name, validated.category, validated.duration_minutes, validated.activity_date, id)
    .run();

  const updatedActivity = await c.env.DB.prepare(
    "SELECT * FROM activities WHERE id = ?"
  )
    .bind(id)
    .first();

  return c.json(updatedActivity);
});

app.delete("/api/activities/:id", authMiddleware, async (c) => {
  const user = c.get("user")!;
  const id = c.req.param("id");

  const activity = await c.env.DB.prepare(
    "SELECT * FROM activities WHERE id = ? AND user_id = ?"
  )
    .bind(id, user.id)
    .first();

  if (!activity) {
    return c.json({ error: "Activity not found" }, 404);
  }

  await c.env.DB.prepare("DELETE FROM activities WHERE id = ?")
    .bind(id)
    .run();

  return c.json({ success: true });
});

// Analytics endpoint
app.get("/api/analytics", authMiddleware, async (c) => {
  const user = c.get("user")!;
  const date = c.req.query("date");

  if (!date) {
    return c.json({ error: "Date parameter required" }, 400);
  }

  const { results: activities } = await c.env.DB.prepare(
    "SELECT * FROM activities WHERE user_id = ? AND activity_date = ?"
  )
    .bind(user.id, date)
    .all();

  if (!activities || activities.length === 0) {
    return c.json({ hasData: false });
  }

  // Calculate analytics
  const totalMinutes = activities.reduce((sum: number, act: any) => sum + act.duration_minutes, 0);
  const categoryTotals: Record<string, number> = {};

  activities.forEach((act: any) => {
    categoryTotals[act.category] = (categoryTotals[act.category] || 0) + act.duration_minutes;
  });

  return c.json({
    hasData: true,
    totalMinutes,
    activityCount: activities.length,
    categoryTotals,
    activities,
  });
});

export default app;
