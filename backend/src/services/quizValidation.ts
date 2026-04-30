import { body } from "express-validator";

export const quizValidation = [
  body("title").trim().notEmpty().withMessage("Title is required"),
  body("questions")
    .isArray({ min: 1 })
    .withMessage("At least one question is required"),
  body("questions.*.text")
    .trim()
    .notEmpty()
    .withMessage("Question text is required"),
  body("questions.*.type")
    .isIn(["boolean", "input", "checkbox"])
    .withMessage("Question type must be boolean, input or checkbox"),
  body("questions.*.options")
    .optional()
    .isArray()
    .withMessage("Options must be an array"),
  body("questions.*.options.*.text")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Option text is required"),
  body("questions.*.options.*.isCorrect")
    .optional()
    .isBoolean()
    .withMessage("isCorrect must be a boolean"),
  body("questions").custom((questions) => {
    for (const q of questions) {
      if (q.type === "input" && q.options?.length) {
        throw new Error("Input question should not have options");
      }
      if (q.type === "boolean" && q.options?.length !== 2) {
        throw new Error("Boolean question must have exactly 2 options");
      }
      if (
        q.type === "checkbox" &&
        (!q.options?.length || q.options.length < 2)
      ) {
        throw new Error("Checkbox question must have at least 2 options");
      }
    }
    return true;
  }),
];
