import {useEffect, useState} from "react";
import {Quiz} from "@/services/types/Quiz";
import Client from "@/services/api/client";
import { useRouter } from "next/router";

export default function Home() {
    const [quizzes, setQuizzes] = useState<Quiz[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [errors, setErrors] = useState<string[]>([])

    useEffect(()=>{
        async function getQuizzes(){
            setLoading(true);
            try {
                const response = await Client("/quizzes", "GET");
                if(response.errors) {
                    setErrors(response.errors)
                    return;
                }
                if(response.result) setQuizzes(response.result);
            } finally {
                setLoading(false);
            }
        }

        getQuizzes()
    }, []);

    async function handleDelete(id:number){
        const response = await Client(`/quizzes/${id}`, "DELETE");
        if(response.result) {
            const newQuizzes = quizzes.filter((q)=> q.id !== id);
            setQuizzes(newQuizzes);
        }
    }

    const router = useRouter();


    return (
        <div className="container mx-auto px-4 py-8 max-w-2xl">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Quizzes</h1>
                <button
                    onClick={() => router.push("/create")}
                    className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
                >
                    Create Quiz
                </button>
            </div>

            {loading && <p className="text-gray-700">Loading...</p>}

            {errors.length > 0 && (
                <ul className="bg-red-50 text-red-500 p-4 rounded-lg mb-4">
                    {errors.map((e, i) => <li key={i}>{e}</li>)}
                </ul>
            )}

            {!loading && quizzes.length === 0 && (
                <div className="content-center">
                    <p className="text-gray-700 text-center mt-12">No quizzes yet</p>
                </div>
            )}

            <ul className="flex flex-col gap-3">
                {quizzes.map((q) => (
                    <li
                        key={q.id}
                        onClick={() => router.push(`/quizzes/${q.id}`)}
                        className="flex justify-between items-center bg-white border border-gray-200 rounded-lg p-4 cursor-pointer hover:shadow-md transition-shadow"
                    >
                        <div>
                            <h3 className="text-black font-semibold text-lg">{q.title}</h3>
                            <p className="text-gray-500 text-sm">{q._count.questions} questions</p>
                        </div>
                        <button
                            onClick={(e) => { e.stopPropagation(); handleDelete(q.id); }}
                            className="bg-red-500 cursor-pointer text-white hover:text-red-500 px-3 py-1 rounded hover:bg-red-200 transition-colors"
                        >
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    )
}
