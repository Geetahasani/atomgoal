import { Prisma, PrismaClient, Role, UnitOfMeasure, GoalStatus, CheckInStatus, NotificationType } from "@prisma/client";
import bcrypt from "bcryptjs";
import { addDays, subDays } from "date-fns";
import { calculateProgress, goalHealth, scoreGoalQuality } from "../lib/progress";

const prisma = new PrismaClient();

const demoPassword = "AtomQuest@123";

async function main() {
  await prisma.auditLog.deleteMany();
  await prisma.comment.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.escalation.deleteMany();
  await prisma.checkIn.deleteMany();
  await prisma.goalUpdate.deleteMany();
  await prisma.attachment.deleteMany();
  await prisma.goal.deleteMany();
  await prisma.sharedGoalAssignment.deleteMany();
  await prisma.sharedGoal.deleteMany();
  await prisma.session.deleteMany();
  await prisma.user.deleteMany();
  await prisma.team.deleteMany();
  await prisma.department.deleteMany();

  const passwordHash = await bcrypt.hash(demoPassword, 10);

  const departments = await Promise.all(
    [
      ["Customer Experience", "Post-sale service, NPS, and retention"],
      ["Operations", "Manufacturing, supply chain, and fulfilment"],
      ["Product & IoT", "Smart devices, app quality, and firmware"],
      ["People Success", "Talent, enablement, and culture"]
    ].map(([name, description]) =>
      prisma.department.create({ data: { name, description } })
    )
  );

  const teams = await Promise.all(
    [
      ["Service Excellence", departments[0].id],
      ["Revenue Operations", departments[0].id],
      ["Factory Automation", departments[1].id],
      ["Firmware Platform", departments[2].id],
      ["HR Business Partners", departments[3].id]
    ].map(([name, departmentId]) =>
      prisma.team.create({ data: { name, departmentId } })
    )
  );

  const admin = await prisma.user.create({
    data: {
      email: "admin@demo.com",
      name: "Ananya Rao",
      title: "Head of People Analytics",
      role: Role.ADMIN,
      avatar: "AR",
      passwordHash,
      departmentId: departments[3].id,
      teamId: teams[4].id
    }
  });

  const manager = await prisma.user.create({
    data: {
      email: "manager@demo.com",
      name: "Rohan Mehta",
      title: "Senior Manager, Customer Experience",
      role: Role.MANAGER,
      avatar: "RM",
      passwordHash,
      departmentId: departments[0].id,
      teamId: teams[0].id
    }
  });

  const employee = await prisma.user.create({
    data: {
      email: "employee@demo.com",
      name: "Meera Iyer",
      title: "Customer Success Lead",
      role: Role.EMPLOYEE,
      avatar: "MI",
      passwordHash,
      managerId: manager.id,
      departmentId: departments[0].id,
      teamId: teams[0].id
    }
  });

  const employees = await Promise.all(
    [
      ["Kabir Sharma", "Field Service Analyst", "KS"],
      ["Nisha Kapoor", "Customer Insights Specialist", "NK"],
      ["Arjun Sen", "Escalation Program Lead", "AS"],
      ["Tara Bose", "Partner Success Associate", "TB"],
      ["Vikram Pillai", "IoT Support Specialist", "VP"]
    ].map(([name, title, avatar]) =>
      prisma.user.create({
        data: {
          email: `${name.toLowerCase().replace(" ", ".")}@atomgoal.demo`,
          name,
          title,
          avatar,
          role: Role.EMPLOYEE,
          passwordHash,
          managerId: manager.id,
          departmentId: departments[0].id,
          teamId: teams[0].id
        }
      })
    )
  );

  const sharedGoal = await prisma.sharedGoal.create({
    data: {
      title: "Raise CX NPS to 72+",
      description: "Improve customer sentiment through faster closure, proactive updates, and better installation quality.",
      thrustArea: "Customer Delight",
      uom: UnitOfMeasure.NUMERIC_MIN,
      targetValue: 72,
      deadline: addDays(new Date(), 180),
      departmentId: departments[0].id,
      createdById: manager.id
    }
  });

  const goalTemplates = [
    ["Reduce repeat complaint rate", "Drive RCA-led closure of repeat complaints across top 20 cities.", "Operational Excellence", UnitOfMeasure.PERCENTAGE, 18, 20],
    ["Close premium escalations within SLA", "Improve SLA adherence for priority service escalations.", "Customer Delight", UnitOfMeasure.PERCENTAGE, 95, 20],
    ["Launch proactive service nudges", "Partner with Product to trigger nudges for predicted service issues.", "Smart Automation", UnitOfMeasure.TIMELINE, 1, 15],
    ["Maintain zero data quality defects", "Keep weekly service dashboard defect-free after CRM sync.", "Governance", UnitOfMeasure.ZERO_BASED, 0, 15],
    ["Improve first-contact resolution", "Increase FCR through better diagnostics scripts and field partner enablement.", "Execution", UnitOfMeasure.NUMERIC_MIN, 82, 20],
    ["Shared CX NPS uplift", "Department KPI synced from manager-assigned shared goal.", "Customer Delight", UnitOfMeasure.NUMERIC_MIN, 72, 10]
  ] as const;

  async function createGoalsForUser(userId: string, offset = 0) {
    const goals = [];
    for (const [index, [title, description, thrustArea, uom, targetValue, weightage]] of goalTemplates.entries()) {
      const quality = scoreGoalQuality({ title, description, weightage, targetValue, deadline: addDays(new Date(), 55 + index * 18) });
      const goal = await prisma.goal.create({
        data: {
          ownerId: userId,
          sharedGoalId: title.includes("Shared") ? sharedGoal.id : undefined,
          title,
          description,
          thrustArea,
          uom,
          targetValue,
          weightage,
          deadline: addDays(new Date(), 55 + index * 18 + offset),
          order: index + 1,
          status: index === 2 && offset > 0 ? GoalStatus.REVISION_REQUESTED : GoalStatus.APPROVED,
          clarityScore: quality.clarityScore,
          riskScore: quality.riskScore,
          submittedAt: subDays(new Date(), 24),
          approvedAt: index === 2 && offset > 0 ? null : subDays(new Date(), 14),
          lockedAt: index === 2 && offset > 0 ? null : subDays(new Date(), 14),
          managerComment: index === 2 && offset > 0 ? "Tighten the milestone and define a measurable launch gate." : "Approved. Keep quarterly evidence attached."
        }
      });
      goals.push(goal);

      for (let quarter = 1; quarter <= 4; quarter++) {
        const rawAchievement = uom === UnitOfMeasure.ZERO_BASED ? (quarter < 3 ? 0 : 1) : targetValue * (0.48 + quarter * 0.12 + offset / 220);
        const progress = calculateProgress(uom, targetValue, rawAchievement, new Date(), goal.deadline);
        await prisma.checkIn.create({
          data: {
            goalId: goal.id,
            quarter,
            achievement: Number(rawAchievement.toFixed(1)),
            status: progress > 92 ? CheckInStatus.COMPLETED : progress > 72 ? CheckInStatus.ON_TRACK : CheckInStatus.AT_RISK,
            confidence: Math.min(96, Math.round(progress - 8 + quarter * 2)),
            blockers: quarter === 2 && progress < 75 ? "Vendor dependency and dashboard data lag." : null,
            employeeNote: `Q${quarter} evidence uploaded with action log and business impact.`,
            managerRating: quarter < 4 ? Math.min(5, Math.max(3, Math.round(progress / 22))) : null,
            managerFeedback: quarter < 4 ? `Q${quarter} review: ${goalHealth(progress).label}. Focus on adoption evidence.` : null,
            reviewedAt: quarter < 4 ? subDays(new Date(), 30 - quarter * 4) : null
          }
        });
      }
    }

    await prisma.sharedGoalAssignment.upsert({
      where: { sharedGoalId_userId: { sharedGoalId: sharedGoal.id, userId } },
      create: { sharedGoalId: sharedGoal.id, userId, weightage: 10 },
      update: { weightage: 10 }
    });

    return goals;
  }

  const meeraGoals = await createGoalsForUser(employee.id);
  for (const [idx, user] of employees.entries()) {
    await createGoalsForUser(user.id, idx * 7 - 10);
  }

  await Promise.all([
    prisma.notification.create({
      data: {
        userId: employee.id,
        type: NotificationType.FEEDBACK,
        title: "Q3 feedback added",
        body: "Rohan added structured feedback on your proactive service nudges goal.",
        actionUrl: "/check-ins"
      }
    }),
    prisma.notification.create({
      data: {
        userId: employee.id,
        type: NotificationType.REMINDER,
        title: "Q4 check-in due in 5 days",
        body: "Update achievements and blockers before manager review.",
        actionUrl: "/check-ins"
      }
    }),
    prisma.notification.create({
      data: {
        userId: manager.id,
        type: NotificationType.APPROVAL,
        title: "3 goal sheets need approval",
        body: "Revision requests and submitted goals are waiting in your manager queue.",
        actionUrl: "/approvals"
      }
    }),
    prisma.escalation.create({
      data: {
        userId: employees[1].id,
        managerId: manager.id,
        reason: "Q4 check-in overdue by 4 days",
        level: 2,
        dueAt: addDays(new Date(), 1)
      }
    })
  ]);

  await prisma.comment.create({
    data: {
      goalId: meeraGoals[1].id,
      authorId: manager.id,
      body: "@Meera strong SLA recovery in West region. Add before/after impact for review calibration.",
      mentions: ["Meera"],
      reactions: { rocket: 2, check: 1 }
    }
  });

  await prisma.auditLog.createMany({
    data: [
      {
        actorId: manager.id,
        entityType: "Goal",
        entityId: meeraGoals[0].id,
        goalId: meeraGoals[0].id,
        action: "APPROVED",
        oldValue: { status: "SUBMITTED" },
        newValue: { status: "APPROVED", locked: true }
      },
      {
        actorId: admin.id,
        entityType: "GoalCycle",
        entityId: "FY26-Q4",
        action: "CONFIGURED_ESCALATION_RULE",
        oldValue: { slaDays: 7 },
        newValue: { slaDays: 5, path: "Employee -> Manager -> HR" }
      },
      {
        actorId: manager.id,
        entityType: "SharedGoal",
        entityId: sharedGoal.id,
        action: "PROPAGATED_SHARED_GOAL",
        oldValue: Prisma.JsonNull,
        newValue: { assignees: employees.length + 1, health: "On Track" }
      }
    ]
  });

  console.log(`Seeded AtomGoal demo data. Password for all demo users: ${demoPassword}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
