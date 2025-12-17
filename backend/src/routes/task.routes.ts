import { Router } from "express";
import { getTasks, createTask, updateStatus } from "../controllers/task.controller";

const router = Router();

router.get("/", getTasks);
router.post("/", createTask);
router.put("/:id/status", updateStatus);

export default router;
