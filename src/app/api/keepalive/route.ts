import { timingSafeEqual } from "node:crypto";
import { getDb } from "@/lib/db";

// Called once a day by Vercel Cron (see vercel.json). A tiny query keeps the
// free-tier Supabase project from being paused after a week without activity.
// Vercel sends "Authorization: Bearer <CRON_SECRET>" automatically when the
// CRON_SECRET environment variable is set; anyone else gets a 401.

function isAuthorized(header: string | null) {
  const secret = process.env.CRON_SECRET;
  if (!secret || !header) return false;
  const expected = Buffer.from(`Bearer ${secret}`);
  const received = Buffer.from(header);
  return expected.length === received.length && timingSafeEqual(expected, received);
}

export async function GET(request: Request) {
  if (!isAuthorized(request.headers.get("authorization"))) {
    return Response.json({ ok: false }, { status: 401 });
  }

  const db = getDb();
  if (!db) {
    return Response.json({ ok: false, error: "Supabase is not configured" }, { status: 500 });
  }

  // Log this run. A write counts as activity, and the table shows when the job ran.
  const { error, status } = await db.from("keepalive_runs").insert({});
  if (error) {
    // Some errors come back without a message, so report the status too
    // (e.g. 521 while the project is paused).
    const message = error.message || `Supabase responded with status ${status}`;
    console.error("[keepalive] insert failed:", message);
    return Response.json({ ok: false, error: message }, { status: 500 });
  }

  const monthAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
  await db.from("keepalive_runs").delete().lt("ran_at", monthAgo);

  return Response.json({ ok: true });
}
