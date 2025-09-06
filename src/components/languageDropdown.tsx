import { version } from "os";

interface LanguageDropdownProps {
  onLanguageChange: (lang: string) => void;
  language: string;
}

export const CODE_SNIPPETS = {
  javascript: `
function greet(name) {
  console.log("Hello, " + name + "!");
}

greet("Alex");
`,
  typescript: `
type Params = {
  name: string;
}

function greet(data: Params) {
  console.log("Hello, " + data.name + "!");
}

greet({ name: "Alex" });
`,
  python: `
def greet(name):
  print("Hello, " + name + "!")

greet("Alex")
`,
  java: `
public class HelloWorld {
  public static void main(String[] args) {
    System.out.println("Hello World");
  }
}
`,
  csharp: `using System;

namespace HelloWorld
{
  class Hello { 
    static void Main(string[] args) {
      Console.WriteLine("Hello World in C#");
    }
  }
}
`,
  php: `<?php

$name = 'Alex';
echo $name;
`,
  go: `package main

import "fmt" 

func main() {
    fmt.Println("Hello, World!")
}
`,
};

export const languages = [
  { language: "javascript", version: "18.15.0", snippet: CODE_SNIPPETS.javascript },
  { language: "typescript", version: "5.0.3", snippet: CODE_SNIPPETS.typescript },
  { language: "python", version: "3.10.0", snippet: CODE_SNIPPETS.python },
  { language: "java", version: "15.0.2", snippet: CODE_SNIPPETS.java },
  { language: "csharp", version: "6.12.0", snippet: CODE_SNIPPETS.csharp },
  { language: "php", version: "8.2.3", snippet: CODE_SNIPPETS.php },
  { language: "go", version: "", snippet: CODE_SNIPPETS.go }, // no snippet defined yet
];


const LanguageDropdown: React.FC<LanguageDropdownProps> = ({language, onLanguageChange}) => {
  return ( 
    <div className="mb-4">
      <label
        htmlFor="language-select"
        className="block text-sm font-medium text-gray-200 mb-2 p-5"
      >
        Select Programming Language:
      </label>
      <select
        id="language-select"
        value={language.toLowerCase()}
        onChange={(e) => onLanguageChange(e.target.value)}
        className="block w-full rounded-xl bg-gray-800 border border-gray-700 
                  text-gray-100 py-2 px-3 text-base shadow-md
                  focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500
                  transition duration-200 ease-in-out"
      >
        {languages.map((lang) => (
          <option
            key={lang.language}
            value={lang.language}
            className="bg-gray-800 text-gray-100"
          >
            {lang.language} (v{lang.version})
          </option>
        ))}
      </select>
    </div>
  );
}
 
export default LanguageDropdown;{}