"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, MessageSquareText, PencilLine, RotateCcw, Sparkles, X } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { approvalQueue, demoGoals } from "@/lib/demo-data";

export default function ApprovalsPage() {
  const [celebrated, setCelebrated] = useState(false);

  return (
    <>
      <PageHeader
        eyebrow="Manager workflow"
        title="Approval queue and calibration desk"
        description="Approve, reject, edit targets, request revision, and capture structured feedback with a full approval history."
        actions={<Button onClick={() => setCelebrated(true)}><Check className="h-4 w-4" />Approve selected</Button>}
      />

      {celebrated && (
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-5 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-200"
        >
          Approval completed, goals locked, employee notified, and audit log captured.
        </motion.div>
      )}

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_390px]">
        <Card>
          <CardHeader>
            <CardTitle>Pending goal sheets</CardTitle>
            <CardDescription>Manager SLA timer and revision status are visible before opening each sheet.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Employee</TableHead>
                  <TableHead>Goals</TableHead>
                  <TableHead>Score</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {approvalQueue.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>
                      <div className="font-medium">{item.employee}</div>
                      <div className="text-xs text-muted-foreground">Submitted {item.submitted}</div>
                    </TableCell>
                    <TableCell>{item.goals}</TableCell>
                    <TableCell>{item.score}%</TableCell>
                    <TableCell>
                      <Badge variant={item.status.includes("Revision") ? "warning" : "atom"}>{item.status}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button size="sm" variant="outline"><PencilLine className="h-3.5 w-3.5" />Edit</Button>
                        <Button size="sm" variant="outline"><RotateCcw className="h-3.5 w-3.5" />Return</Button>
                        <Button size="sm" onClick={() => setCelebrated(true)}><Check className="h-3.5 w-3.5" />Approve</Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="glass">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" />
              Approval coach
            </CardTitle>
            <CardDescription>Highlights quality gaps before manager decision.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {demoGoals.slice(0, 3).map((goal) => (
              <div key={goal.id} className="rounded-lg bg-background/70 p-3">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-semibold">{goal.title}</p>
                  <Badge variant={goal.riskScore > 35 ? "warning" : "success"}>{goal.clarityScore}</Badge>
                </div>
                <p className="mt-2 text-xs leading-5 text-muted-foreground">{goal.managerComment}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Inline target calibration</CardTitle>
            <CardDescription>Managers can tune targets or weightage with audit logging.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {demoGoals.slice(0, 4).map((goal) => (
              <div key={goal.id} className="grid gap-3 rounded-lg border p-4 md:grid-cols-[1fr_100px_100px_auto] md:items-center">
                <div>
                  <p className="font-medium">{goal.title}</p>
                  <p className="text-sm text-muted-foreground">{goal.thrustArea}</p>
                </div>
                <input className="h-9 rounded-md border bg-background px-3 text-sm" defaultValue={goal.targetValue} aria-label="Target value" />
                <input className="h-9 rounded-md border bg-background px-3 text-sm" defaultValue={goal.weightage} aria-label="Weightage" />
                <Button variant="outline" size="sm">Save edit</Button>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquareText className="h-4 w-4 text-primary" />
              Structured comments thread
            </CardTitle>
            <CardDescription>Supports mentions, reactions, and manager review evidence.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-lg border p-4">
              <div className="flex items-center justify-between">
                <p className="font-semibold">Rohan Mehta</p>
                <Badge variant="secondary">Manager</Badge>
              </div>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">@Meera strong SLA recovery in West region. Add before/after impact for review calibration.</p>
              <div className="mt-3 flex gap-2 text-sm">Rocket 2 · Check 1</div>
            </div>
            <Textarea placeholder="Add structured approval note. Mention @employee or @HR..." />
            <div className="flex justify-end gap-2">
              <Button variant="outline"><X className="h-4 w-4" />Reject</Button>
              <Button variant="outline"><RotateCcw className="h-4 w-4" />Request revision</Button>
              <Button onClick={() => setCelebrated(true)}><Check className="h-4 w-4" />Approve</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
