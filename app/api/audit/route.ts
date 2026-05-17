import { NextRequest } from "next/server";
import { ok } from "@/lib/api";
import { requireRole } from "@/lib/auth";
import { auditLogs } from "@/lib/demo-data";

export async function GET(request: NextRequest) {
  const guard = await requireRole(["MANAGER", "ADMIN"]);
  if ("error" in guard) return guard.error;
  const query = request.nextUrl.searchParams.get("q")?.toLowerCase();
  const items = query
    ? auditLogs.filter((log) => `${log.actor} ${log.action} ${log.entity}`.toLowerCase().includes(query))
    : auditLogs;
  return ok({ items, total: items.length });
}
