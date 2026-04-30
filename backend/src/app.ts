import "dotenv/config";
import express from "express";
import cors from "cors";
import { errorHandler } from "./middleware/errorHandler.js";
import quizRouter from "./routes/quizRouter.js";

const app = express();

app.use(
  cors({
    origin: process.env.FRONT_URL,
    credentials: true,
  }),
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/quizzes", quizRouter);

app.use(errorHandler);

const port = 3000;

app.listen(port, () => {
  console.log("App listening on http://localhost:3000/");
});
