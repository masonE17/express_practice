import express from "express";
import cors from "cors";

const app = express();
const PORT = 3000;
const books = [
  { id: 1, title: "Dune", author: "Frank Herbert" },
  { id: 2, title: "Emma", author: "Jane Austen" },
  { id: 3, title: "Hamlet", author: "William Shakespeare" },
  { id: 4, title: "The Great Gatsby", author: "F. Scott Fitzgerald" },
];

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

app.get("/books", (req, res) => {
    res.json(books);
});

app.listen(PORT, () => {
    console.log("Server is running...");
});