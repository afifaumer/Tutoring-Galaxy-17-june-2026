import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { tutorsTable } from "@workspace/db";
import { eq, ilike, or, sql } from "drizzle-orm";
import {
  ListTutorsQueryParams,
  GetTutorParams,
  CreateTutorBody,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/tutors", async (req, res) => {
  const parseResult = ListTutorsQueryParams.safeParse(req.query);
  if (!parseResult.success) {
    res.status(400).json({ error: "Invalid query params" });
    return;
  }
  const { subject, curriculum, country, grade } = parseResult.data;

  let query = db.select().from(tutorsTable);

  const conditions = [];
  if (subject) {
    conditions.push(sql`${tutorsTable.subjects} @> ARRAY[${subject}]::text[]`);
  }
  if (curriculum) {
    conditions.push(sql`${tutorsTable.curriculum} @> ARRAY[${curriculum}]::text[]`);
  }
  if (country) {
    conditions.push(eq(tutorsTable.country, country));
  }

  const tutors = conditions.length > 0
    ? await db.select().from(tutorsTable).where(
        conditions.length === 1 ? conditions[0] : sql`${conditions[0]} AND ${conditions[1]}`
      )
    : await db.select().from(tutorsTable);

  res.json(tutors.map(formatTutor));
});

router.get("/tutors/featured", async (_req, res) => {
  const tutors = await db.select().from(tutorsTable).where(eq(tutorsTable.featured, true));
  res.json(tutors.map(formatTutor));
});

router.get("/tutors/:slug", async (req, res) => {
  const parseResult = GetTutorParams.safeParse(req.params);
  if (!parseResult.success) {
    res.status(400).json({ error: "Invalid params" });
    return;
  }
  const { slug } = parseResult.data;
  const [tutor] = await db.select().from(tutorsTable).where(eq(tutorsTable.slug, slug));
  if (!tutor) {
    res.status(404).json({ error: "Tutor not found" });
    return;
  }
  res.json(formatTutor(tutor));
});

router.post("/tutors", async (req, res) => {
  const parseResult = CreateTutorBody.safeParse(req.body);
  if (!parseResult.success) {
    res.status(400).json({ error: "Invalid body" });
    return;
  }
  const [tutor] = await db.insert(tutorsTable).values(parseResult.data).returning();
  res.status(201).json(formatTutor(tutor));
});

function formatTutor(t: typeof tutorsTable.$inferSelect) {
  return {
    id: t.id,
    name: t.name,
    slug: t.slug,
    photo: t.photo ?? null,
    bio: t.bio,
    qualification: t.qualification,
    subjects: t.subjects ?? [],
    curriculum: t.curriculum ?? [],
    experience: t.experience,
    rating: t.rating,
    reviewCount: t.reviewCount,
    country: t.country,
    city: t.city ?? null,
    availability: t.availability ?? null,
    featured: t.featured,
  };
}

export default router;
