"use client";

import * as React from "react";
import { Reorder, motion } from "framer-motion";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { AlertTriangle, Bot, CheckCircle2, GripVertical, Link2, Plus, Save, Send, Sparkles, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { goalSchema } from "@/lib/validations";
import { scoreGoalQuality, suggestedWeightages } from "@/lib/progress";
import { useAtomGoalStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const formSchema = goalSchema.extend({
  deadline: z.string().min(1)
});

type GoalForm = z.infer<typeof formSchema>;

const emptyGoal: GoalForm = {
  title: "",
  description: "",
  thrustArea: "Execution",
  uom: "NUMERIC_MIN",
  targetValue: 100,
  weightage: 10,
  deadline: new Date(Date.now() + 45 * 86_400_000).toISOString().slice(0, 10),
  notes: ""
};

export function GoalBuilder() {
  const { goals, reorderGoals, updateGoal } = useAtomGoalStore();
  const total = goals.reduce((sum, goal) => sum + goal.weightage, 0);
  const duplicates = new Set<string>();
  goals.forEach((goal, index) => {
    if (goals.findIndex((candidate) => candidate.title.toLowerCase() === goal.title.toLowerCase()) !== index) {
      duplicates.add(goal.id);
    }
  });

  const form = useForm<GoalForm>({
    resolver: zodResolver(formSchema),
    defaultValues: emptyGoal
  });

  const draft = form.watch();
  const quality = scoreGoalQuality({
    title: draft.title || "Draft goal",
    description: draft.description || "",
    weightage: Number(draft.weightage || 10),
    targetValue: Number(draft.targetValue || 0),
    deadline: new Date(draft.deadline || Date.now())
  });

  const addGoal = form.handleSubmit((values) => {
    if (goals.length >= 8) return;
    const id = `goal_${Date.now()}`;
    const progress = 0;
    reorderGoals([
      ...goals,
      {
        id,
        ownerId: "usr_employee",
        ownerName: "Meera Iyer",
        title: values.title,
        description: values.description,
        thrustArea: values.thrustArea,
        uom: values.uom,
        targetValue: Number(values.targetValue),
        weightage: Number(values.weightage),
        achievement: 0,
        deadline: new Date(values.deadline).toISOString(),
        status: "DRAFT",
        order: goals.length + 1,
        shared: false,
        progress,
        health: { label: "Draft", tone: "warning" },
        clarityScore: quality.clarityScore,
        riskScore: quality.riskScore,
        suggestions: quality.suggestions,
        managerComment: "Autosaved draft. Submit when weightage reaches 100%.",
        comments: []
      }
    ]);
    form.reset(emptyGoal);
  });

  const applySuggestedWeights = () => {
    const weights = suggestedWeightages(goals.length);
    reorderGoals(goals.map((goal, index) => ({ ...goal, weightage: weights[index] ?? goal.weightage })));
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_390px]">
      <div className="space-y-4">
        <Card>
          <CardHeader className="pb-3">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <CardTitle>Goal sheet builder</CardTitle>
                <CardDescription>Drag to reorder, validate weightage, and submit for manager approval.</CardDescription>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={applySuggestedWeights}>
                  <Sparkles className="h-4 w-4" />
                  Balance weights
                </Button>
                <Button disabled={total !== 100}>
                  <Send className="h-4 w-4" />
                  Submit sheet
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="mb-5 rounded-lg border bg-muted/50 p-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm font-medium">Total weightage</span>
                <Badge variant={total === 100 ? "success" : total > 100 ? "danger" : "warning"}>{total}% / 100%</Badge>
              </div>
              <Progress value={Math.min(total, 100)} />
              <p className="mt-2 text-xs text-muted-foreground">Rules: up to 8 goals, each at least 10%, total exactly 100%.</p>
            </div>

            <Reorder.Group axis="y" values={goals} onReorder={reorderGoals} className="space-y-3">
              {goals.map((goal) => (
                <Reorder.Item key={goal.id} value={goal}>
                  <motion.div layout className={cn("rounded-lg border bg-card p-4 transition hover:shadow-crisp", goal.shared && "border-primary/40 bg-primary/5")}>
                    <div className="flex flex-col gap-4 md:flex-row md:items-start">
                      <GripVertical className="mt-1 h-5 w-5 cursor-grab text-muted-foreground" />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-semibold">{goal.title}</h3>
                          <Badge variant={goal.status === "APPROVED" ? "success" : goal.status === "REVISION_REQUESTED" ? "warning" : "secondary"}>{goal.status.replaceAll("_", " ")}</Badge>
                          {goal.shared && (
                            <Badge variant="atom" className="gap-1">
                              <Link2 className="h-3 w-3" />
                              Shared goal
                            </Badge>
                          )}
                          {duplicates.has(goal.id) && <Badge variant="danger">Duplicate</Badge>}
                        </div>
                        <p className="mt-2 text-sm leading-6 text-muted-foreground">{goal.description}</p>
                        <div className="mt-3 grid gap-3 text-sm md:grid-cols-4">
                          <div>
                            <span className="text-muted-foreground">Thrust</span>
                            <p className="font-medium">{goal.thrustArea}</p>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Target</span>
                            <p className="font-medium">{goal.targetValue} · {goal.uom.replaceAll("_", " ")}</p>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Progress</span>
                            <p className="font-medium">{goal.progress}% · {goal.health.label}</p>
                          </div>
                          <div>
                            <span className="text-muted-foreground">AI clarity</span>
                            <p className="font-medium">{goal.clarityScore}/100</p>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Input
                          aria-label={`${goal.title} weightage`}
                          type="number"
                          min={10}
                          disabled={goal.shared}
                          value={goal.weightage}
                          className="w-20"
                          onChange={(event) => updateGoal(goal.id, { weightage: Number(event.target.value) })}
                        />
                        <Button variant="ghost" size="icon" aria-label="Remove goal" disabled={goal.shared || goal.status === "APPROVED"}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                </Reorder.Item>
              ))}
            </Reorder.Group>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plus className="h-4 w-4 text-primary" />
              Add goal
            </CardTitle>
            <CardDescription>Autosaves locally for the demo; API endpoint is ready for persistence.</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-3" onSubmit={addGoal}>
              <Input placeholder="Goal title" {...form.register("title")} />
              <Textarea placeholder="Outcome, execution plan, evidence expected" {...form.register("description")} />
              <div className="grid grid-cols-2 gap-3">
                <Input placeholder="Thrust area" {...form.register("thrustArea")} />
                <Input type="number" min={10} placeholder="Weightage" {...form.register("weightage")} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Select defaultValue="NUMERIC_MIN" onValueChange={(value) => form.setValue("uom", value as GoalForm["uom"])}>
                  <SelectTrigger>
                    <SelectValue placeholder="UoM" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="NUMERIC_MIN">Numeric Min</SelectItem>
                    <SelectItem value="NUMERIC_MAX">Numeric Max</SelectItem>
                    <SelectItem value="PERCENTAGE">Percentage</SelectItem>
                    <SelectItem value="TIMELINE">Timeline</SelectItem>
                    <SelectItem value="ZERO_BASED">Zero-Based</SelectItem>
                  </SelectContent>
                </Select>
                <Input type="number" placeholder="Target" {...form.register("targetValue")} />
              </div>
              <Input type="date" {...form.register("deadline")} />
              <Button type="submit" className="w-full" disabled={goals.length >= 8}>
                <Save className="h-4 w-4" />
                Save draft goal
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="glass">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bot className="h-4 w-4 text-primary" />
              AI goal coach
            </CardTitle>
            <CardDescription>Heuristic scoring for clarity, weightage, risk, and measurability.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-4 grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-background/70 p-3">
                <p className="text-xs text-muted-foreground">Clarity score</p>
                <p className="text-2xl font-bold">{quality.clarityScore}</p>
              </div>
              <div className="rounded-lg bg-background/70 p-3">
                <p className="text-xs text-muted-foreground">Risk prediction</p>
                <p className="text-2xl font-bold">{quality.riskScore}</p>
              </div>
            </div>
            <div className="space-y-2">
              {quality.suggestions.map((suggestion) => (
                <div key={suggestion} className="flex gap-2 rounded-md bg-background/70 p-2 text-sm">
                  {suggestion.includes("Add") || suggestion.includes("Explain") || suggestion.includes("Keep") ? (
                    <AlertTriangle className="mt-0.5 h-4 w-4 text-warning" />
                  ) : (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-primary" />
                  )}
                  <span>{suggestion}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
