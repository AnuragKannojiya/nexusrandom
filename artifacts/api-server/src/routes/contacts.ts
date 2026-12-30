import { Router } from "express";
import { createHash } from "crypto";
import { desc, eq } from "drizzle-orm";
import { db, pool, contactMessagesTable } from "@workspace/db";
import { CreateContactBody, UpdateContactStatusBody } from "@workspace/api-zod";
import { requireAdmin } from "../lib/admin-auth";

const router = Router();

let ensureTablePromise: Promise<void> | null = null;

function ensureContactsTable(): Promise<void> {
  if (!ensureTablePromise) {
    ensureTablePromise = pool
      .query(`
        CREATE TABLE IF NOT EXISTS contact_messages (
          id SERIAL PRIMARY KEY,
          topic VARCHAR(100) NOT NULL,
          email VARCHAR(255),
          message TEXT NOT NULL,
          ip_hash VARCHAR(64) NOT NULL,
          status VARCHAR(20) NOT NULL DEFAULT 'new',
          admin_note TEXT,
          created_at TIMESTAMP NOT NULL DEFAULT NOW(),
          updated_at TIMESTAMP NOT NULL DEFAULT NOW()
        );
      `)
      .then(() => undefined)
      .catch((err) => {
        ensureTablePromise = null;
        throw err;
      });
  }
  return ensureTablePromise;
}

function hashIp(ip: string): string {
  return createHash("sha256").update(ip + "nexusrandom_salt_2024").digest("hex");
}

router.post("/contacts", async (req, res): Promise<void> => {
  try {
    const parsed = CreateContactBody.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message ?? "Invalid contact request" });
      return;
    }

    await ensureContactsTable();

    const ip = (req.headers["x-forwarded-for"] as string)?.split(",")[0]?.trim() || req.ip || "unknown";
    const ipHash = hashIp(ip);

    const [created] = await db
      .insert(contactMessagesTable)
      .values({
        topic: parsed.data.topic,
        email: parsed.data.email || null,
        message: parsed.data.message,
        ipHash,
        status: "new",
      })
      .returning();

    req.log?.info({ contactId: created.id, topic: created.topic }, "Contact message submitted");
    res.status(201).json({
      id: created.id,
      topic: created.topic,
      status: created.status,
      createdAt: created.createdAt,
    });
  } catch (err: any) {
    req.log?.error({ err }, "Failed to save contact message");
    res.status(500).json({ error: "Failed to submit message. Please try again later." });
  }
});

router.get("/contacts", requireAdmin, async (req, res): Promise<void> => {
  try {
    await ensureContactsTable();
    const messages = await db
      .select()
      .from(contactMessagesTable)
      .orderBy(desc(contactMessagesTable.createdAt))
      .limit(200);
    res.json(messages);
  } catch (err: any) {
    req.log?.error({ err }, "Failed to fetch contact messages");
    res.status(500).json({ error: "Failed to load contact messages." });
  }
});

router.post("/contacts/:id/status", requireAdmin, async (req, res): Promise<void> => {
  try {
    const id = parseInt(req.params.id as string, 10);
    if (isNaN(id)) {
      res.status(400).json({ error: "Invalid contact message ID" });
      return;
    }

    const parsed = UpdateContactStatusBody.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message ?? "Invalid status payload" });
      return;
    }

    await ensureContactsTable();

    const [updated] = await db
      .update(contactMessagesTable)
      .set({
        status: parsed.data.status,
        adminNote: parsed.data.adminNote !== undefined ? parsed.data.adminNote || null : undefined,
        updatedAt: new Date(),
      })
      .where(eq(contactMessagesTable.id, id))
      .returning();

    if (!updated) {
      res.status(404).json({ error: "Contact message not found" });
      return;
    }

    req.log?.info({ contactId: id, status: updated.status }, "Contact message updated");
    res.json(updated);
  } catch (err: any) {
    req.log?.error({ err }, "Failed to update contact status");
    res.status(500).json({ error: "Failed to update contact message." });
  }
});

router.delete("/contacts/:id", requireAdmin, async (req, res): Promise<void> => {
  try {
    const id = parseInt(req.params.id as string, 10);
    if (isNaN(id)) {
      res.status(400).json({ error: "Invalid contact message ID" });
      return;
    }

    await ensureContactsTable();

    const [deleted] = await db
      .delete(contactMessagesTable)
      .where(eq(contactMessagesTable.id, id))
      .returning();

    if (!deleted) {
      res.status(404).json({ error: "Contact message not found" });
      return;
    }

    req.log?.info({ contactId: id }, "Contact message deleted");
    res.json({ success: true });
  } catch (err: any) {
    req.log?.error({ err }, "Failed to delete contact message");
    res.status(500).json({ error: "Failed to delete contact message." });
  }
});

export default router;
