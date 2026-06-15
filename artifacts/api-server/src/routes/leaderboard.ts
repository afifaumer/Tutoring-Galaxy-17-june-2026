import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { leaderboardTable } from "@workspace/db";
import { eq, asc } from "drizzle-orm";
import { GetLeaderboardQueryParams } from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/leaderboard", async (req, res) => {
  const parseResult = GetLeaderboardQueryParams.safeParse(req.query);
  if (!parseResult.success) {
    res.status(400).json({ error: "Invalid query params" });
    return;
  }
  const { region, country, limit = 10 } = parseResult.data;

  const conditions = [];
  if (region) conditions.push(eq(leaderboardTable.region, region));
  if (country) conditions.push(eq(leaderboardTable.country, country));

  const entries = await db
    .select()
    .from(leaderboardTable)
    .where(conditions.length > 0 ? conditions[0] : undefined)
    .orderBy(asc(leaderboardTable.rankPosition))
    .limit(limit ?? 10);

  res.json(
    entries.map((e) => ({
      rank: e.rankPosition,
      studentName: e.studentName,
      grade: e.grade ?? null,
      gssScore: e.gssScore,
      starRating: e.starRating,
      region: e.region,
      country: e.country,
      avatarUrl: e.avatarUrl ?? null,
    }))
  );
});

export default router;
