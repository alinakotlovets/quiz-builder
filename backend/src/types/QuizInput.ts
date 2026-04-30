export type OptionInput = {
  text: string;
  isCorrect: boolean;
};

export type QuestionInput = {
  text: string;
  type: "boolean" | "input" | "checkbox";
  options?: OptionInput[];
};

export type CreateQuizInput = {
  title: string;
  questions: QuestionInput[];
};
