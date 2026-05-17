"use client";

import { useMemo, useState } from "react";
import { FileSearch, Search } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { auditLogs } from "@/lib/demo-data";

export default function AuditPage() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(
    () => auditLogs.filter((log) => `${log.actor} ${log.action} ${log.entity}`.toLowerCase().includes(query.toLowerCase())),
    [query]
  );

  return (
    <>
      <PageHeader
        eyebrow="Auditability"
        title="Searchable audit trail"
        description="Every approval, edit, unlock, propagation, escalation, and check-in event is captured with old and new values."
        actions={<Button><FileSearch className="h-4 w-4" />Export audit report</Button>}
      />

      <Card>
        <CardHeader>
          <CardTitle>Activity log</CardTitle>
          <CardDescription>Color-coded changes with actor, entity, old value, new value, and timestamp.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative mb-4 max-w-md">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input className="pl-9" placeholder="Search actor, action, or entity" value={query} onChange={(event) => setQuery(event.target.value)} />
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Actor</TableHead>
                <TableHead>Action</TableHead>
                <TableHead>Entity</TableHead>
                <TableHead>Old</TableHead>
                <TableHead>New</TableHead>
                <TableHead>Time</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((log) => (
                <TableRow key={`${log.actor}-${log.time}`}>
                  <TableCell className="font-medium">{log.actor}</TableCell>
                  <TableCell><Badge variant="atom">{log.action}</Badge></TableCell>
                  <TableCell>{log.entity}</TableCell>
                  <TableCell><span className="rounded bg-muted px-2 py-1 text-xs">{log.oldValue}</span></TableCell>
                  <TableCell><span className="rounded bg-primary/10 px-2 py-1 text-xs text-primary">{log.newValue}</span></TableCell>
                  <TableCell className="text-muted-foreground">{log.time}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
