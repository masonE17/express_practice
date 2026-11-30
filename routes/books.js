import express from "express";

const router = express.Router();

const books = [
  { id: 1, title: "Dune", author: "Frank Herbert" },
  { id: 2, title: "Emma", author: "Jane Austen" },
  { id: 3, title: "Hamlet", author: "William Shakespeare" },
];

router.get("/", (req, res) => {
    res.json(books);
});

router.get("/count", (req, res) => {
    res.json({ count : books.length });
});

router.get("/:id", (req, res) => {
    const bookId = req.params.id;
    if (isNaN(bookId)) {
        res.status(400).json({ message: "Invalid book ID" });
        return;
    }
    for (let i = 0; i < books.length; i++) {
        if (books[i].id == bookId) {
            res.json(books[i]);
            return;
        }
    }
    res.status(404).json({ message: "Book not found" });
})

export default router;