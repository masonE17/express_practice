import express from "express";
import logger from "./middleware/logger.js";
import booksRouter from "./routes/books.js";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(logger);
app.use("/books", booksRouter);

app.use((err, req, res, next) => {
    const status = err.status || 500;
    res.status(status).json({ error : err.message });
})

app.listen(PORT, () => {
    console.log("Server is running...");
});