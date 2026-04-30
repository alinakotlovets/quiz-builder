import {Question} from "@/services/types/Question";
import {Option} from "@/services/types/Option";

export default function QuestionView({ question }: { question: Question }) {
    if (question.type === "input") {
        return (
            <li className="bg-white border border-gray-200 rounded-lg p-4">
                <p className="font-medium mb-2 text-black">{question.text}</p>
                <input
                    type="text"
                    placeholder="Short text answer"
                    className="border border-gray-200 rounded px-3 py-1 w-full bg-gray-50 text-gray-400"
                />
            </li>
        );
    }

    if (question.type === "boolean") {
        return (
            <li className="bg-white border border-gray-200 rounded-lg p-4">
                <p className="font-medium mb-2 text-black">{question.text}</p>
                <div className="flex gap-4">
                    <label className="flex items-center gap-2 text-gray-500">
                        <input type="radio"/> True
                    </label>
                    <label className="flex items-center gap-2 text-gray-500">
                        <input type="radio"/> False
                    </label>
                </div>
            </li>
        );
    }

    if (question.type === "checkbox") {
        return (
            <li className="bg-white border border-gray-200 rounded-lg p-4">
                <p className="font-medium mb-2 text-black">{question.text}</p>
                <div className="flex flex-col gap-2">
                    {question.options.map((o) => (
                        <label key={o.id} className="flex items-center gap-2 text-gray-500">
                            <input type="checkbox" />
                            {o.text}
                        </label>
                    ))}
                </div>
            </li>
        );
    }

    return null;
}