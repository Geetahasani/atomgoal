import { addDays, subDays } from "date-fns";
import { calculateProgress, goalHealth, scoreGoalQuality } from "./progress";

export type Role = "EMPLOYEE" | "MANAGER" | "ADMIN";
export type GoalStatus = "DRAFT" | "SUBMITTED" | "APPROVED" | "REJECTED" | "REVISION_REQUESTED" | "LOCKED";
export type CheckInStatus = "NOT_STARTED" | "ON_TRACK" | "AT_RISK" | "COMPLETED";
export type Uom = "NUMERIC_MIN" | "NUMERIC_MAX" | "PERCENTAGE" | "TIMELINE" | "ZERO_BASED";
export type DemoGoal = {
  id: string;
  ownerId: string;
  ownerName: string;
  title: string;
  description: string;
  thrustArea: string;
  uom: Uom;
  targetValue: number;
  weightage: number;
  achievement: number;
  deadline: string;
  status: GoalStatus;
  order: number;
  shared: boolean;
  progress: number;
  health: ReturnType<typeof goalHealth>;
  clarityScore: number;
  riskScore: number;
  suggestions: string[];
  managerComment: string;
  comments: Array<{
    author: string;
    body: string;
    createdAt: string;
    reactions: Record<string, number>;
  }>;
};

export const demoUsers = [
  {
    id: "usr_employee",
    email: "employee@demo.com",
    password: "AtomQuest@123",
    name: "Meera Iyer",
    title: "Customer Success Lead",
    role: "EMPLOYEE" as Role,
    avatar: "MI",
    department: "Customer Experience",
    team: "Service Excellence",
    managerId: "usr_manager"
  },
  {
    id: "usr_manager",
    email: "manager@demo.com",
    password: "AtomQuest@123",
    name: "Rohan Mehta",
    title: "Senior Manager, Customer Experience",
    role: "MANAGER" as Role,
    avatar: "RM",
    department: "Customer Experience",
    team: "Service Excellence"
  },
  {
    id: "usr_admin",
    email: "admin@demo.com",
    password: "AtomQuest@123",
    name: "Ananya Rao",
    title: "Head of People Analytics",
    role: "ADMIN" as Role,
    avatar: "AR",
    department: "People Success",
    team: "HR Business Partners"
  }
];

export const departments = [
  { name: "Customer Experience", completion: 86, approvals: 92, risk: 18, employees: 42 },
  { name: "Operations", completion: 79, approvals: 88, risk: 25, employees: 64 },
  { name: "Product & IoT", completion: 82, approvals: 84, risk: 22, employees: 31 },
  { name: "People Success", completion: 91, approvals: 96, risk: 12, employees: 15 }
];

const goalSeed = [
  ["goal_1", "Reduce repeat complaint rate", "Drive RCA-led closure of repeat complaints across top 20 cities with weekly defect reviews.", "Operational Excellence", "PERCENTAGE", 18, 20, 15],
  ["goal_2", "Close premium escalations within SLA", "Improve SLA adherence for priority service escalations through proactive partner follow-ups.", "Customer Delight", "PERCENTAGE", 95, 20, 95],
  ["goal_3", "Launch proactive service nudges", "Partner with Product to trigger nudges for predicted service issues and reduce inbound tickets.", "Smart Automation", "TIMELINE", 1, 15, 1],
  ["goal_4", "Maintain zero data quality defects", "Keep weekly service dashboard defect-free after CRM sync and publish exception logs.", "Governance", "ZERO_BASED", 0, 15, 0],
  ["goal_5", "Improve first-contact resolution", "Increase FCR through better diagnostics scripts and field partner enablement.", "Execution", "NUMERIC_MIN", 82, 20, 72],
  ["goal_6", "Shared CX NPS uplift", "Department KPI synced from manager-assigned shared goal.", "Customer Delight", "NUMERIC_MIN", 72, 10, 66]
] as const;

export const demoGoals: DemoGoal[] = goalSeed.map(([id, title, description, thrustArea, uom, targetValue, weightage, achievement], index) => {
  const deadline = addDays(new Date(), 45 + index * 18);
  const progress = calculateProgress(uom, targetValue, achievement, new Date(), deadline);
  const quality = scoreGoalQuality({ title, description, weightage, targetValue, deadline });
  return {
    id,
    ownerId: "usr_employee",
    ownerName: "Meera Iyer",
    title,
    description,
    thrustArea,
    uom,
    targetValue,
    weightage,
    achievement,
    deadline: deadline.toISOString(),
    status: (id === "goal_3" ? "REVISION_REQUESTED" : "APPROVED") as GoalStatus,
    order: index + 1,
    shared: id === "goal_6",
    progress: Math.round(progress),
    health: goalHealth(progress, quality.riskScore),
    clarityScore: quality.clarityScore,
    riskScore: quality.riskScore,
    suggestions: quality.suggestions,
    managerComment: id === "goal_3" ? "Tighten the milestone and define a measurable launch gate." : "Approved. Keep quarterly evidence attached.",
    comments: [
      {
        author: "Rohan Mehta",
        body: "@Meera add before/after impact for calibration.",
        createdAt: subDays(new Date(), 5).toISOString(),
        reactions: { check: 1, rocket: 2 }
      }
    ]
  };
});

