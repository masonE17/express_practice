import express from "express";
import logger from "./middleware/logger.js";
import { BadRequestError, NotFoundError } from "./errors.js";

const app = express();
const PORT = 3000;
const books = [
  { id: 1, title: "Dune", author: "Frank Herbert" },
  { id: 2, title: "Emma", author: "Jane Austen" },
  { id: 3, title: "Hamlet", author: "William Shakespeare" },
];

app.use(express.json());
app.use(logger);

app.get("/books", (req, res) => {
    res.json(books);
});

app.delete("/books/:id", (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
        throw new BadRequestError("Invalid book ID");
    }
    const index = books.findIndex((b) => b.id === id);
    if (index === -1) {
        throw new NotFoundError("Book not found");
    }
    books.splice(index, 1);
    res.status(204).end();
});

app.use((err, req, res, next) => {
    res.status(err.statusCode || 500).json({ error: err.message });
});

app.listen(PORT, () => {
    console.log("Server is running...");
});