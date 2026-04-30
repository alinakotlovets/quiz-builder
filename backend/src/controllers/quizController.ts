import type { Request, Response } from "express";
import { quizzesServices } from "../services/quizzesServices.js";
import { AppError } from "../utils/AppError.js";
import { parseParams } from "../utils/parseParams.js";

export async function postQuiz(req: Request, res: Response) {
  const { title, questions } = req.body;
  const quiz = await quizzesServices.addQuiz({ title, questions });

  res.status(201).json({ result: quiz });
}

export async function getQuizzes(req: Request, res: Response) {
  const quizzes = await quizzesServices.getAll();
  res.status(200).json({ result: quizzes });
}

export async function getQuizById(req: Request, res: Response) {
  const quizId = parseParams(req.params.id);
  if (isNaN(quizId)) throw new AppError(400, "Id have to be number");
  const quiz = await quizzesServices.getQuizById(quizId);

  if (!quiz) throw new AppError(404, "Quiz with this id not found");

  res.status(200).json({ result: quiz });
}

export async function deleteQuiz(req: Request, res: Response) {
  const quizId = parseParams(req.params.id);
  await quizzesServices.deleteQuiz(quizId);
  res.status(200).json({ result: "deleted successfully" });
}
