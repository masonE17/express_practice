import express from "express";
import booksRouter from "./routes/books.js";
import logger from "./middleware/logger.js";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(logger);
app.use("/books", booksRouter);

app.use((err, req, res, next) => {
    const errorStatus = err.status || 500;
    res.status(errorStatus).json({ error: err.message });
});

app.listen(PORT, () => {
    console.log("Server is running...");
});