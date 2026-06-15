import { pgTable, serial, text, real, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const leaderboardTable = pgTable("leaderboard", {
  id: serial("id").primaryKey(),
  studentName: text("student_name").notNull(),
  grade: text("grade"),
  gssScore: real("gss_score").notNull(),
  starRating: text("star_rating").notNull(),
  region: text("region").notNull(),
  country: text("country").notNull(),
  avatarUrl: text("avatar_url"),
  rankPosition: integer("rank_position").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertLeaderboardSchema = createInsertSchema(leaderboardTable).omit({ id: true, createdAt: true });
export type InsertLeaderboard = z.infer<typeof insertLeaderboardSchema>;
export type LeaderboardEntry = typeof leaderboardTable.$inferSelect;
