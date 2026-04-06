interface ResumeResult {
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
}

export default function ResumeAnalysis({ result }: { result: ResumeResult }) {
 return (
  <div className="grid grid-cols-1 gap-5">

    {/* Strengths */}
    <div className="bg-green-200 border-2 border-black rounded-3xl p-6 shadow-[6px_6px_0px_#000]">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-9 h-9 rounded-xl bg-white border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_#000]">
          <span className="text-green-600 font-bold">✓</span>
        </div>

        <h2 className="text-base sm:text-lg font-extrabold text-black">
          Strengths 💪
        </h2>

        <span className="ml-auto text-xs font-bold bg-black border-2 border-black px-3 py-1 rounded-full shadow-[2px_2px_0px_#000]">
          {result.strengths.length}
        </span>
      </div>

      <ul className="space-y-2">
        {result.strengths.map((item, i) => (
          <li
            key={i}
            className="flex items-start gap-2 text-sm text-black bg-white border-2 border-black px-3 py-2 rounded-xl shadow-[2px_2px_0px_#000]"
          >
            <span className="font-bold text-green-600">•</span>
            {item}
          </li>
        ))}
      </ul>
    </div>

    {/* Weaknesses */}
    <div className="bg-red-200 border-2 border-black rounded-3xl p-6 shadow-[6px_6px_0px_#000]">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-9 h-9 rounded-xl bg-white border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_#000]">
          <span className="text-red-600 font-bold">!</span>
        </div>

        <h2 className="text-base sm:text-lg font-extrabold text-black">
          Weaknesses ⚠️
        </h2>

        <span className="ml-auto text-xs font-bold bg-black border-2 border-black px-3 py-1 rounded-full shadow-[2px_2px_0px_#000]">
          {result.weaknesses.length}
        </span>
      </div>

      <ul className="space-y-2">
        {result.weaknesses.map((item, i) => (
          <li
            key={i}
            className="flex items-start gap-2 text-sm text-black bg-white border-2 border-black px-3 py-2 rounded-xl shadow-[2px_2px_0px_#000]"
          >
            <span className="font-bold text-red-600">•</span>
            {item}
          </li>
        ))}
      </ul>
    </div>

    {/* Suggestions */}
    <div className="bg-blue-200 border-2 border-black rounded-3xl p-6 shadow-[6px_6px_0px_#000]">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-9 h-9 rounded-xl bg-white border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_#000]">
          <span className="text-blue-600 font-bold">💡</span>
        </div>

        <h2 className="text-base sm:text-lg font-extrabold text-black">
          Suggestions 🚀
        </h2>

        <span className="ml-auto text-xs font-bold bg-black border-2 border-black px-3 py-1 rounded-full shadow-[2px_2px_0px_#000]">
          {result.suggestions.length}
        </span>
      </div>

      <ul className="space-y-2">
        {result.suggestions.map((item, i) => (
          <li
            key={i}
            className="flex items-start gap-2 text-sm text-black bg-white border-2 border-black px-3 py-2 rounded-xl shadow-[2px_2px_0px_#000]"
          >
            <span className="font-bold text-blue-600">{i + 1}.</span>
            {item}
          </li>
        ))}
      </ul>
    </div>

  </div>
);
}