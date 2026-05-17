import { Download, FileSpreadsheet, FileText, PieChart } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DepartmentChart } from "@/components/charts/performance-charts";

const reports = [
  { name: "Planned vs actual", type: "planned-vs-actual", icon: FileSpreadsheet, description: "Goal target, actual achievement, weighted score, status, and evidence readiness." },
  { name: "Department performance", type: "department", icon: PieChart, description: "Org-wide completion rates, department comparison, top performers, and risk clusters." },
  { name: "Audit report", type: "audit", icon: FileText, description: "Searchable change history with actor, entity, old value, new value, and timestamp." }
];

export default function ReportsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Reporting"
        title="Branded exports for leadership reviews"
        description="CSV, Excel-compatible, and lightweight PDF exports are implemented without risky reporting dependencies."
      />

      <div className="grid gap-6 xl:grid-cols-3">
        {reports.map((report) => {
          const Icon = report.icon;
          return (
            <Card key={report.type}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Icon className="h-5 w-5 text-primary" />
                  {report.name}
                </CardTitle>
                <CardDescription>{report.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Badge variant="atom">Branded AtomGoal template</Badge>
                <Button className="w-full" asChild>
                  <a href={`/api/reports/export?type=${report.type}`}>
                    <Download className="h-4 w-4" />
                    Export CSV
                  </a>
                </Button>
                <div className="grid grid-cols-2 gap-2">
                  <Button variant="outline" size="sm" asChild>
                    <a href={`/api/reports/export?type=${report.type}&format=xls`}>Excel</a>
                  </Button>
                  <Button variant="outline" size="sm" asChild>
                    <a href={`/api/reports/export?type=${report.type}&format=pdf`}>PDF</a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="mt-6">
        <DepartmentChart />
      </div>
    </>
  );
}
