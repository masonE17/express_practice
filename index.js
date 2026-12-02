import express from "express";
import textsRouter from "./routes/texts.js";
import logger from "./middleware/logger.js";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(logger);
app.use("/texts", textsRouter);

app.listen(PORT, () => {
    console.log("Server is running...");
});