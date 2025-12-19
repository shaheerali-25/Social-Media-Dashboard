import express from "express";
import { authenticate } from "../../middleware/auth.js";
import { createCommunity, joinCommunity, getCommunities } from "../../controllers/communityController.js";

const router = express.Router();

router.use(authenticate);

router.get("/", getCommunities);
router.post("/", createCommunity);
router.post("/:id/join", joinCommunity);

export default router;
