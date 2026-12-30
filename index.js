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

app.put("/books/:id", (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
        throw new BadRequestError("Invalid book ID, cannot search for book in database.");
    }
    const findBook = books.find((book) => book.id === id);
    if (!findBook) {
        throw new NotFoundError("Book not found in database.");
    }
    if (!req.body || !req.body.title || !req.body.author) {
        throw new BadRequestError("Missing required fields! title and author are required.");
    }
    const title = req.body.title;
    const author = req.body.author;
    findBook.title = title;
    findBook.author = author;
    res.json(findBook);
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