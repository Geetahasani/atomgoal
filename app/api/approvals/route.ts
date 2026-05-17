import { NextRequest } from "next/server";
import { ok, handleApiError } from "@/lib/api";
import { requireRole } from "@/lib/auth";
import { approvalQueue } from "@/lib/demo-data";
import { approvalSchema } from "@/lib/validations";

export async function GET() {
  const guard = await requireRole(["MANAGER", "ADMIN"]);
  if ("error" in guard) return guard.error;
  return ok({ pending: approvalQueue, history: ["Approved Meera Iyer", "Returned Arjun Sen", "Edited Kabir Sharma target"] });
}

export async function POST(request: NextRequest) {
  try {
    const guard = await requireRole(["MANAGER", "ADMIN"]);
    if ("error" in guard) return guard.error;
    const action = approvalSchema.parse(await request.json());
    return ok({
      ...action,
      status: action.action === "APPROVE" ? "APPROVED_AND_LOCKED" : action.action,
      notificationQueued: true,
      auditLogged: true
    });
  } catch (error) {
    return handleApiError(error);
  }
}
