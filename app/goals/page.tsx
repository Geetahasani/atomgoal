import { PageHeader } from "@/components/layout/page-header";
import { GoalBuilder } from "@/components/goals/goal-builder";

export default function GoalsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Employee workspace"
        title="Create, validate, and submit goals"
        description="A real-world goal sheet workflow with autosave, AI quality scoring, duplicate detection, shared-goal controls, and manager-ready validation."
      />
      <GoalBuilder />
    </>
  );
}
