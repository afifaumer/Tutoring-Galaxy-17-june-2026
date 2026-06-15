import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { leadsTable, assessmentsTable } from "@workspace/db";
import { desc } from "drizzle-orm";

const ADMIN_PIN = process.env.ADMIN_PIN ?? "TG2026";

const router: IRouter = Router();

function checkPin(req: import("express").Request, res: import("express").Response): boolean {
  const pin = (req.query.pin as string) ?? req.headers["x-admin-pin"];
  if (pin !== ADMIN_PIN) {
    res.status(401).json({ error: "Unauthorized" });
    return false;
  }
  return true;
}

router.get("/admin/leads", async (req, res) => {
  if (!checkPin(req, res)) return;
  const rows = await db.select().from(leadsTable).orderBy(desc(leadsTable.createdAt));
  res.json(rows.map((l) => ({
    id: l.id,
    name: l.name,
    email: l.email,
    phone: l.phone ?? null,
    country: l.country ?? null,
    source: l.source,
    assessmentScore: l.assessmentScore ?? null,
    message: l.message ?? null,
    createdAt: l.createdAt?.toISOString() ?? new Date().toISOString(),
  })));
});

router.get("/admin/assessments", async (req, res) => {
  if (!checkPin(req, res)) return;
  const rows = await db.select().from(assessmentsTable).orderBy(desc(assessmentsTable.createdAt));
  res.json(rows.map((a) => ({
    id: a.id,
    studentName: a.studentName,
    email: a.email,
    gssScore: a.gssScore,
    starRating: a.starRating,
    academicScore: a.academicScore,
    criticalThinkingScore: a.criticalThinkingScore,
    consistencyScore: a.consistencyScore,
    creativityScore: a.creativityScore,
    communicationScore: a.communicationScore,
    careerRecommendations: a.careerRecommendations ?? [],
    regionalRank: a.regionalRank ?? null,
    createdAt: a.createdAt?.toISOString() ?? new Date().toISOString(),
  })));
});

export default router;
