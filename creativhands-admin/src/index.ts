import { createRemoteJWKSet, jwtVerify } from "jose";

interface Env {
  DB: D1Database;
  ADMIN_EMAIL: string;
  CF_ACCESS_TEAM_DOMAIN: string;
  CF_ACCESS_AUD: string;
}

type LeadStatus = "new" | "contacted" | "qualified" | "proposal_sent" | "won" | "lost";

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

async function requireAdmin(request: Request, env: Env) {
  const assertion = request.headers.get("Cf-Access-Jwt-Assertion");
  if (!assertion || !env.CF_ACCESS_TEAM_DOMAIN || !env.CF_ACCESS_AUD) {
    throw new Response("Authentication required", { status: 401 });
  }
  const issuer = `https://${env.CF_ACCESS_TEAM_DOMAIN}`;
  const jwks = createRemoteJWKSet(new URL(`${issuer}/cdn-cgi/access/certs`));
  const { payload } = await jwtVerify(assertion, jwks, {
    issuer,
    audience: env.CF_ACCESS_AUD,
  });
  const email = String(payload.email || "").toLowerCase();
  if (email !== env.ADMIN_EMAIL.toLowerCase()) throw new Response("Forbidden", { status: 403 });
  return { email };
}

const statuses: LeadStatus[] = ["new", "contacted", "qualified", "proposal_sent", "won", "lost"];

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") return new Response(null, { status: 204 });
    if (!url.pathname.startsWith("/api/")) return json({ error: "Not found" }, 404);

    try {
      const admin = await requireAdmin(request, env);

      if (request.method === "GET" && url.pathname === "/api/me") {
        return json({ email: admin.email, role: "owner" });
      }

      if (request.method === "GET" && url.pathname === "/api/metrics") {
        const [total, fresh, qualified, won, recent] = await Promise.all([
          env.DB.prepare("SELECT COUNT(*) AS count FROM leads").first<{ count: number }>(),
          env.DB.prepare("SELECT COUNT(*) AS count FROM leads WHERE status = 'new'").first<{ count: number }>(),
          env.DB.prepare("SELECT COUNT(*) AS count FROM leads WHERE status IN ('qualified','proposal_sent')").first<{ count: number }>(),
          env.DB.prepare("SELECT COUNT(*) AS count FROM leads WHERE status = 'won'").first<{ count: number }>(),
          env.DB.prepare("SELECT id, full_name, service, status, created_at FROM leads ORDER BY created_at DESC LIMIT 6").all(),
        ]);
        return json({ totalLeads: total?.count ?? 0, newLeads: fresh?.count ?? 0, qualifiedLeads: qualified?.count ?? 0, convertedClients: won?.count ?? 0, recent: recent.results });
      }

      if (request.method === "GET" && url.pathname === "/api/leads") {
        const status = url.searchParams.get("status");
        const search = (url.searchParams.get("q") || "").trim().slice(0, 100);
        let query = "SELECT * FROM leads WHERE 1=1";
        const values: string[] = [];
        if (status && statuses.includes(status as LeadStatus)) { query += " AND status = ?"; values.push(status); }
        if (search) { query += " AND (full_name LIKE ? OR email LIKE ? OR service LIKE ?)"; values.push(`%${search}%`, `%${search}%`, `%${search}%`); }
        query += " ORDER BY created_at DESC LIMIT 200";
        const result = await env.DB.prepare(query).bind(...values).all();
        return json({ leads: result.results });
      }

      if (request.method === "POST" && url.pathname === "/api/leads") {
        const body = await request.json() as Record<string, unknown>;
        const fullName = String(body.full_name || "").trim().slice(0, 120);
        if (!fullName) return json({ error: "Client name is required" }, 400);
        const id = crypto.randomUUID();
        const now = new Date().toISOString();
        await env.DB.prepare(`INSERT INTO leads (id, full_name, email, whatsapp, service, budget, brief, source, status, created_at, updated_at)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'new', ?, ?)`)
          .bind(id, fullName, String(body.email || "").slice(0, 254), String(body.whatsapp || "").slice(0, 40), String(body.service || "").slice(0, 120), String(body.budget || "").slice(0, 80), String(body.brief || "").slice(0, 4000), String(body.source || "manual").slice(0, 80), now, now).run();
        return json({ id, message: "Lead created" }, 201);
      }

      const match = url.pathname.match(/^\/api\/leads\/([a-f0-9-]+)$/i);
      if (request.method === "PATCH" && match) {
        const body = await request.json() as Record<string, unknown>;
        const status = String(body.status || "") as LeadStatus;
        if (!statuses.includes(status)) return json({ error: "Invalid lead status" }, 400);
        const now = new Date().toISOString();
        const result = await env.DB.prepare("UPDATE leads SET status = ?, updated_at = ? WHERE id = ?").bind(status, now, match[1]).run();
        if (!result.meta.changes) return json({ error: "Lead not found" }, 404);
        return json({ message: "Lead updated" });
      }

      return json({ error: "Not found" }, 404);
    } catch (error) {
      if (error instanceof Response) return error;
      return json({ error: "Request could not be completed" }, 500);
    }
  },
};
