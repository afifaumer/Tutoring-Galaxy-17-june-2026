import { Router, type IRouter } from "express";
import healthRouter from "./health";
import tutorsRouter from "./tutors";
import leadsRouter from "./leads";
import assessmentsRouter from "./assessments";
import leaderboardRouter from "./leaderboard";
import statsRouter from "./stats";
import adminRouter from "./admin";

const router: IRouter = Router();

router.use(healthRouter);
router.use(tutorsRouter);
router.use(leadsRouter);
router.use(assessmentsRouter);
router.use(leaderboardRouter);
router.use(statsRouter);
router.use(adminRouter);

export default router;
