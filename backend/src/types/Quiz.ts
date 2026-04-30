import { Prisma } from "../../generated/prisma/client.js";

export type QuizWithDetails = Prisma.QuizGetPayload<{
  include: {
    questions: { include: { options: true } };
    _count: { select: { questions: true } };
  };
}>;

export type QuizListItem = Prisma.QuizGetPayload<{
  include: {
    _count: { select: { questions: true } };
  };
}>;
