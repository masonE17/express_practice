import express from "express";
import logger from "./middleware/logger.js";
import { BadRequestError, ConflictError } from "./errors.js";

const app = express();
const PORT = 3000;
const tasks = [];
let id = 1;

app.use(express.json());
app.use(logger);

app.get("/tasks", (req, res) => {
    const priority = req.query.priority;
    let filteredTasks = tasks;
    if (priority) {
        filteredTasks = filteredTasks.filter(task => task.priority === priority);
    }
    res.json(filteredTasks);
});

app.get("/tasks/:id", (req, res) => {
    const taskID = parseInt(req.params.id);
    if (isNaN(taskID)) {
        throw new BadRequestError("Task ID must be a number");
    }
    const task = tasks.find(task => task.id === taskID);
    if (!task) {
        throw new BadRequestError("Task not found");
    }
    res.json(task);
});

app.post("/tasks", (req, res) => {
    if (!req.body || !req.body.title) {
        throw new BadRequestError("Title is required");
    }
    const title = req.body.title;
    if (typeof title !== "string" || title.trim() === "") {
        throw new BadRequestError("Title must be a non-empty string");
    }
    if (title.trim().length > 50) {
        throw new BadRequestError("Title must not exceed 50 characters");
    }
    let priority = req.body.priority;
    if (!priority) {
        priority = "medium";
    }
    if (priority !== "low" && priority !== "medium" && priority !== "high") {
        throw new BadRequestError("Priority must be 'low', 'medium', or 'high'");
    }
    for (const existingTask of tasks) {
        if (existingTask.title.toLowerCase() === title.trim().toLowerCase()) {
            throw new ConflictError("Task with this title already exists");
        }
    }
    const task = {
        id: id++,
        title: title.trim(),
        priority: priority,
    };
    tasks.push(task);
    res.status(201).json(task);
});

app.use((err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    res.status(statusCode).json({ error: err.message });
});

app.listen(PORT, () => {
    console.log("Server is running...");
});