import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { leadsTable } from "@workspace/db";
import { SubmitLeadBody } from "@workspace/api-zod";

const router: IRouter = Router();

router.post("/leads", async (req, res) => {
  const parseResult = SubmitLeadBody.safeParse(req.body);
  if (!parseResult.success) {
    res.status(400).json({ error: "Invalid body" });
    return;
  }
  const [lead] = await db.insert(leadsTable).values(parseResult.data).returning();
  res.status(201).json({
    id: lead.id,
    name: lead.name,
    email: lead.email,
    phone: lead.phone ?? null,
    country: lead.country ?? null,
    source: lead.source,
    assessmentScore: lead.assessmentScore ?? null,
    message: lead.message ?? null,
    createdAt: lead.createdAt?.toISOString() ?? new Date().toISOString(),
  });
});

export default router;
