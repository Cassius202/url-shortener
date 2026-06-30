import { Router } from "express";

import { protect } from "../middleware/protect";
import { getAllAnalytics, getAnalyticsForUrl } from "../controllers/analyticsController";

const analyticsRouter = Router();

analyticsRouter.get("/:id", protect, getAnalyticsForUrl);

analyticsRouter.get("/", protect, getAllAnalytics);

export default analyticsRouter;