import { Router } from "express";
import { db, reportsTable, sessionLogsTable } from "@workspace/db";
import { CreateReportBody } from "@workspace/api-zod";
import { desc, eq, inArray } from "drizzle-orm";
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

    const sessionIds = [...new Set(reports.map((r) => r.sessionId).filter(Boolean))];
    const partnerMap = new Map<string, { ipHashA: string | null; ipHashB: string | null }>();

    if (sessionIds.length > 0) {
      const logs = await db
        .select({
          sessionId: sessionLogsTable.sessionId,
          ipHashA: sessionLogsTable.ipHashA,
          ipHashB: sessionLogsTable.ipHashB,
        })
        .from(sessionLogsTable)
        .where(inArray(sessionLogsTable.sessionId, sessionIds));

      for (const log of logs) {
        if (!partnerMap.has(log.sessionId) && (log.ipHashA || log.ipHashB)) {
          partnerMap.set(log.sessionId, { ipHashA: log.ipHashA, ipHashB: log.ipHashB });
        }
      }
    }

    const enriched = reports.map((report) => {
      const participants = partnerMap.get(report.sessionId);
      let reportedIpHash: string | null = null;
      if (participants) {
        if (participants.ipHashA === report.reporterIpHash) {
          reportedIpHash = participants.ipHashB;
        } else if (participants.ipHashB === report.reporterIpHash) {
          reportedIpHash = participants.ipHashA;
        }
      }
      return { ...report, reportedIpHash };
    });

    req.log.info({ count: enriched.length, durationMs: Date.now() - start }, "Reports fetched");
    res.json(enriched);
  } catch (err: any) {
    req.log.error({ err, durationMs: Date.now() - start }, "Failed to fetch reports");
    res.status(500).json({ error: "Failed to load reports. Please try again." });
  }
});

export default router;
