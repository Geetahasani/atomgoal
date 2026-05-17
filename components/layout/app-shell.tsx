"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Activity,
  Bell,
  Bot,
  Building2,
  ChartNoAxesCombined,
  ClipboardCheck,
  Command,
  FileDown,
  Gauge,
  GitPullRequestArrow,
  Home,
  LogOut,
  Menu,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  Users
} from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { useAtomGoalStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import { CommandPalette } from "./command-palette";
import { NotificationDrawer } from "./notification-drawer";

const navigation = [
  { href: "/dashboard", label: "Dashboard", icon: Home, roles: ["EMPLOYEE", "MANAGER", "ADMIN"] },
  { href: "/goals", label: "Goals", icon: Target, roles: ["EMPLOYEE", "MANAGER", "ADMIN"] },
  { href: "/approvals", label: "Approvals", icon: ClipboardCheck, roles: ["MANAGER", "ADMIN"] },
  { href: "/check-ins", label: "Check-ins", icon: GitPullRequestArrow, roles: ["EMPLOYEE", "MANAGER", "ADMIN"] },
  { href: "/analytics", label: "Analytics", icon: ChartNoAxesCombined, roles: ["EMPLOYEE", "MANAGER", "ADMIN"] },
  { href: "/admin", label: "Admin", icon: ShieldCheck, roles: ["ADMIN"] },
  { href: "/audit", label: "Audit Trail", icon: Activity, roles: ["ADMIN", "MANAGER"] },
  { href: "/reports", label: "Reports", icon: FileDown, roles: ["MANAGER", "ADMIN"] }
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, role, switchRole, notifications } = useAtomGoalStore();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [commandOpen, setCommandOpen] = React.useState(false);
  const [notificationsOpen, setNotificationsOpen] = React.useState(false);

  React.useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen(true);
      }
      if (event.key === "g") router.push("/goals");
      if (event.key === "a") router.push("/analytics");
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [router]);

  const visibleNav = navigation.filter((item) => item.roles.includes(role));
  const unread = notifications.filter((notification) => !notification.read).length;
  const switchDemoRole = async (nextRole: "EMPLOYEE" | "MANAGER" | "ADMIN") => {
    const emailByRole = {
      EMPLOYEE: "employee@demo.com",
      MANAGER: "manager@demo.com",
      ADMIN: "admin@demo.com"
    };
    switchRole(nextRole);
    await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: emailByRole[nextRole], password: "AtomQuest@123" })
    });
  };

  return (
    <div className="min-h-screen overflow-hidden bg-[radial-gradient(circle_at_15%_10%,rgba(33,104,105,.16),transparent_30%),radial-gradient(circle_at_85%_0%,rgba(242,175,41,.14),transparent_26%)]">
      <aside className={cn("fixed inset-y-0 left-0 z-40 w-72 border-r border-border/80 bg-background/80 p-4 backdrop-blur-xl transition-transform lg:translate-x-0", mobileOpen ? "translate-x-0" : "-translate-x-full")}>
        <Link href="/dashboard" className="mb-8 flex items-center gap-3 px-2">
          <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary text-primary-foreground shadow-glow">
            <Gauge className="h-5 w-5" />
          </div>
          <div>
            <div className="text-lg font-bold tracking-normal">AtomGoal</div>
            <div className="text-xs text-muted-foreground">ATOMQUEST Portal</div>
          </div>
        </Link>

        <div className="mb-4 rounded-lg border bg-card/70 p-3">
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarFallback>{user?.avatar ?? "AG"}</AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{user?.name ?? "Demo User"}</p>
              <p className="truncate text-xs text-muted-foreground">{user?.title ?? "Demo Mode"}</p>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-1 rounded-md bg-muted p-1">
            {(["EMPLOYEE", "MANAGER", "ADMIN"] as const).map((candidate) => (
              <button
                key={candidate}
                className={cn("rounded-sm px-2 py-1 text-[10px] font-semibold transition", role === candidate ? "bg-background shadow-sm" : "text-muted-foreground hover:text-foreground")}
                onClick={() => switchDemoRole(candidate)}
              >
                {candidate[0] + candidate.slice(1).toLowerCase().slice(0, 4)}
              </button>
            ))}
          </div>
        </div>

        <nav className="space-y-1">
          {visibleNav.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn("flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition", active ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:bg-muted hover:text-foreground")}
                onClick={() => setMobileOpen(false)}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-4 left-4 right-4 rounded-lg border bg-card p-3">
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold">
            <Bot className="h-4 w-4 text-primary" />
            AI Insight
          </div>
          <p className="text-xs leading-5 text-muted-foreground">
            Risk prediction flags one shared KPI as watchlist. Suggested action: manager check-in before Friday.
          </p>
        </div>
      </aside>

      <main className="lg:pl-72">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border/70 bg-background/80 px-4 backdrop-blur-xl lg:px-8">
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setMobileOpen((value) => !value)} aria-label="Open menu">
            <Menu className="h-5 w-5" />
          </Button>

          <button
            onClick={() => setCommandOpen(true)}
            className="hidden h-10 min-w-80 items-center gap-3 rounded-md border bg-card px-3 text-sm text-muted-foreground shadow-sm transition hover:bg-muted md:flex"
          >
            <Search className="h-4 w-4" />
            Search goals, people, audits
            <kbd className="ml-auto rounded border bg-muted px-1.5 py-0.5 text-[10px]">⌘K</kbd>
          </button>

          <div className="ml-auto flex items-center gap-2">
            <Badge variant="atom" className="hidden gap-1 md:inline-flex">
              <Sparkles className="h-3 w-3" />
              Demo guided flow
            </Badge>
            <Button variant="ghost" size="icon" onClick={() => setNotificationsOpen(true)} aria-label="Open notifications" className="relative">
              <Bell className="h-4 w-4" />
              {unread > 0 && <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-coral" />}
            </Button>
            <ThemeToggle />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Account menu">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback>{user?.avatar ?? "AG"}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => switchDemoRole("EMPLOYEE")}>
                  <Users className="h-4 w-4" /> Impersonate Employee
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => switchDemoRole("MANAGER")}>
                  <Building2 className="h-4 w-4" /> Impersonate Manager
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => switchDemoRole("ADMIN")}>
                  <ShieldCheck className="h-4 w-4" /> Impersonate Admin
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => router.push("/login")}>
                  <LogOut className="h-4 w-4" /> Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <motion.div
          key={pathname}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22 }}
          className="p-4 lg:p-8"
        >
          {children}
        </motion.div>
      </main>

      <CommandPalette open={commandOpen} onOpenChange={setCommandOpen} />
      <NotificationDrawer open={notificationsOpen} onOpenChange={setNotificationsOpen} />
    </div>
  );
}
