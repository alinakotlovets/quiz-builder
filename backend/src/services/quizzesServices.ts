import { prisma } from "../../lib/prisma.js";
import type { CreateQuizInput } from "../types/QuizInput.js";
import type { QuizWithDetails, QuizListItem } from "../types/Quiz.js";
export const quizzesServices = {
  addQuiz: async (input: CreateQuizInput): Promise<QuizWithDetails> =>
    prisma.quiz.create({
      data: {
        title: input.title,
        questions: {
          create: input.questions.map((q) => ({
            text: q.text,
            type: q.type,
            ...(q.options?.length ? { options: { create: q.options } } : {}),
          })),
        },
      },
      include: {
        questions: {
          include: { options: true },
        },
        _count: { select: { questions: true } },
      },
    }),
  getAll: async (): Promise<QuizListItem[]> =>
    prisma.quiz.findMany({
      include: {
        _count: { select: { questions: true } },
      },
    }),
  deleteQuiz: async (id: number) => prisma.quiz.delete({ where: { id } }),
  getQuizById: async (id: number): Promise<QuizListItem | null> =>
    prisma.quiz.findUnique({
      where: {
        id,
      },
      include: {
        questions: {
          include: { options: true },
        },
        _count: { select: { questions: true } },
      },
    }),
};
