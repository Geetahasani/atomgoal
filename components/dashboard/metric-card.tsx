import { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function MetricCard({
  label,
  value,
  delta,
  icon: Icon,
  tone = "atom"
}: {
  label: string;
  value: string;
  delta?: string;
  icon: LucideIcon;
  tone?: "atom" | "success" | "warning" | "danger";
}) {
  return (
    <Card className="overflow-hidden">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm text-muted-foreground">{label}</p>
            <p className="mt-2 text-3xl font-bold tracking-normal">{value}</p>
          </div>
          <div className="grid h-11 w-11 place-items-center rounded-lg bg-primary/10 text-primary">
            <Icon className="h-5 w-5" />
          </div>
        </div>
        {delta && <Badge variant={tone} className="mt-4">{delta}</Badge>}
      </CardContent>
    </Card>
  );
}
