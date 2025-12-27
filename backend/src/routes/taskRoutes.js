
import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";
import { createTask, updateTask, getTasks } from "../controllers/taskController.js";

const router = express.Router();
router.get("/", protect, getTasks);
router.post("/", protect, authorize("Admin", "Manager"), createTask);
router.put("/:id", protect, updateTask);
export default router;
