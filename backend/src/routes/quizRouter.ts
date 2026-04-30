import express from "express";
import { quizValidation } from "../services/quizValidation.js";
import { validateFields } from "../middleware/validateFields.js";
import {
  deleteQuiz,
  getQuizById,
  getQuizzes,
  postQuiz,
} from "../controllers/quizController.js";

const quizRouter = express.Router();

quizRouter.delete("/:id", deleteQuiz);
quizRouter.post("/", quizValidation, validateFields, postQuiz);
quizRouter.get("/:id", getQuizById);
quizRouter.get("/", getQuizzes);

export default quizRouter;
