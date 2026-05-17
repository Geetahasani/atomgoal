import { AlertTriangle, CheckCircle2, Clock3, Target, TrendingUp, Users } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { MetricCard } from "@/components/dashboard/metric-card";
import { ActivityFeed } from "@/components/dashboard/activity-feed";
import { TrendChart, TeamComparisonChart, HeatmapCard } from "@/components/charts/performance-charts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { demoGoals, escalations } from "@/lib/demo-data";

export default function DashboardPage() {
  const score = Math.round(demoGoals.reduce((sum, goal) => sum + goal.progress * (goal.weightage / 100), 0));

  return (
    <>
      <PageHeader
        eyebrow="Executive cockpit"
        title="Goal alignment and performance command center"
        description="A role-aware workspace for goal approvals, quarterly progress, shared departmental KPIs, escalations, and audit-ready accountability."
        actions={
          <>
            <Button variant="outline">Run demo tour</Button>
            <Button>New goal cycle</Button>
          </>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Weighted performance" value={`${score}%`} delta="+7% vs Q2" icon={TrendingUp} tone="success" />
        <MetricCard label="Approved goals" value="92%" delta="Locked and auditable" icon={CheckCircle2} tone="atom" />
        <MetricCard label="Pending approvals" value="3" delta="SLA 23h left" icon={Clock3} tone="warning" />
        <MetricCard label="At-risk goals" value="5" delta="2 escalated" icon={AlertTriangle} tone="danger" />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1.5fr)_minmax(360px,.8fr)]">
        <TrendChart />
        <Card className="glass">
          <CardHeader>
            <CardTitle>AI performance insight</CardTitle>
            <CardDescription>Generated from clarity score, check-in quality, risk trend, and SLA history.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-lg bg-background/70 p-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="font-medium">Goal clarity</span>
                <Badge variant="success">86/100</Badge>
              </div>
              <Progress value={86} />
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                Goals are well aligned to Customer Delight and Execution. One automation goal needs a measurable launch gate before final approval.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-background/70 p-4">
                <p className="text-sm text-muted-foreground">Predicted Q4</p>
                <p className="mt-1 text-2xl font-bold">91%</p>
              </div>
              <div className="rounded-lg bg-background/70 p-4">
                <p className="text-sm text-muted-foreground">Streak</p>
                <p className="mt-1 text-2xl font-bold">7 weeks</p>
              </div>
            </div>
            <Button className="w-full">Generate manager summary</Button>
          </CardContent>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <TeamComparisonChart />
        <HeatmapCard />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_420px]">
        <Card>
          <CardHeader>
            <CardTitle>Shared KPI propagation</CardTitle>
            <CardDescription>Department goals linked to employee sheets with read-only title and target.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {demoGoals.filter((goal) => goal.shared || goal.progress < 80).map((goal) => (
              <div key={goal.id} className="rounded-lg border p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <Target className="h-4 w-4 text-primary" />
                      <h3 className="font-semibold">{goal.title}</h3>
                      {goal.shared && <Badge variant="atom">Shared goal</Badge>}
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">{goal.thrustArea} · {goal.weightage}% weightage</p>
                  </div>
                  <Badge variant={goal.health.tone === "danger" ? "danger" : goal.health.tone === "warning" ? "warning" : "success"}>{goal.health.label}</Badge>
                </div>
                <Progress value={goal.progress} className="mt-3" />
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-4 w-4 text-primary" />
                Escalation engine
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {escalations.map((item) => (
                <div key={`${item.employee}-${item.reason}`} className="rounded-lg border p-3">
                  <div className="flex items-center justify-between">
                    <p className="font-medium">{item.employee}</p>
                    <Badge variant={item.level > 1 ? "danger" : "warning"}>L{item.level}</Badge>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{item.reason}</p>
                  <p className="mt-2 text-xs font-semibold text-primary">SLA timer: {item.due}</p>
                </div>
              ))}
            </CardContent>
          </Card>
          <ActivityFeed />
        </div>
      </div>
    </>
  );
}
