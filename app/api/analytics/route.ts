import { ok } from "@/lib/api";
import { departments, heatmap, quarterlyTrend, radarData, teamMembers } from "@/lib/demo-data";
import { requireRole } from "@/lib/auth";

export async function GET() {
  const guard = await requireRole(["EMPLOYEE", "MANAGER", "ADMIN"]);
  if ("error" in guard) return guard.error;
  return ok({
    employee: { quarterlyTrend, heatmap, radarData },
    manager: { teamMembers, pendingApprovals: 3, checkInCompletion: 78 },
    admin: { departments, completionRate: 86, escalationRate: 7, auditEvents: 1284 }
  });
}
