"use client";

import { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck, Building2, KeyRound, LockKeyhole, Mail, ShieldCheck, Sparkles, Target, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { demoUsers } from "@/lib/demo-data";
import { useAtomGoalStore } from "@/lib/store";

const roleIcons = {
  EMPLOYEE: Target,
  MANAGER: Users,
  ADMIN: ShieldCheck
};

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { loginAs } = useAtomGoalStore();
  const next = searchParams.get("next") ?? "/dashboard";

  async function demoLogin(email: string) {
    loginAs(email);
    await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password: "AtomQuest@123" })
    });
    router.push(next);
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_20%_10%,rgba(33,104,105,.18),transparent_30%),radial-gradient(circle_at_80%_0%,rgba(242,175,41,.20),transparent_26%),linear-gradient(135deg,hsl(var(--background)),hsl(var(--muted)))]">
      <div className="absolute right-5 top-5">
        <ThemeToggle />
      </div>
      <div className="container grid min-h-screen items-center gap-10 py-10 lg:grid-cols-[1.05fr_.95fr]">
        <motion.section initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
          <Badge variant="atom" className="mb-5 gap-1">
            <Sparkles className="h-3 w-3" />
            ATOMQUEST Hackathon Edition
          </Badge>
          <h1 className="max-w-3xl text-4xl font-bold tracking-normal md:text-6xl">
            AtomGoal
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
            Intelligent goal setting, approvals, quarterly check-ins, shared KPIs, audit governance, and performance analytics in one polished enterprise portal.
          </p>
          <div className="mt-8 grid max-w-3xl gap-3 sm:grid-cols-3">
            {[
              ["92%", "Approval visibility"],
              ["4x", "Quarterly cadence"],
              ["100%", "RBAC workflows"]
            ].map(([value, label]) => (
              <div key={label} className="glass rounded-lg p-4">
                <div className="text-2xl font-bold">{value}</div>
                <div className="text-sm text-muted-foreground">{label}</div>
              </div>
            ))}
          </div>
        </motion.section>

        <motion.section initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: 0.1 }}>
          <Card className="glass overflow-hidden">
            <CardContent className="p-6">
              <div className="mb-6 flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xl font-bold">
                    <div className="grid h-9 w-9 place-items-center rounded-lg bg-primary text-primary-foreground">
                      <Building2 className="h-5 w-5" />
                    </div>
                    Sign in to AtomGoal
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">Use demo cards for a judge-friendly walkthrough.</p>
                </div>
                <Badge variant="success">SSO Ready</Badge>
              </div>

              <div className="space-y-3">
                <label className="text-sm font-medium">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input className="pl-9" placeholder="employee@demo.com" />
                </div>
                <label className="text-sm font-medium">Password</label>
                <div className="relative">
                  <LockKeyhole className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input className="pl-9" type="password" placeholder="AtomQuest@123" />
                </div>
                <Button className="w-full" onClick={() => demoLogin("employee@demo.com")}>
                  Continue
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button variant="outline" className="w-full">
                  <KeyRound className="h-4 w-4" />
                  Continue with Microsoft Entra ID
                </Button>
              </div>

              <div className="my-6 h-px bg-border" />

              <div className="grid gap-3">
                {demoUsers.map((user) => {
                  const Icon = roleIcons[user.role];
                  return (
                    <button
                      key={user.email}
                      onClick={() => demoLogin(user.email)}
                      className="group flex items-center gap-3 rounded-lg border bg-background/75 p-3 text-left transition hover:border-primary hover:shadow-crisp"
                    >
                      <div className="grid h-11 w-11 place-items-center rounded-lg bg-primary/10 text-primary">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <p className="font-semibold">{user.role[0] + user.role.slice(1).toLowerCase()}</p>
                          <Badge variant="secondary">{user.email}</Badge>
                        </div>
                        <p className="truncate text-sm text-muted-foreground">{user.name} · {user.title}</p>
                      </div>
                      <BadgeCheck className="h-4 w-4 text-primary opacity-0 transition group-hover:opacity-100" />
                    </button>
                  );
                })}
              </div>

              <a href="/forgot-password" className="mt-5 inline-block text-sm font-medium text-primary">
                Forgot password?
              </a>
            </CardContent>
          </Card>
        </motion.section>
      </div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<main className="grid min-h-screen place-items-center">Loading AtomGoal...</main>}>
      <LoginContent />
    </Suspense>
  );
}
