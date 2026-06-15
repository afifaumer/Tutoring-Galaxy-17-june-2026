import { pgTable, serial, text, real, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const assessmentsTable = pgTable("assessments", {
  id: serial("id").primaryKey(),
  studentName: text("student_name").notNull(),
  email: text("email").notNull(),
  gssScore: real("gss_score").notNull(),
  academicScore: real("academic_score").notNull(),
  criticalThinkingScore: real("critical_thinking_score").notNull(),
  consistencyScore: real("consistency_score").notNull(),
  creativityScore: real("creativity_score").notNull(),
  communicationScore: real("communication_score").notNull(),
  careerRecommendations: text("career_recommendations").array().notNull().default([]),
  starRating: text("star_rating").notNull(),
  regionalRank: text("regional_rank"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertAssessmentSchema = createInsertSchema(assessmentsTable).omit({ id: true, createdAt: true });
export type InsertAssessment = z.infer<typeof insertAssessmentSchema>;
export type Assessment = typeof assessmentsTable.$inferSelect;
