import express from "express";
import logger from "./middleware/logger.js";
import moviesRouter from "./routes/movies.js";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(logger);
app.use("/movies", moviesRouter);

app.listen(PORT, () => {
    console.log("Server is running...");
});