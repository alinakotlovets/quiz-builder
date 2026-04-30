export type OptionForm = {
    text: string;
    isCorrect: boolean;
};

export type QuestionForm = {
    text: string;
    type: "boolean" | "input" | "checkbox";
    options: OptionForm[];
};

export type QuizForm = {
    title: string;
    questions: QuestionForm[];
};