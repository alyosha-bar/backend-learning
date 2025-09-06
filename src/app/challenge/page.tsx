"use client";

import Editor from "@monaco-editor/react";
import { useRef, useState } from "react";
import * as monaco from "monaco-editor";
import LanguageDropdown, { CODE_SNIPPETS, languages } from "@/components/languageDropdown";


const Challenge = () => {

    const editorRef = useRef<monaco.editor.IStandaloneCodeEditor | null>(null);

    const [value, setValue] = useState<string>("");
    const [output, setOutput] = useState<string>("");
    const [language, setLanguage] = useState<string>("javascript");
    
    const onMount = (editor: monaco.editor.IStandaloneCodeEditor) => {
        editorRef.current = editor;
        editor.focus();
    }

    const onSelectLanguage = (lang: string) => {
        setLanguage(lang);
        setValue(CODE_SNIPPETS[lang as keyof typeof CODE_SNIPPETS] || "");
    }

    // Run Code
    const runCode = async () => {
        const sourceCode = editorRef.current?.getValue() || "";
        try {
            // make API call to PISTON API
            const response = await fetch("api/execute", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    language: language,
                    version: languages.find((lang) => lang.language === language)?.version || "", // STUPID
                    files: [
                        {
                            content: sourceCode,
                        },
                    ],
                }),
            });
            const output = await response.json();
            console.log(output.run.output);
            setOutput(output.run.output);
        } catch (error) {
            setOutput(String(error));
        }
    }



    return (
        <main>
            <h1>Welcome to the Challenge Page</h1>
            <div className="flex justify-center items-start pt-10 h-screen">
                <div className="w-full max-w-4xl p-4 border">
                    <LanguageDropdown onLanguageChange={onSelectLanguage} language={language} />
                    <form action="#" onSubmit={(e) => { e.preventDefault(); runCode(); }}>
                        <div className="mb-4">
                            <label htmlFor="comment" className="sr-only">
                                Add your code
                            </label>
                            <Editor
                                height="50vh"
                                theme="vs-dark"
                                language={language}
                                onMount={onMount}
                                onChange={(value) => setValue(value || "")}
                                value={value}
                            />
                        </div>
                        <div className="flex justify-between pt-2">
                            <div className="flex items-center space-x-5"></div>
                            <div className="flex-shrink-0">
                                <button
                                    type="submit"
                                    className="inline-flex items-center rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
                                >
                                    Run
                                </button>
                            </div>
                        </div>
                    </form>
                    {/* Output Box */}
                    <div className="mt-8 p-4 border text-black rounded-md bg-gray-100 h-40 overflow-y-auto">
                        <h2 className="text-lg font-semibold mb-2">Output:</h2>
                        <pre className="whitespace-pre-wrap text-sm">{output}</pre>
                    </div>
                </div>
            </div>
        </main>
    );
}

export default Challenge;