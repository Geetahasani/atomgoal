import { ok } from "@/lib/api";
import { demoGoals, notifications } from "@/lib/demo-data";

export async function POST() {
  return ok({
    message: "Demo state reset. Run npm run db:seed to reset PostgreSQL data.",
    goals: demoGoals,
    notifications
  });
}