export const teamMembers = [
  { id: "usr_employee", name: "Meera Iyer", role: "Customer Success Lead", score: 88, trend: 7, goals: 6, pending: 0, risk: "Low" },
  { id: "usr_kabir", name: "Kabir Sharma", role: "Field Service Analyst", score: 74, trend: -3, goals: 6, pending: 1, risk: "Medium" },
  { id: "usr_nisha", name: "Nisha Kapoor", role: "Customer Insights Specialist", score: 91, trend: 9, goals: 5, pending: 0, risk: "Low" },
  { id: "usr_arjun", name: "Arjun Sen", role: "Escalation Program Lead", score: 68, trend: -8, goals: 6, pending: 2, risk: "High" },
  { id: "usr_tara", name: "Tara Bose", role: "Partner Success Associate", score: 81, trend: 2, goals: 6, pending: 0, risk: "Medium" },
  { id: "usr_vikram", name: "Vikram Pillai", role: "IoT Support Specialist", score: 79, trend: 4, goals: 5, pending: 1, risk: "Medium" }
];

export const quarterlyTrend = [
  { quarter: "Q1", score: 62, target: 70, confidence: 68, checkIns: 72 },
  { quarter: "Q2", score: 74, target: 78, confidence: 77, checkIns: 84 },
  { quarter: "Q3", score: 83, target: 84, confidence: 86, checkIns: 91 },
  { quarter: "Q4", score: 88, target: 90, confidence: 89, checkIns: 78 }
];

export const heatmap = [
  { area: "Customer Delight", q1: 65, q2: 74, q3: 86, q4: 91 },
  { area: "Execution", q1: 58, q2: 71, q3: 80, q4: 84 },
  { area: "Governance", q1: 92, q2: 100, q3: 94, q4: 98 },
  { area: "Smart Automation", q1: 35, q2: 49, q3: 68, q4: 76 }
];

export const radarData = [
  { subject: "Clarity", value: 86, fullMark: 100 },
  { subject: "Alignment", value: 92, fullMark: 100 },
  { subject: "Execution", value: 81, fullMark: 100 },
  { subject: "Evidence", value: 78, fullMark: 100 },
  { subject: "Risk", value: 72, fullMark: 100 }
];

export const notifications = [
  { id: "n1", type: "FEEDBACK", title: "Q3 feedback added", body: "Rohan added structured feedback on proactive service nudges.", read: false, time: "12m ago" },
  { id: "n2", type: "REMINDER", title: "Q4 check-in due", body: "Update achievements and blockers before Friday.", read: false, time: "2h ago" },
  { id: "n3", type: "APPROVAL", title: "Goal sheet approved", body: "Five goals were approved and locked for FY26.", read: true, time: "3d ago" }
];

export const auditLogs = [
  { actor: "Rohan Mehta", action: "APPROVED", entity: "Reduce repeat complaint rate", oldValue: "SUBMITTED", newValue: "APPROVED", time: "Today, 10:42" },
  { actor: "Ananya Rao", action: "CONFIGURED_ESCALATION_RULE", entity: "FY26-Q4", oldValue: "SLA 7 days", newValue: "SLA 5 days", time: "Yesterday, 17:10" },
  { actor: "Rohan Mehta", action: "PROPAGATED_SHARED_GOAL", entity: "Raise CX NPS to 72+", oldValue: "0 assignees", newValue: "6 assignees", time: "May 14, 09:20" },
  { actor: "Meera Iyer", action: "UPDATED_CHECK_IN", entity: "Q3 SLA achievement", oldValue: "88%", newValue: "95%", time: "May 12, 14:34" }
];

export const escalations = [
  { employee: "Arjun Sen", reason: "Q4 check-in overdue", level: 2, due: "23h", status: "Open" },
  { employee: "Kabir Sharma", reason: "Manager approval pending", level: 1, due: "2d", status: "Acknowledged" },
  { employee: "Tara Bose", reason: "Evidence attachment missing", level: 1, due: "3d", status: "Open" }
];

export const approvalQueue = [
  { id: "ap_1", employee: "Kabir Sharma", goals: 6, submitted: "2h ago", status: "Pending Approval", score: 74 },
  { id: "ap_2", employee: "Arjun Sen", goals: 6, submitted: "1d ago", status: "Revision Requested", score: 68 },
  { id: "ap_3", employee: "Vikram Pillai", goals: 5, submitted: "2d ago", status: "Pending Approval", score: 79 }
];
