import express from "express";
import { authenticate } from "../../middleware/auth.js";
import upload from "../../middleware/upload.js";
import { createStory, getStories, deleteStory } from "../../controllers/storyController.js";

const router = express.Router();

router.use(authenticate);

router.post("/", upload.single("file"), createStory);
router.get("/", getStories);
router.delete("/:id", deleteStory);

export default router;
