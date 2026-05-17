import { CalendarCheck2, MessageSquare, TrendingUp } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TrendChart } from "@/components/charts/performance-charts";
import { demoGoals, quarterlyTrend } from "@/lib/demo-data";

export default function CheckInsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Quarterly cadence"
        title="Q1-Q4 achievement tracking"
        description="Employees update actuals, confidence, blockers, and evidence while managers add feedback and ratings."
        actions={<Button><CalendarCheck2 className="h-4 w-4" />Submit Q4 check-in</Button>}
      />

      <Tabs defaultValue="Q4">
        <TabsList>
          {["Q1", "Q2", "Q3", "Q4"].map((quarter) => <TabsTrigger key={quarter} value={quarter}>{quarter}</TabsTrigger>)}
        </TabsList>
        {["Q1", "Q2", "Q3", "Q4"].map((quarter, index) => (
          <TabsContent key={quarter} value={quarter}>
            <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
              <Card>
                <CardHeader>
                  <CardTitle>{quarter} check-in workspace</CardTitle>
                  <CardDescription>Target versus actual comparison, employee blocker notes, and manager review quality.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {demoGoals.map((goal) => (
                    <div key={goal.id} className="rounded-lg border p-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="font-semibold">{goal.title}</p>
                            {goal.shared && <Badge variant="atom">Shared</Badge>}
                          </div>
                          <p className="text-sm text-muted-foreground">Target {goal.targetValue} · Actual {Math.round(goal.achievement * (0.6 + index * 0.14))}</p>
                        </div>
                        <Badge variant={goal.progress > 85 ? "success" : goal.progress > 65 ? "warning" : "danger"}>
                          {goal.progress > 85 ? "Completed" : goal.progress > 65 ? "On Track" : "At Risk"}
                        </Badge>
                      </div>
                      <Progress value={Math.min(100, goal.progress * (0.65 + index * 0.12))} className="mt-3" />
                      <div className="mt-4 grid gap-3 md:grid-cols-[120px_120px_1fr]">
                        <Input type="number" defaultValue={Math.round(goal.achievement * (0.6 + index * 0.14))} aria-label="Actual achievement" />
                        <Input type="number" defaultValue={Math.min(99, 68 + index * 7)} aria-label="Confidence score" />
                        <Textarea defaultValue={index === 2 ? "Vendor dependency cleared; scaling evidence across remaining cities." : ""} aria-label="Blockers and evidence" />
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <div className="space-y-6">
                <Card className="glass">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-primary" />
                      {quarter} milestone score
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-5xl font-bold">{quarterlyTrend[index].score}%</div>
                    <p className="mt-2 text-sm text-muted-foreground">Target {quarterlyTrend[index].target}% · Confidence {quarterlyTrend[index].confidence}%</p>
                    <Progress value={quarterlyTrend[index].score} className="mt-4" />
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MessageSquare className="h-4 w-4 text-primary" />
                      Manager feedback
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Textarea placeholder="Add structured feedback, calibration notes, and rating rationale." />
                    <Input placeholder="Quality rating 1-5" />
                    <Button className="w-full">Save feedback</Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
        ))}
      </Tabs>

      <div className="mt-6">
        <TrendChart />
      </div>
    </>
  );
}
