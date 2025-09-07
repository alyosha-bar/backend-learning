import LanguageDropdown from "@/components/languageDropdown";

export default function Home() {

  // ToDo: Decide on a database (SQL or NoSQL) and set it up
  // ToDo: Connect API route to fetch challenges
  // ToDo: Connect search and filters to state 
  // ToDo: Separate into smaller components


  // ToDo: Implement Shadcn UI for better design

  const challenges = [
    {
      id: 1,
      title: "Design a Rate Limiter",
      difficulty: "Medium",
      topics: ["System Design", "Concurrency", "Networking"],
      languages: ["Go", "Node.js", "Python"],
    },
    {
      id: 2,
      title: "Implement an In-Memory Key-Value Store",
      difficulty: "Medium",
      topics: ["Databases", "Caching"],
      languages: ["Java", "Python"],
    },
    {
      id: 3,
      title: "Build a RESTful API for User Authentication",
      difficulty: "Easy",
      topics: ["APIs", "Authentication", "Security"],
      languages: ["Node.js", "Java", "Python"],
    },
    {
      id: 4,
      title: "Implement a Job Scheduler",
      difficulty: "Hard",
      topics: ["Concurrency", "Scheduling", "System Design"],
      languages: ["Go", "Java"],
    },
    {
      id: 5,
      title: "Design a Distributed Message Queue",
      difficulty: "Hard",
      topics: ["Distributed Systems", "Messaging", "Scalability"],
      languages: ["Go", "Java", "Rust"],
    },
  ];

  const difficultyColors: Record<string, string> = {
    Easy: "bg-green-600",
    Medium: "bg-yellow-600",
    Hard: "bg-red-600",
  };


  return (
    <main className="min-h-screen bg-gray-900 text-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-6 text-center">
        Coding Challenges
      </h1>

      {/* Search & Filters */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-center gap-4 mb-8">
        {/* Search Input */}
        <input
          type="text"
          placeholder="Search challenges..."
          className="w-full md:w-72 px-4 py-2 rounded-2xl bg-gray-800 border border-gray-700 text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Filters */}
        <select
          className="px-4 py-2 rounded-2xl bg-gray-800 border border-gray-700 text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          defaultValue=""
        >
          <option value="" disabled>
            Difficulty
          </option>
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </select>

        <select
          className="px-4 py-2  rounded-2xl bg-gray-800 border border-gray-700 text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          defaultValue=""
        >
          <option value="" disabled>
            Topic
          </option>
          <option value="arrays">Arrays</option>
          <option value="linked-lists">Linked Lists</option>
          <option value="graphs">Graphs</option>
          <option value="dp">Dynamic Programming</option>
        </select>

        <select
          className="px-4 py-2 rounded-2xl bg-gray-800 border border-gray-700 text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          defaultValue=""
        >
          <option value="" disabled>
            Language
          </option>
          <option value="javascript">JavaScript</option>
          <option value="python">Python</option>
          <option value="java">Java</option>
          <option value="cpp">C++</option>
        </select>
      </div>


      {/* Challenge List */}
      <div className="grid gap-4 max-w-3xl mx-auto">
        {challenges.map((challenge) => (
          <div
            key={challenge.id}
            className="bg-gray-800 p-4 rounded-2xl shadow hover:shadow-lg transition"
          >
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-xl font-semibold">{challenge.title}</h2>
              <span
                className={`text-xs px-2 py-1 rounded-full ${difficultyColors[challenge.difficulty]}`}
              >
                {challenge.difficulty}
              </span>
            </div>

            {/* Topics */}
            <div className="flex flex-wrap gap-2 mb-2">
              {challenge.topics.map((topic) => (
                <span
                  key={topic}
                  className="text-xs px-2 py-1 rounded-full bg-blue-700"
                >
                  {topic}
                </span>
              ))}
            </div>

            {/* Languages */}
            <div className="flex flex-wrap gap-2">
              {challenge.languages.map((lang) => (
                <span
                  key={lang}
                  className="text-xs px-2 py-1 rounded-full bg-gray-700"
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
