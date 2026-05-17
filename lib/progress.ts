export type Uom = "NUMERIC_MIN" | "NUMERIC_MAX" | "PERCENTAGE" | "TIMELINE" | "ZERO_BASED";

export function calculateProgress(
  uom: Uom,
  target: number,
  achievement: number,
  completionDate?: Date | string | null,
  deadline?: Date | string | null
) {
  if (uom === "NUMERIC_MIN" || uom === "PERCENTAGE") {
    return clamp((achievement / Math.max(target, 0.0001)) * 100);
  }

  if (uom === "NUMERIC_MAX") {
    if (achievement <= 0) return 100;
    return clamp((target / achievement) * 100);
  }

  if (uom === "ZERO_BASED") {
    return achievement === 0 ? 100 : 0;
  }

  if (uom === "TIMELINE") {
    if (!completionDate || !deadline) return 0;
    const completed = new Date(completionDate).getTime();
    const due = new Date(deadline).getTime();
    return completed <= due ? 100 : clamp(100 - ((completed - due) / 86_400_000) * 5);
  }

  return 0;
}

export function clamp(value: number, min = 0, max = 120) {
  return Math.max(min, Math.min(max, Number.isFinite(value) ? value : 0));
}

export function goalHealth(progress: number, riskScore = 20) {
  if (progress >= 95 && riskScore < 35) return { label: "Excellent", tone: "success" as const };
  if (progress >= 75 && riskScore < 55) return { label: "On Track", tone: "atom" as const };
  if (progress >= 55) return { label: "Watch", tone: "warning" as const };
  return { label: "At Risk", tone: "danger" as const };
}

export function scoreGoalQuality(goal: {
  title: string;
  description: string;
  weightage: number;
  targetValue: number;
  deadline: Date;
}) {
  const hasMetric = /\d|%|sla|nps|rate|score|timeline|zero/i.test(`${goal.title} ${goal.description}`);
  const isSpecific = goal.description.length > 70;
  const weightHealthy = goal.weightage >= 10 && goal.weightage <= 30;
  const deadlineDays = Math.ceil((goal.deadline.getTime() - Date.now()) / 86_400_000);
  const clarityScore =
    45 +
    (hasMetric ? 18 : 0) +
    (isSpecific ? 16 : 0) +
    (weightHealthy ? 13 : 0) +
    (deadlineDays > 15 && deadlineDays < 220 ? 8 : 0);
  const riskScore = clamp(100 - clarityScore + (deadlineDays < 30 ? 20 : 0), 8, 88);

  return {
    clarityScore: Math.round(clamp(clarityScore, 0, 100)),
    riskScore: Math.round(riskScore),
    suggestions: [
      hasMetric ? "Metric detected" : "Add a measurable KPI or business threshold.",
      isSpecific ? "Scope is clear" : "Explain the business outcome and execution method.",
      weightHealthy ? "Weightage is balanced" : "Keep weightage between 10% and 30% for calibration."
    ]
  };
}

export function suggestedWeightages(goalCount: number) {
  if (goalCount <= 0) return [];
  const base = Math.floor(100 / goalCount / 5) * 5;
  const values = Array.from({ length: goalCount }, () => Math.max(10, base));
  let remaining = 100 - values.reduce((sum, value) => sum + value, 0);
  let index = 0;
  while (remaining !== 0) {
    const delta = remaining > 0 ? 5 : -5;
    if (values[index] + delta >= 10) {
      values[index] += delta;
      remaining -= delta;
    }
    index = (index + 1) % values.length;
  }
  return values;
}
