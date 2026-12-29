import express from "express";
import logger from "./middleware/logger.js";
import usersRouter from "./routes/users.js";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(logger);
app.use("/users", usersRouter);

app.use((err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    res.status(statusCode).json({ error: err.message });
});

app.listen(PORT, () => {
    console.log("Server is running...");
});