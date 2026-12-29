import express from "express";
import logger from "./middleware/logger.js";
import { BadRequestError } from "./errors.js";

const app = express();
const PORT = 3000;
const notes = [];

app.use(express.json());
app.use(logger);

app.get("/notes", (req, res) => {
    res.json(notes);
});

app.post("/notes", (req, res) => {
    if (!req.body || !req.body.text) {
        throw new BadRequestError("Missing 'text' field in request body");
    }
    const text = req.body.text;
    notes.push(text);
    res.status(201).json({ message: "Note added successfully" });
});

app.use((err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    res.status(statusCode).json({ error: err.message });
});

app.listen(PORT, () => {
    console.log("Server is running...");
});