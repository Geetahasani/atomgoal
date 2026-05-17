"use client";

import { Bell, CheckCircle2, TriangleAlert } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAtomGoalStore } from "@/lib/store";

export function NotificationDrawer({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const { notifications, markNotificationRead } = useAtomGoalStore();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="right-4 top-4 h-[calc(100vh-2rem)] max-w-md translate-x-0 translate-y-0 sm:left-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Bell className="h-5 w-5" />
            Notification center
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-3 overflow-y-auto">
          {notifications.map((notification) => (
            <div key={notification.id} className="rounded-lg border bg-card p-4">
              <div className="mb-2 flex items-start justify-between gap-3">
                <div className="flex items-center gap-2">
                  {notification.type === "REMINDER" ? <TriangleAlert className="h-4 w-4 text-warning" /> : <CheckCircle2 className="h-4 w-4 text-primary" />}
                  <h3 className="text-sm font-semibold">{notification.title}</h3>
                </div>
                <Badge variant={notification.read ? "secondary" : "atom"}>{notification.read ? "Read" : "New"}</Badge>
              </div>
              <p className="text-sm leading-6 text-muted-foreground">{notification.body}</p>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-xs text-muted-foreground">{notification.time}</span>
                {!notification.read && (
                  <Button variant="ghost" size="sm" onClick={() => markNotificationRead(notification.id)}>
                    Mark read
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
