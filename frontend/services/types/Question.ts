import {Option} from "@/services/types/Option";
export  type Question = {
        "id": number,
        "text": string,
        "type": "input" | "boolean" | "checkbox",
        "quizId": number,
        "options": Option[]
}