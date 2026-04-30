import {Question} from "@/services/types/Question";
export type QuizItem = {
    "id": number,
    "title": string,
    "createdAt": string,
    "questions": Question[],
    "_count": {
        "questions": number
    }
}