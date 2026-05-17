import { NextRequest } from "next/server";
import { requireRole } from "@/lib/auth";
import { auditLogs, departments, demoGoals } from "@/lib/demo-data";

export async function GET(request: NextRequest) {
  const guard = await requireRole(["MANAGER", "ADMIN"]);
  if ("error" in guard) return guard.error;
  const type = request.nextUrl.searchParams.get("type") ?? "planned-vs-actual";
  const format = request.nextUrl.searchParams.get("format") ?? "csv";
  const headers =
    type === "audit"
      ? ["Actor", "Action", "Entity", "Old Value", "New Value", "Time"]
      : type === "department"
        ? ["Department", "Completion", "Approvals", "Risk", "Employees"]
        : ["Goal", "Thrust Area", "Weightage", "Target", "Achievement", "Progress", "Status"];
  const rows =
    type === "audit"
      ? auditLogs.map((log) => [log.actor, log.action, log.entity, log.oldValue, log.newValue, log.time])
      : type === "department"
        ? departments.map((department) => [department.name, department.completion, department.approvals, department.risk, department.employees])
        : demoGoals.map((goal) => [goal.title, goal.thrustArea, goal.weightage, goal.targetValue, goal.achievement, goal.progress, goal.status]);

  if (format === "xls") {
    const html = `
      <html>
        <head><meta charset="utf-8" /></head>
        <body>
          <h1>AtomGoal ${type} report</h1>
          <table border="1">
            <thead><tr>${headers.map((header) => `<th>${escapeHtml(header)}</th>`).join("")}</tr></thead>
            <tbody>${rows.map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(String(cell))}</td>`).join("")}</tr>`).join("")}</tbody>
          </table>
        </body>
      </html>`;
    return new Response(html, {
      headers: {
        "Content-Type": "application/vnd.ms-excel",
        "Content-Disposition": `attachment; filename="atomgoal-${type}.xls"`
      }
    });
  }

  if (format === "pdf") {
    const lines = [`AtomGoal ${type} report`, headers.join(" | "), ...rows.map((row) => row.join(" | "))];
    return new Response(createSimplePdf(lines), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="atomgoal-${type}.pdf"`
      }
    });
  }

  const csv = rows.map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(",")).join("\n");
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv",
      "Content-Disposition": `attachment; filename="atomgoal-${type}.csv"`
    }
  });
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function createSimplePdf(lines: string[]) {
  const safeLines = lines.slice(0, 42).map((line) => line.replace(/[()\\]/g, " ").slice(0, 110));
  const content = `BT /F1 12 Tf 50 780 Td ${safeLines.map((line, index) => `${index === 0 ? "" : "0 -18 Td"}(${line}) Tj`).join(" ")} ET`;
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    `<< /Length ${content.length} >>\nstream\n${content}\nendstream`
  ];
  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach((object, index) => {
    offsets.push(pdf.length);
    pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
  });
  const xref = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  offsets.slice(1).forEach((offset) => {
    pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
  });
  pdf += `trailer\n<< /Root 1 0 R /Size ${objects.length + 1} >>\nstartxref\n${xref}\n%%EOF`;
  return pdf;
}
