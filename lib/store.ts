"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { demoGoals, demoUsers, notifications, type DemoGoal, type Role } from "./demo-data";

type SessionUser = (typeof demoUsers)[number];

type AtomGoalState = {
  user: SessionUser | null;
  role: Role;
  goals: DemoGoal[];
  notifications: typeof notifications;
  loginAs: (email: string) => void;
  switchRole: (role: Role) => void;
  logout: () => void;
  updateGoal: (id: string, patch: Partial<DemoGoal>) => void;
  reorderGoals: (goals: DemoGoal[]) => void;
  markNotificationRead: (id: string) => void;
  resetDemo: () => void;
};

export const useAtomGoalStore = create<AtomGoalState>()(
  persist(
    (set) => ({
      user: demoUsers[0],
      role: "EMPLOYEE",
      goals: demoGoals,
      notifications,
      loginAs: (email) => {
        const user = demoUsers.find((candidate) => candidate.email === email) ?? demoUsers[0];
        set({ user, role: user.role });
      },
      switchRole: (role) => {
        const user = demoUsers.find((candidate) => candidate.role === role) ?? demoUsers[0];
        set({ user, role, ...(user ? { user } : {}) });
      },
      logout: () => set({ user: null, role: "EMPLOYEE" }),
      updateGoal: (id, patch) =>
        set((state) => ({
          goals: state.goals.map((goal) => (goal.id === id ? { ...goal, ...patch } : goal))
        })),
      reorderGoals: (goals) => set({ goals: goals.map((goal, index) => ({ ...goal, order: index + 1 })) }),
      markNotificationRead: (id) =>
        set((state) => ({
          notifications: state.notifications.map((notification) =>
            notification.id === id ? { ...notification, read: true } : notification
          )
        })),
      resetDemo: () => set({ user: demoUsers[0], role: "EMPLOYEE", goals: demoGoals, notifications })
    }),
    {
      name: "atomgoal-demo-session"
    }
  )
);
