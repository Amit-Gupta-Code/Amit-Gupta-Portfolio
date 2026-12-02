import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import type { IncomingMessage, ServerResponse } from "node:http";

// Counts every page load (refreshes included); bots are ignored.
const BOT_UA = /bot|crawl|spider|slurp|facebookexternalhit|preview|lighthouse|headless/i;
const REDIS_KEY = "portfolio:visitors";

// Upstash Redis over REST. Vercel's Upstash integration sets KV_REST_API_*;
// a database created directly on Upstash uses UPSTASH_REDIS_REST_*.
const REDIS_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const REDIS_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

async function redis(command: string[]): Promise<unknown> {
  const res = await fetch(REDIS_URL!, {
    method: "POST",
    headers: { Authorization: `Bearer ${REDIS_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(command),
  });
  const data = (await res.json()) as { result?: unknown; error?: string };
  if (!res.ok || data.error) throw new Error(`Redis error: ${data.error || res.status}`);
  return data.result;
}

// Local fallback for `vite dev` / `vite preview` when Redis isn't configured.
// Not durable on serverless hosts, where /tmp is wiped between invocations.
const LOCAL_FILE = process.env.VISITORS_DATA_PATH || path.join(process.cwd(), "data", "visitors.json");
let fileQueue: Promise<unknown> = Promise.resolve();

async function readLocal(): Promise<number> {
  try {
    const total = Number(JSON.parse(await readFile(LOCAL_FILE, "utf8")).total);
    return Number.isFinite(total) && total >= 0 ? Math.floor(total) : 0;
  } catch {
    return 0;
  }
}

function incrementLocal(): Promise<number> {
  const run = fileQueue.then(async () => {
    const total = (await readLocal()) + 1;
    await mkdir(path.dirname(LOCAL_FILE), { recursive: true });
    await writeFile(LOCAL_FILE, JSON.stringify({ total }), "utf8");
    return total;
  });
  fileQueue = run.catch(() => undefined);
  return run;
}

async function getTotal(increment: boolean): Promise<number> {
  if (REDIS_URL && REDIS_TOKEN) {
    const result = await redis(increment ? ["INCR", REDIS_KEY] : ["GET", REDIS_KEY]);
    return Number(result) || 0;
  }
  if (process.env.VERCEL) {
    throw new Error("Visitor counter needs Upstash Redis: set KV_REST_API_URL and KV_REST_API_TOKEN");
  }
  return increment ? incrementLocal() : readLocal();
}

function json(res: ServerResponse, status: number, payload: unknown): void {
  const body = JSON.stringify(payload);
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Content-Length", String(Buffer.byteLength(body)));
  res.end(body);
}

export async function handleVisitors(req: IncomingMessage, res: ServerResponse): Promise<void> {
  const method = (req.method || "GET").toUpperCase();
  if (method !== "GET" && method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    json(res, 405, { error: "Method not allowed" });
    return;
  }

  const increment = method === "POST" && !BOT_UA.test(req.headers["user-agent"] || "");
  json(res, 200, { total: await getTotal(increment) });
}
