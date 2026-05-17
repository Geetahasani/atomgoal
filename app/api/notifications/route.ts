import { ok } from "@/lib/api";
import { requireRole } from "@/lib/auth";
import { notifications } from "@/lib/demo-data";

export async function GET() {
  const guard = await requireRole(["EMPLOYEE", "MANAGER", "ADMIN"]);
  if ("error" in guard) return guard.error;
  return ok({ items: notifications, channels: ["in-app", "email-ready", "teams-ready"] });
}
