"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { departments, heatmap, quarterlyTrend, radarData, teamMembers } from "@/lib/demo-data";

const colors = ["#216869", "#f2af29", "#d95d39", "#5b7cfa", "#11a36a"];

export function TrendChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Quarterly performance trend</CardTitle>
        <CardDescription>Target, achievement score, and confidence trajectory.</CardDescription>
      </CardHeader>
      <CardContent className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={quarterlyTrend}>
            <defs>
              <linearGradient id="scoreGradient" x1="0" x2="0" y1="0" y2="1">
                <stop offset="5%" stopColor="#216869" stopOpacity={0.36} />
                <stop offset="95%" stopColor="#216869" stopOpacity={0.03} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
            <XAxis dataKey="quarter" />
            <YAxis domain={[0, 100]} />
            <Tooltip />
            <Legend />
            <Area type="monotone" dataKey="score" stroke="#216869" fill="url(#scoreGradient)" strokeWidth={3} />
            <Area type="monotone" dataKey="target" stroke="#f2af29" fill="transparent" strokeWidth={2} />
            <Area type="monotone" dataKey="confidence" stroke="#d95d39" fill="transparent" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

export function RadarPerformance() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Achievement radar</CardTitle>
        <CardDescription>AI-inspired calibration across clarity, alignment, and evidence.</CardDescription>
      </CardHeader>
      <CardContent className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={radarData}>
            <PolarGrid />
            <PolarAngleAxis dataKey="subject" />
            <Radar dataKey="value" stroke="#216869" fill="#216869" fillOpacity={0.3} />
            <Tooltip />
          </RadarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

export function TeamComparisonChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Team performance comparison</CardTitle>
        <CardDescription>Weighted score with risk-aware trend indicators.</CardDescription>
      </CardHeader>
      <CardContent className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={teamMembers}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
            <XAxis dataKey="name" tick={{ fontSize: 11 }} interval={0} angle={-18} textAnchor="end" height={70} />
            <YAxis domain={[0, 100]} />
            <Tooltip />
            <Bar dataKey="score" radius={[6, 6, 0, 0]}>
              {teamMembers.map((entry, index) => (
                <Cell key={entry.id} fill={colors[index % colors.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

export function DepartmentChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Department comparison</CardTitle>
        <CardDescription>Org-wide completion, approval health, and execution risk.</CardDescription>
      </CardHeader>
      <CardContent className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={departments}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
            <XAxis dataKey="name" tick={{ fontSize: 11 }} interval={0} angle={-12} textAnchor="end" height={58} />
            <YAxis domain={[0, 100]} />
            <Tooltip />
            <Legend />
            <Bar dataKey="completion" fill="#216869" radius={[6, 6, 0, 0]} />
            <Bar dataKey="approvals" fill="#f2af29" radius={[6, 6, 0, 0]} />
            <Bar dataKey="risk" fill="#d95d39" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

export function HeatmapCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Goal completion heatmap</CardTitle>
        <CardDescription>Quarterly score by thrust area.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-[1.4fr_repeat(4,1fr)] gap-2 text-sm">
          <div className="text-xs font-semibold uppercase text-muted-foreground">Area</div>
          {["Q1", "Q2", "Q3", "Q4"].map((quarter) => (
            <div key={quarter} className="text-xs font-semibold uppercase text-muted-foreground">{quarter}</div>
          ))}
          {heatmap.map((row) => (
            <div key={row.area} className="contents">
              <div className="rounded-md bg-muted px-3 py-2 font-medium">{row.area}</div>
              {(["q1", "q2", "q3", "q4"] as const).map((key) => (
                <div
                  key={key}
                  className="rounded-md px-3 py-2 text-center font-semibold"
                  style={{ backgroundColor: `rgba(33, 104, 105, ${row[key] / 135})`, color: row[key] > 65 ? "white" : "inherit" }}
                >
                  {row[key]}%
                </div>
              ))}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
