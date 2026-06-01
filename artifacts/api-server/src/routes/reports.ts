import { Router } from "express";
import { db } from "@workspace/db";
import { reportsTable } from "@workspace/db";
import { CreateReportBody } from "@workspace/api-zod";
import { desc } from "drizzle-orm";
import { createHash } from "crypto";
import { requireAdmin } from "../lib/admin-auth";

const router = Router();

function hashIp(ip: string): string {
  return createHash("sha256").update(ip + "nexusrandom_salt_2024").digest("hex");
}

function sanitizeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;")
    .replace(/\//g, "&#x2F;");
}

router.post("/reports", async (req, res): Promise<void> => {
  const start = Date.now();
  try {
    const body = CreateReportBody.safeParse(req.body);
    if (!body.success) {
      res.status(400).json({ error: body.error.message });
      return;
    }

    const ip = (req.headers["x-forwarded-for"] as string)?.split(",")[0]?.trim() || req.ip || "unknown";
    const reporterIpHash = hashIp(ip);

    const sanitizedDescription = body.data.description ? sanitizeHtml(body.data.description) : null;

    const [report] = await db
      .insert(reportsTable)
      .values({
        sessionId: body.data.sessionId,
        reporterIpHash,
        reason: body.data.reason,
        description: sanitizedDescription,
      })
      .returning();

    req.log.info({ reportId: report.id, durationMs: Date.now() - start }, "Report created");
    res.status(201).json(report);
  } catch (err: any) {
    req.log.error({ err, durationMs: Date.now() - start }, "Failed to create report");
    res.status(500).json({ error: "Failed to submit report. Please try again." });
  }
});

router.get("/reports", requireAdmin, async (req, res): Promise<void> => {
  const start = Date.now();
  try {
    const limit = Math.min(Number(req.query.limit) || 50, 200);
    const reports = await db
      .select()
      .from(reportsTable)
      .orderBy(desc(reportsTable.createdAt))
      .limit(limit);

    req.log.info({ count: reports.length, durationMs: Date.now() - start }, "Reports fetched");
    res.json(reports);
  } catch (err: any) {
    req.log.error({ err, durationMs: Date.now() - start }, "Failed to fetch reports");
    res.status(500).json({ error: "Failed to load reports. Please try again." });
  }
});

export default router;

