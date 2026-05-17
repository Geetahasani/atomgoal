import { z } from "zod";

export const goalSchema = z.object({
  title: z.string().min(8, "Use a specific, outcome-oriented title"),
  description: z.string().min(30, "Describe the business outcome and execution plan"),
  thrustArea: z.string().min(2, "Choose a thrust area"),
  uom: z.enum(["NUMERIC_MIN", "NUMERIC_MAX", "PERCENTAGE", "TIMELINE", "ZERO_BASED"]),
  targetValue: z.coerce.number().min(0),
  weightage: z.coerce.number().int().min(10, "Each goal needs at least 10% weightage").max(100),
  deadline: z.coerce.date(),
  notes: z.string().optional()
});

export const goalSheetSchema = z.object({
  goals: z
    .array(goalSchema)
    .min(1)
    .max(8, "Goal sheet can contain at most 8 goals")
    .refine((goals) => goals.reduce((sum, goal) => sum + goal.weightage, 0) === 100, {
      message: "Total goal weightage must equal 100%"
    })
});

export const checkInSchema = z.object({
  goalId: z.string(),
  quarter: z.coerce.number().int().min(1).max(4),
  achievement: z.coerce.number().min(0),
  status: z.enum(["NOT_STARTED", "ON_TRACK", "AT_RISK", "COMPLETED"]),
  confidence: z.coerce.number().int().min(0).max(100),
  blockers: z.string().optional(),
  employeeNote: z.string().optional()
});

export const approvalSchema = z.object({
  goalId: z.string(),
  action: z.enum(["APPROVE", "REJECT", "REQUEST_REVISION", "INLINE_EDIT"]),
  comment: z.string().min(4).optional(),
  weightage: z.coerce.number().int().min(10).max(100).optional(),
  targetValue: z.coerce.number().min(0).optional()
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1)
});
