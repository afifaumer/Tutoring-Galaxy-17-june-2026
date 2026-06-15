import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { assessmentsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { SubmitAssessmentBody, GetAssessmentParams } from "@workspace/api-zod";

const router: IRouter = Router();

router.post("/assessments", async (req, res) => {
  const parseResult = SubmitAssessmentBody.safeParse(req.body);
  if (!parseResult.success) {
    res.status(400).json({ error: "Invalid body" });
    return;
  }
  const [assessment] = await db.insert(assessmentsTable).values(parseResult.data).returning();
  res.status(201).json(formatAssessment(assessment));
});

router.get("/assessments", async (req, res) => {
  const email = req.query.email as string | undefined;
  if (!email) {
    res.status(400).json({ error: "email query param required" });
    return;
  }
  const rows = await db
    .select()
    .from(assessmentsTable)
    .where(eq(assessmentsTable.email, email));
  res.json(rows.map(formatAssessment));
});

router.get("/assessments/:id", async (req, res) => {
  const parseResult = GetAssessmentParams.safeParse({ id: Number(req.params.id) });
  if (!parseResult.success) {
    res.status(400).json({ error: "Invalid params" });
    return;
  }
  const [assessment] = await db
    .select()
    .from(assessmentsTable)
    .where(eq(assessmentsTable.id, parseResult.data.id));
  if (!assessment) {
    res.status(404).json({ error: "Assessment not found" });
    return;
  }
  res.json(formatAssessment(assessment));
});

function formatAssessment(a: typeof assessmentsTable.$inferSelect) {
  return {
    id: a.id,
    studentName: a.studentName,
    email: a.email,
    gssScore: a.gssScore,
    academicScore: a.academicScore,
    criticalThinkingScore: a.criticalThinkingScore,
    consistencyScore: a.consistencyScore,
    creativityScore: a.creativityScore,
    communicationScore: a.communicationScore,
    careerRecommendations: a.careerRecommendations ?? [],
    starRating: a.starRating,
    regionalRank: a.regionalRank ?? null,
    createdAt: a.createdAt?.toISOString() ?? new Date().toISOString(),
  };
}

export default router;
