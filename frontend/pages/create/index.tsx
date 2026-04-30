import React, { useState} from "react";
import { useRouter } from "next/router";
import {QuizForm, QuestionForm} from "@/services/types/Form";
import QuestionItem from "@/components/QuestionItem";
import Client from "@/services/api/client";


export default function Create() {

    const [errors, setErrors] = useState<string[]>([]);
    const router = useRouter();

    const [form, setForm] = useState<QuizForm>({
        title: "",
        questions: [],
    });

    function addQuestion() {
        setForm((prev) => ({
            ...prev,
            questions: [
                ...prev.questions,
                { text: "", type: "input", options: [] },
            ],
        }));
    }

    function removeQuestion(index:number){
        setForm((prev)=> ({
            ...prev,
            questions:[
            ...prev.questions.filter((q, i)=> index !== i)]
        }));
    }

    function updateQuestionText(index: number, value: string) {
        setForm((prev) => {
            const questions = [...prev.questions];
            questions[index] = { ...questions[index], text: value };
            return { ...prev, questions };
        });
    }

    function updateQuestionType(index: number, type: QuestionForm["type"]) {
        setForm((prev) => {
            const questions = [...prev.questions];

            if (type === "boolean") {
                questions[index] = { ...questions[index], type, options: [
                        { text: "True", isCorrect: true },
                        { text: "False", isCorrect: false },
                    ]};
            } else {
                questions[index] = { ...questions[index], type, options: [] };
            }

            return { ...prev, questions };
        });
    }

    function addOption(questionIndex: number) {
        setForm((prev) => {
            const questions = [...prev.questions];
            questions[questionIndex] = {
                ...questions[questionIndex],
                options: [...questions[questionIndex].options, { text: "", isCorrect: false }],
            };
            return { ...prev, questions };
        });
    }

    function removeOption(questionIndex: number, optionIndex: number) {
        setForm((prev) => {
            const questions = [...prev.questions];
            questions[questionIndex] = {
                ...questions[questionIndex],
                options: questions[questionIndex].options.filter((o, i) => i !== optionIndex),
            };
            return { ...prev, questions };
        });
    }


    function updateOptionText(questionIndex: number, optionIndex: number, value: string) {
        setForm((prev) => {
            const questions = [...prev.questions];
            const options = [...questions[questionIndex].options];
            options[optionIndex] = { ...options[optionIndex], text: value };
            questions[questionIndex] = { ...questions[questionIndex], options };
            return { ...prev, questions };
        });
    }

    function toggleOptionCorrect(questionIndex: number, optionIndex: number) {
        setForm((prev) => {
            const questions = [...prev.questions];
            const options = [...questions[questionIndex].options];
            options[optionIndex] = { ...options[optionIndex], isCorrect: !options[optionIndex].isCorrect };
            questions[questionIndex] = { ...questions[questionIndex], options };
            return { ...prev, questions };
        });
    }

    async function handleSubmit(e:React.SubmitEvent<HTMLFormElement>){
        e.preventDefault();
        setErrors([]);
        const response = await Client("/quizzes", "POST", JSON.stringify(form));
        if(response.errors) {
            setErrors(response.errors);
            return;
        }

        if(response.result){
            router.push("/quizzes");
        }
    }

    return (
        <div className="container mx-auto px-4 py-8 max-w-2xl">
            <div className="flex items-center text-center justify-between mb-6">
                <h1 className="text-2xl font-bold">Create Quiz</h1>
                <button className="bg-blue-500 text-white px-4 py-1 rounded-lg hover:bg-blue-600 transition-colors"
                        onClick={()=>router.push("/quizzes")}>Home</button>
            </div>
            <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
                <input
                    value={form.title}
                    onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
                    placeholder="Quiz title"
                    className="border border-gray-300 rounded-lg px-4 py-2  focus:outline-none focus:border-blue-400"
                    required={true}
                />

            {form.questions.length>0 &&(
                <ul className="flex flex-col gap-4">
                    {form.questions.map((q, i)=> (
                        <QuestionItem
                            key={i}
                            question={q}
                            index={i}
                            onTextChange={updateQuestionText}
                            onTypeChange={updateQuestionType}
                            onRemove={removeQuestion}
                            onAddOption={addOption}
                            onRemoveOption={removeOption}
                            onOptionTextChange={updateOptionText}
                            onToggleCorrect={toggleOptionCorrect}
                            onBooleanCorrectChange={(qi, oi) => {
                                setForm((prev) => {
                                    const questions = [...prev.questions];
                                    questions[qi] = {
                                        ...questions[qi],
                                        options: questions[qi].options.map((option, optionIndex) => ({
                                            ...option,
                                            isCorrect: optionIndex === oi,
                                        })),
                                    };
                                    return { ...prev, questions };
                                });
                            }}
                        />
                    ))}
                </ul>
            )}

                {errors.length>0 &&(
                    <ul className="bg-red-50 text-red-500 p-4 rounded-lg">
                        {errors.map((e, i)=>
                         <li key={i}>{e}</li>
                     )}
                    </ul>
                )}
                <div className="flex items-center justify-center gap-10">
                    <button  className="border border-blue-400 text-blue-500 px-4 py-2 rounded-lg hover:bg-blue-50 transition-colors"
                             type="button" onClick={addQuestion}>Add question</button>
                    <button  className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
                             type="submit">Submit</button>
                </div>
        </form>
        </div>
    );
}
