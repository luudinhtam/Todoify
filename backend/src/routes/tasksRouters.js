import express from "express";
import { getAllTasks } from "../controller/tasksControllers.js";
import { createTask } from "../controller/tasksControllers.js";
import { updateTask } from "../controller/tasksControllers.js";
import { deleteTask } from "../controller/tasksControllers.js";

const router = express.Router();

router.get("/", getAllTasks);

router.post("/", createTask);

router.put("/:id", updateTask);

router.delete("/:id", deleteTask);

export default router;
