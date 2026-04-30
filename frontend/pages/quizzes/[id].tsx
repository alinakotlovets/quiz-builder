import {useRouter} from "next/router";
import React, {useEffect, useState} from "react";
import {QuizItem} from "@/services/types/QuizItem";
import Client from "@/services/api/client";
import QuestionView from "@/components/QuestionView";

export default function QuizDetail() {

    const [quiz, setQuiz] = useState<QuizItem|null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [errors, setErrors] = useState<string[]>([])
    const router = useRouter();
    const { id } = router.query;

    useEffect(()=>{
        if (!id) return;
        async function getQuiz(){
            setLoading(true);
            try {
                const response = await Client(`/quizzes/${id}`, "GET");
                if(response.errors) {
                    setErrors(response.errors);
                    return;
                }
                if(response.result) setQuiz(response.result);

            } finally {
                setLoading(false);
            }
        }

        getQuiz()
    }, [id]);

    return (
        <div className="container mx-auto px-4 py-8 max-w-2xl">
            <button
                onClick={() => router.push("/quizzes")}
                className="text-blue-500 hover:text-blue-700 mb-6 flex items-center gap-1"
            >
                Home
            </button>

            {loading &&
                <div className="content-center flex items-center">
                    <p className="text-gray-500">Loading...</p>
                </div>
            }

            {errors.length > 0 && (
                <ul className="bg-red-50 text-red-500 p-4 rounded-lg mb-4">
                    {errors.map((e, i) => <li key={i}>{e}</li>)}
                </ul>
            )}

            {quiz && (
                <>
                    <h1 className="text-2xl font-bold mb-6">{quiz.title}</h1>
                    <p className="text-gray-500 text-sm mb-4">{quiz.questions.length} questions</p>
                    <ul className="flex flex-col gap-3">
                        {quiz.questions.map((q) => (
                            <QuestionView question={q} key={q.id} />
                        ))}
                    </ul>
                </>
            )}
        </div>
    );
}