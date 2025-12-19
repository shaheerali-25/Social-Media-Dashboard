import express from "express";
import dotenv from "dotenv";
import "./config/db.js"; // Initialize DB connection
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import sanitizeMiddleware from "./middleware/sanitize.js";

// Routes Imports
import authRoutes from "./routes/AuthenticationRoutes/auth.js";
import postRoutes from "./routes/PostRoutes/posts.js";
import commentRoutes from "./routes/CommentsRoutes/comment.js";
import userRoutes from "./routes/UserRoutes/users.js";
import searchRoutes from "./routes/SearchRoutes/search.js";
import notificationRoutes from "./routes/NotificationRoutes/notifications.js";
import trendingRoutes from "./routes/TrendingRoutes/trending.js";
import messageRoutes from "./routes/MessageRoutes/messages.js";
import storyRoutes from "./routes/StoryRoutes/stories.js";
import moderationRoutes from "./routes/ModerationRoutes/moderation.js";
import communityRoutes from "./routes/CommunityRoutes/communities.js";
import analyticsRoutes from "./routes/AnalyticsRoutes/analytics.js";

import { globalErrorHandler } from "./middleware/errorHandler.js";
import { initSocket } from "./utils/socket.js";

dotenv.config();

const app = express();

// Middleware
app.use(helmet({
  crossOriginResourcePolicy: false,
}));
app.use(cors({
  origin: process.env.CORS_ORIGIN || ["http://localhost:5173", "http://localhost:5174"],
  credentials: true,
}));
app.use(morgan("dev"));
app.use(express.json());
app.use(cookieParser());
app.use(sanitizeMiddleware);

// Static files
app.use("/uploads", express.static("uploads"));

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/users", userRoutes);
app.use("/api/search", searchRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/trending", trendingRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/stories", storyRoutes);
app.use("/api/moderation", moderationRoutes);
app.use("/api/communities", communityRoutes);
app.use("/api/analytics", analyticsRoutes);

// 404 handler
app.use((req, res, next) => {
  res.status(404).json({
    status: "fail",
    message: `Can't find ${req.originalUrl} on this server!`,
  });
});

// Global Error Handler
app.use(globalErrorHandler);

// Start Server
const PORT = process.env.PORT || 5000;
const server = app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// Initialize Socket.io
initSocket(server);

// Graceful shutdown
process.on("SIGTERM", () => {
  console.log("SIGTERM received. Shutting down gracefully...");
  server.close(() => {
    console.log("Server closed");
    process.exit(0);
  });
});
