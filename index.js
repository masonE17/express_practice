import express from "express";
import logger from "./middleware/logger.js";
import { BadRequestError, NotFoundError } from "./errors.js";

const app = express();
const PORT = 3000;
const books = [
  { id: 1, title: "Dune", author: "Frank Herbert" },
  { id: 2, title: "Emma", author: "Jane Austen" },
];

app.use(express.json());
app.use(logger);

app.patch("/books/:id", (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
        throw new BadRequestError("Invalid book ID to search for in database.");
    }
    const book = books.find((b) => b.id === id);
    if (!book) {
        throw new NotFoundError("Book not found within database.");
    }
    if (!req.body || (req.body.title === undefined && req.body.author === undefined)) {
        throw new BadRequestError("At least one field (title or author) must be provided for update");
    }
    const title = req.body.title;
    const author = req.body.author;
    if (title !== undefined) {
        if (typeof title !== "string" || title.trim() === "") {
            throw new BadRequestError("Title must be a non-empty string.");
        }
        book.title = title;
    }
    if (author !== undefined) {
        if (typeof author !== "string" || author.trim() === "") {
            throw new BadRequestError("Author must be a non-empty string.");
        }
        book.author = author;
    }
    res.json(book);
});

app.get("/books", (req, res) => {
    res.json(books);
});

app.use((err, req, res, next) => {
    res.status(err.statusCode || 500).json({ error: err.message });
});

app.listen(PORT, () => {
    console.log("Server is running...");
});