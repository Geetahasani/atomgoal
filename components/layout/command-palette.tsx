"use client";

import { useRouter } from "next/navigation";
import { BarChart3, ClipboardCheck, FileSearch, Search, Shield, Target, Zap } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

const commands = [
  { label: "Create new goal", href: "/goals", icon: Target },
  { label: "Open approval queue", href: "/approvals", icon: ClipboardCheck },
  { label: "View performance analytics", href: "/analytics", icon: BarChart3 },
  { label: "Search audit trail", href: "/audit", icon: FileSearch },
  { label: "Configure escalation rules", href: "/admin", icon: Shield },
  { label: "Download quarterly report", href: "/reports", icon: Zap }
];

export function CommandPalette({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const router = useRouter();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="p-0">
        <DialogHeader className="border-b p-4">
          <DialogTitle className="flex items-center gap-2 text-base">
            <Search className="h-4 w-4" />
            Command center
          </DialogTitle>
        </DialogHeader>
        <div className="p-4">
          <Input autoFocus placeholder="Search people, goals, reports..." className="mb-3" />
          <div className="space-y-1">
            {commands.map((command) => {
              const Icon = command.icon;
              return (
                <button
                  key={command.href}
                  className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm transition hover:bg-muted"
                  onClick={() => {
                    router.push(command.href);
                    onOpenChange(false);
                  }}
                >
                  <Icon className="h-4 w-4 text-primary" />
                  {command.label}
                </button>
              );
            })}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
