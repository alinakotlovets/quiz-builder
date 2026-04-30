import { OptionForm } from "@/services/types/Form";

type Props = {
    option: OptionForm;
    questionIndex: number;
    optionIndex: number;
    onTextChange: (qi: number, oi: number, value: string) => void;
    onToggleCorrect: (qi: number, oi: number) => void;
    onRemove: (qi: number, oi: number) => void;
};

export default function OptionItem({ option, questionIndex, optionIndex, onTextChange, onToggleCorrect, onRemove }: Props) {
    return (
        <li className="flex flex-col items-center gap-2 rounded-lg p-2 sm:flex-row">
            <input
                value={option.text}
                onChange={(e) => onTextChange(questionIndex, optionIndex, e.target.value)}
                placeholder="Option text"
                className="border border-gray-300 rounded px-3 py-1 w-full sm:flex-1 focus:outline-none focus:border-blue-400"
                required={true}
            />

            <div className="flex items-center gap-2 justify-between">
            <label className="flex items-center gap-1 text-sm text-gray-600 whitespace-nowrap">
                <input
                    type="checkbox"
                    checked={option.isCorrect}
                    onChange={() => onToggleCorrect(questionIndex, optionIndex)}/>
                Correct
            </label>
            <button
                onClick={() => onRemove(questionIndex, optionIndex)}
                className="text-red-400 hover:text-red-600 text-sm whitespace-nowrap">
                Remove
            </button>
            </div>
        </li>
    );
}