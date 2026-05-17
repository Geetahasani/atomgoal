import { Download, Filter, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DepartmentChart, HeatmapCard, RadarPerformance, TeamComparisonChart, TrendChart } from "@/components/charts/performance-charts";
import { departments, teamMembers } from "@/lib/demo-data";

export default function AnalyticsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Insights layer"
        title="Performance analytics that leaders can act on"
        description="Employee, manager, and HR views with filters, downloadable charts, risk prediction, and comparison analytics."
        actions={
          <>
            <Button variant="outline"><Filter className="h-4 w-4" />Filters</Button>
            <Button><Download className="h-4 w-4" />Download charts</Button>
          </>
        }
      />

      <div className="grid gap-6 xl:grid-cols-2">
        <TrendChart />
        <RadarPerformance />
        <TeamComparisonChart />
        <DepartmentChart />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_420px]">
        <HeatmapCard />
        <Card className="glass">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" />
              Performance insight summary
            </CardTitle>
            <CardDescription>Demo-ready AI-inspired narrative generated from heuristics.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-sm leading-6">
            <p>
              Customer Experience shows strong Q3 momentum with 91% check-in completion and a 7-point weighted performance lift. Shared NPS goal is on track, but automation milestones need clearer acceptance criteria.
            </p>
            <div className="grid grid-cols-2 gap-3">
              {[
                ["Top performer", "Nisha Kapoor"],
                ["Risk cluster", "Escalations"],
                ["Best department", departments[3].name],
                ["Watchlist", teamMembers[3].name]
              ].map(([label, value]) => (
                <div key={label} className="rounded-lg bg-background/70 p-3">
                  <p className="text-xs text-muted-foreground">{label}</p>
                  <p className="font-semibold">{value}</p>
                </div>
              ))}
            </div>
            <Badge variant="atom">Suggested nudge: schedule manager check-in for high-risk goals within 48 hours.</Badge>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
