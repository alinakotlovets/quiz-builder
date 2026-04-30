import { AppError } from "./AppError.js";

export function parseParams(id: unknown) {
  if (!id) throw new AppError(400, "Id is required");
  const quizId = Number(id);
  if (isNaN(quizId)) throw new AppError(400, "Id have to be number");
  return quizId;
}
