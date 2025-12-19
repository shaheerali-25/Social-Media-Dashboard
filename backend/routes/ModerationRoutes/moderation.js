import express from "express";
import { authenticate } from "../../middleware/auth.js";
import { blockUser, unblockUser, reportContent } from "../../controllers/moderationController.js";

const router = express.Router();

router.use(authenticate);

router.post("/block", blockUser);
router.delete("/block/:userId", unblockUser);
router.post("/report", reportContent);

export default router;
