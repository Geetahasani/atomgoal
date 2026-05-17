import { Activity, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { auditLogs } from "@/lib/demo-data";

export function ActivityFeed() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="h-4 w-4 text-primary" />
          Live audit feed
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {auditLogs.slice(0, 4).map((log) => (
          <div key={`${log.actor}-${log.time}`} className="flex gap-3">
            <div className="mt-1 h-2.5 w-2.5 rounded-full bg-primary" />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-medium">{log.actor}</span>
                <Badge variant="outline">{log.action}</Badge>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{log.entity}</p>
              <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded bg-muted px-2 py-1">{log.oldValue}</span>
                <ArrowRight className="h-3 w-3" />
                <span className="rounded bg-primary/10 px-2 py-1 text-primary">{log.newValue}</span>
              </div>
            </div>
            <span className="whitespace-nowrap text-xs text-muted-foreground">{log.time}</span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
