import express from "express";
import { BadrequestError, NotFoundError } from "../errors.js";

const books = [
  { id: 1, title: "Dune" },
  { id: 2, title: "Emma" },
  { id: 3, title: "Hamlet" },
];

const router = express.Router();

router.get("/:id", (req, res) => {
    const bookId = parseInt(req.params.id);
    if (isNaN(bookId)) {
        throw new BadrequestError("Invalid book ID");
    }
    const book = books.find((b) => b.id === bookId);
    if (!book) {
        throw new NotFoundError("Book not found");
    }
    res.json(book);
});

export default router;