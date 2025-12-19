import express from "express";
import { authenticate } from "../../middleware/auth.js";
import { getConversations, getMessages, sendMessage } from "../../controllers/messageController.js";

const router = express.Router();

router.use(authenticate);

router.get("/conversations", getConversations);
router.get("/:userId", getMessages);
router.post("/:userId", sendMessage);

export default router;
