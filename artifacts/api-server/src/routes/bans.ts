import { Router } from "express";
import { db } from "@workspace/db";
import { bansTable } from "@workspace/db";
import { CreateBanBody } from "@workspace/api-zod";
import { desc, eq, and, or, isNull, gt } from "drizzle-orm";
import { createHash } from "crypto";
import { requireAdmin } from "../lib/admin-auth";

const router = Router();

function hashIp(ip: string): string {
  return createHash("sha256").update(ip + "nexusrandom_salt_2024").digest("hex");
}

router.get("/bans", requireAdmin, async (req, res): Promise<void> => {
  const start = Date.now();
  try {
    const bans = await db.select().from(bansTable).orderBy(desc(bansTable.createdAt)).limit(200);
    req.log.info({ count: bans.length, durationMs: Date.now() - start }, "Bans fetched");
    res.json(bans);
  } catch (err: any) {
    req.log.error({ err, durationMs: Date.now() - start }, "Failed to fetch bans");
    res.status(500).json({ error: "Failed to load bans. Please try again." });
  }
});

router.post("/bans", requireAdmin, async (req, res): Promise<void> => {
  const start = Date.now();
  try {
    const body = CreateBanBody.safeParse(req.body);
    if (!body.success) {
      res.status(400).json({ error: body.error.message });
      return;
    }

    const [ban] = await db
      .insert(bansTable)
      .values({
        ipHash: body.data.ipHash,
        reason: body.data.reason,
        expiresAt: body.data.expiresAt ?? null,
      })
      .returning();

    req.log.info({ banId: ban.id, durationMs: Date.now() - start }, "Ban created");
    res.status(201).json(ban);
  } catch (err: any) {
    req.log.error({ err, durationMs: Date.now() - start }, "Failed to create ban");
    res.status(500).json({ error: "Failed to create ban. Please try again." });
  }
});

router.delete("/bans/:id", requireAdmin, async (req, res): Promise<void> => {
  const start = Date.now();
  try {
    const id = parseInt(req.params.id as string, 10);
    if (isNaN(id)) {
      res.status(400).json({ error: "Invalid ban ID" });
      return;
    }

    const [deleted] = await db.delete(bansTable).where(eq(bansTable.id, id)).returning();
    if (!deleted) {
      res.status(404).json({ error: "Ban not found" });
      return;
    }

    req.log.info({ banId: id, durationMs: Date.now() - start }, "Ban removed");
    res.json({ success: true });
  } catch (err: any) {
    req.log.error({ err, durationMs: Date.now() - start }, "Failed to remove ban");
    res.status(500).json({ error: "Failed to remove ban. Please try again." });
  }
});

router.get("/bans/check", async (req, res): Promise<void> => {
  const start = Date.now();
  try {
    const ip = (req.headers["x-forwarded-for"] as string)?.split(",")[0]?.trim() || req.ip || "unknown";
    const ipHash = hashIp(ip);

    const now = new Date();
    const activeBan = await db
      .select()
      .from(bansTable)
      .where(
        and(
          eq(bansTable.ipHash, ipHash),
          or(isNull(bansTable.expiresAt), gt(bansTable.expiresAt, now)),
        ),
      )
      .limit(1);

    if (activeBan.length > 0) {
      res.json({ banned: true, reason: activeBan[0].reason, expiresAt: activeBan[0].expiresAt });
      return;
    }

    req.log.info({ durationMs: Date.now() - start }, "Ban check completed");
    res.json({ banned: false, reason: null, expiresAt: null });
  } catch (err: any) {
    req.log.error({ err, durationMs: Date.now() - start }, "Failed to check ban status");
    res.status(500).json({ error: "Failed to check ban status." });
  }
});

export default router;

