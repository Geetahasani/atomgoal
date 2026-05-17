import { NextRequest } from "next/server";
import { ok, handleApiError } from "@/lib/api";
import { requireRole } from "@/lib/auth";
import { demoGoals } from "@/lib/demo-data";
import { goalSheetSchema } from "@/lib/validations";

export async function GET(request: NextRequest) {
  const guard = await requireRole(["EMPLOYEE", "MANAGER", "ADMIN"]);
  if ("error" in guard) return guard.error;

  const status = request.nextUrl.searchParams.get("status");
  const page = Number(request.nextUrl.searchParams.get("page") ?? 1);
  const pageSize = Number(request.nextUrl.searchParams.get("pageSize") ?? 10);
  const filtered = status ? demoGoals.filter((goal) => goal.status === status) : demoGoals;
  const start = (page - 1) * pageSize;

  return ok({
    items: filtered.slice(start, start + pageSize),
    page,
    pageSize,
    total: filtered.length
  });
}

export async function POST(request: NextRequest) {
  try {
    const guard = await requireRole(["EMPLOYEE", "MANAGER", "ADMIN"]);
    if ("error" in guard) return guard.error;
    const body = goalSheetSchema.parse(await request.json());
    return ok({ status: "DRAFT_SAVED", count: body.goals.length });
  } catch (error) {
    return handleApiError(error);
  }
}
