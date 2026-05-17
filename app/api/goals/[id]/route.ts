import { NextRequest } from "next/server";
import { ok, fail, handleApiError } from "@/lib/api";
import { requireRole } from "@/lib/auth";
import { demoGoals } from "@/lib/demo-data";
import { goalSchema } from "@/lib/validations";

type Context = { params: Promise<{ id: string }> };

export async function GET(_: NextRequest, context: Context) {
  const guard = await requireRole(["EMPLOYEE", "MANAGER", "ADMIN"]);
  if ("error" in guard) return guard.error;
  const { id } = await context.params;
  const goal = demoGoals.find((candidate) => candidate.id === id);
  return goal ? ok(goal) : fail("Goal not found", 404);
}

export async function PATCH(request: NextRequest, context: Context) {
  try {
    const guard = await requireRole(["EMPLOYEE", "MANAGER", "ADMIN"]);
    if ("error" in guard) return guard.error;
    const { id } = await context.params;
    const goal = demoGoals.find((candidate) => candidate.id === id);
    if (!goal) return fail("Goal not found", 404);
    const patch = goalSchema.partial().parse(await request.json());
    return ok({ ...goal, ...patch, audit: "PATCH_CAPTURED" });
  } catch (error) {
    return handleApiError(error);
  }
}
