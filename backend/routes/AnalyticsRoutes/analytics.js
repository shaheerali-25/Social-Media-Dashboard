import express from "express";
import { authenticate } from "../../middleware/auth.js";
import { getUserAnalytics } from "../../controllers/analyticsController.js";

const router = express.Router();

router.use(authenticate);

router.get("/me", getUserAnalytics);

export default router;
