import { NextRequest } from "next/server";
import { ok, handleApiError } from "@/lib/api";
import { requireRole } from "@/lib/auth";
import { demoGoals, quarterlyTrend } from "@/lib/demo-data";
import { calculateProgress } from "@/lib/progress";
import { checkInSchema } from "@/lib/validations";

export async function GET() {
  const guard = await requireRole(["EMPLOYEE", "MANAGER", "ADMIN"]);
  if ("error" in guard) return guard.error;
  return ok({ trend: quarterlyTrend, goals: demoGoals });
}

export async function POST(request: NextRequest) {
  try {
    const guard = await requireRole(["EMPLOYEE", "MANAGER", "ADMIN"]);
    if ("error" in guard) return guard.error;
    const checkIn = checkInSchema.parse(await request.json());
    const goal = demoGoals.find((candidate) => candidate.id === checkIn.goalId);
    const progress = goal ? calculateProgress(goal.uom, goal.targetValue, checkIn.achievement, new Date(), goal.deadline) : 0;
    return ok({ ...checkIn, progress: Math.round(progress), auditLogged: true, managerNotificationQueued: true });
  } catch (error) {
    return handleApiError(error);
  }
}
