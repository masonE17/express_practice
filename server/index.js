import express from "express";
import cors from "cors";
import logger from "./middleware/logger.js";
import { BadRequestError } from "./errors.js";

const app = express();
const PORT = 3000;
const books = [
  { id: 1, title: "Dune", author: "Frank Herbert" },
  { id: 2, title: "Emma", author: "Jane Austen" },
  { id: 3, title: "Hamlet", author: "William Shakespeare" },
];
let nextId = 4;

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());
app.use(logger);

app.get("/books", (req, res) => {
    res.json(books);
});

app.post("/books", (req, res) => {
    if (!req.body || !req.body.title || !req.body.author) {
        throw new BadRequestError("Missing title or author in request body");
    }
    const title = req.body.title;
    const author = req.body.author;
    if (typeof title !== "string" || typeof author !== "string") {
        throw new BadRequestError("Title and author must be strings");
    }
    if (title.trim() === "" || author.trim() === "") {
        throw new BadRequestError("Title and author cannot be empty");
    }
    const newBook = { id: nextId++, title, author };
    books.push(newBook);
    res.status(201).json(newBook);
});

app.use((err, req, res, next) => {
    res.status(err.statusCode || 500).json({ error: err.message });
});

app.listen(PORT, () => {
    console.log("Server is running...");
});