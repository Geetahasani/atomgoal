import { LockOpen, RotateCcw, Settings2, ShieldCheck, UserCog, Users } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { departments, escalations, teamMembers } from "@/lib/demo-data";

export default function AdminPage() {
  return (
    <>
      <PageHeader
        eyebrow="HR governance"
        title="Admin console for cycles, hierarchy, unlocks, and escalations"
        description="Manage employees, reporting hierarchy, quarterly cycles, escalation rules, role impersonation, audit policy, and demo reset."
        actions={
          <>
            <Button variant="outline"><RotateCcw className="h-4 w-4" />One-click demo reset</Button>
            <Button><Settings2 className="h-4 w-4" />Configure cycle</Button>
          </>
        }
      />

      <div className="grid gap-6 xl:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Users className="h-4 w-4 text-primary" />Organization health</CardTitle>
            <CardDescription>Completion rates and employee coverage by department.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {departments.map((department) => (
              <div key={department.name} className="rounded-lg border p-3">
                <div className="flex items-center justify-between">
                  <p className="font-medium">{department.name}</p>
                  <Badge variant="atom">{department.completion}%</Badge>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{department.employees} employees · {department.risk}% risk</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-primary" />Escalation rules</CardTitle>
            <CardDescription>Automated Employee to Manager to HR flow with SLA timers.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {["Goal submission overdue", "Manager approval overdue", "Quarterly review overdue"].map((rule, index) => (
              <div key={rule} className="flex items-center justify-between rounded-lg border p-3">
                <div>
                  <p className="font-medium">{rule}</p>
                  <p className="text-sm text-muted-foreground">Escalate after {index + 2} business days</p>
                </div>
                <Switch defaultChecked />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="glass">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><LockOpen className="h-4 w-4 text-primary" />Unlock center</CardTitle>
            <CardDescription>Approved goals are locked; HR can unlock with reason capture.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-lg bg-background/70 p-4">
              <p className="text-sm text-muted-foreground">Locked goals</p>
              <p className="text-4xl font-bold">128</p>
            </div>
            <Button className="w-full">Unlock selected goal</Button>
            <Button variant="outline" className="w-full"><UserCog className="h-4 w-4" />Impersonate user</Button>
          </CardContent>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_420px]">
        <Card>
          <CardHeader>
            <CardTitle>Employee and hierarchy management</CardTitle>
            <CardDescription>Reporting hierarchy and access state for support/debugging.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Employee</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Score</TableHead>
                  <TableHead>Risk</TableHead>
                  <TableHead>Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {teamMembers.map((member) => (
                  <TableRow key={member.id}>
                    <TableCell className="font-medium">{member.name}</TableCell>
                    <TableCell>{member.role}</TableCell>
                    <TableCell>{member.score}%</TableCell>
                    <TableCell><Badge variant={member.risk === "High" ? "danger" : member.risk === "Medium" ? "warning" : "success"}>{member.risk}</Badge></TableCell>
                    <TableCell><Button variant="outline" size="sm">Impersonate</Button></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Open escalations</CardTitle>
            <CardDescription>HR view of SLA breaches and manager accountability.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {escalations.map((escalation) => (
              <div key={escalation.employee} className="rounded-lg border p-3">
                <div className="flex items-center justify-between">
                  <p className="font-medium">{escalation.employee}</p>
                  <Badge variant={escalation.level > 1 ? "danger" : "warning"}>L{escalation.level}</Badge>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{escalation.reason}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </>
  );
}
