import { Router, type IRouter } from "express";

const router: IRouter = Router();

router.get("/stats", (_req, res) => {
  res.json({
    studentsAssessed: 50000,
    expertTutors: 100,
    countries: 4,
    successRate: 95,
    schoolsPartners: 120,
    regions: 4,
  });
});

export default router;
