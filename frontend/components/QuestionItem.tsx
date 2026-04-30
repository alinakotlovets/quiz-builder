import { QuestionForm} from "@/services/types/Form";
import OptionItem from "./OptionItem";

type Props = {
    question: QuestionForm;
    index: number;
    onTextChange: (i: number, value: string) => void;
    onTypeChange: (i: number, type: QuestionForm["type"]) => void;
    onRemove: (i: number) => void;
    onAddOption: (i: number) => void;
    onRemoveOption: (qi: number, oi: number) => void;
    onOptionTextChange: (qi: number, oi: number, value: string) => void;
    onToggleCorrect: (qi: number, oi: number) => void;
    onBooleanCorrectChange: (qi: number, oi: number) => void;
};

export default function QuestionItem({ question, index, onTextChange, onTypeChange, onRemove, onAddOption, onRemoveOption, onOptionTextChange, onToggleCorrect, onBooleanCorrectChange }: Props) {
    return (
        <>
            <li key={index} className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3 rounded-lg p-3">
                <input
                    value={question.text}
                    onChange={(e) => onTextChange(index, e.target.value)}
                    placeholder="Question text"
                    className="border border-gray-300 rounded px-3 py-1 w-full sm:flex-1 focus:outline-none focus:border-blue-400"
                    required={true}
                />
                <div className="flex items-center gap-2 justify-between">
                    <select
                        value={question.type}
                        onChange={(e) => onTypeChange(index, e.target.value as QuestionForm["type"])}
                        className="text-sm text-gray-600 border border-gray-300 rounded px-2 py-1"
                    >
                        <option value="input">Input</option>
                        <option value="boolean">Boolean</option>
                        <option value="checkbox">Checkbox</option>
                    </select>
                    <button
                        type="button"
                        className="text-red-400 hover:text-red-600 text-sm"
                        onClick={() => onRemove(index)}
                    >
                        Remove
                    </button>
                </div>
            </li>
            {question.type === "checkbox" && (
                <div>
                    {question.options.map((o, oi) => (
                        <OptionItem
                            key={oi}
                            option={o}
                            questionIndex={index}
                            optionIndex={oi}
                            onTextChange={onOptionTextChange}
                            onToggleCorrect={onToggleCorrect}
                            onRemove={onRemoveOption}
                        />
                    ))}
                    <button type="button" onClick={() => onAddOption(index)}>Add option</button>
                </div>
            )}
            {question.type === "boolean" && (
                <div className="flex items-center justify-start gap-10">
                    {question.options.map((o, oi) => (
                        <div className="flex items-center justify-start gap-10" key={oi}>
                            <span>{o.text}</span>
                            <label className="flex items-center gap-1 text-sm text-gray-600">
                                <input
                                    type="radio"
                                    name={`boolean-correct-${index}`}
                                    checked={o.isCorrect}
                                    onChange={() => onBooleanCorrectChange(index, oi)}
                                />
                                Correct
                            </label>
                        </div>
                    ))}
                </div>
            )}
        </>
    );
}