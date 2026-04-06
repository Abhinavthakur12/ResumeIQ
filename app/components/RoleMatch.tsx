interface RoleResult {
  roleMatch: number;
  verdict: string;
  ats_score:number;
  ats_feedback:string;
  presentSkills: string[];
  missingSkills: string[];
  roadmap: string[];
}

export default function RoleMatch({ result, role }: { result: RoleResult; role: string }) {
  const getColors = (score: number) => {
    if (score >= 75) return { bar: "bg-green-500", text: "text-green-700", border: "border-green-200" };
    if (score >= 50) return { bar: "bg-yellow-400", text: "text-yellow-700", border: "border-yellow-200" };
    return { bar: "bg-red-400", text: "text-red-700", border: "border-red-200" };
  };

  const colors = getColors(result.roleMatch);

  return (
  <div className="grid grid-cols-1 gap-5">

    {/* Role Score */}
    <div className="bg-yellow-200 border-2 border-black rounded-3xl p-6 shadow-[6px_6px_0px_#000]">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h2 className="text-lg font-extrabold text-black">
            Role Match 🎯
          </h2>
          <p className="text-xs text-black/60">for {role}</p>
        </div>
        <span className="text-4xl font-extrabold text-black">
          {result.roleMatch}%
        </span>
      </div>

      <div className="w-full bg-white border-2 border-black rounded-full h-3 mb-3">
        <div
          className="bg-black h-3 rounded-full"
          style={{ width: `${result.roleMatch}%` }}
        />
      </div>

      <p className="text-sm font-bold text-black">
        {result.verdict}
      </p>
    </div>

    {/* ATS Score */}
    <div className="bg-purple-200 border-2 border-black rounded-3xl p-6 shadow-[6px_6px_0px_#000]">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-lg font-extrabold text-black">
          ATS Score 🤖
        </h2>
        <span className="text-4xl font-extrabold text-black">
          {result.ats_score}
        </span>
      </div>

      <div className="w-full bg-white border-2 border-black rounded-full h-3 mb-3">
        <div
          className="bg-black h-3 rounded-full"
          style={{ width: `${result.ats_score}` }}
        />
      </div>

      <p className="text-sm text-black font-medium">
        {result.ats_feedback}
      </p>
    </div>

    {/* Present Skills */}
    <div className="bg-green-200 border-2 border-black rounded-3xl p-6 shadow-[6px_6px_0px_#000]">
      <div className="flex items-center mb-4">
        <h2 className="text-lg font-extrabold text-black">
          Skills You Have ✅
        </h2>
        <span className="ml-auto text-xs font-bold bg-black border-2 border-black px-3 py-1 rounded-full shadow-[2px_2px_0px_#000]">
          {result.presentSkills.length}
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {result.presentSkills.map((skill, i) => (
          <span
            key={i}
            className="text-sm bg-white text-black px-3 py-1 rounded-xl border-2 border-black shadow-[2px_2px_0px_#000]"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>

    {/* Missing Skills */}
    <div className="bg-red-200 border-2 border-black rounded-3xl p-6 shadow-[6px_6px_0px_#000]">
      <div className="flex items-center mb-4">
        <h2 className="text-lg font-extrabold text-black">
          Missing Skills ❌
        </h2>
        <span className="ml-auto text-xs font-bold bg-black border-2 border-black px-3 py-1 rounded-full shadow-[2px_2px_0px_#000]">
          {result.missingSkills.length}
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {result.missingSkills.map((skill, i) => (
          <span
            key={i}
            className="text-sm bg-white text-black px-3 py-1 rounded-xl border-2 border-black shadow-[2px_2px_0px_#000]"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>

    {/* Roadmap */}
    <div className="bg-blue-200 border-2 border-black rounded-3xl p-6 shadow-[6px_6px_0px_#000]">
      <div className="flex items-center mb-4">
        <h2 className="text-lg font-extrabold text-black">
          Roadmap 🚀
        </h2>
        <span className="ml-auto text-xs font-bold bg-black border-2 border-black px-3 py-1 rounded-full shadow-[2px_2px_0px_#000]">
          {result.roadmap.length}
        </span>
      </div>

      <ol className="space-y-2">
        {result.roadmap.map((step, i) => (
          <li
            key={i}
            className="flex items-start gap-3 bg-white border-2 border-black px-3 py-2 rounded-xl shadow-[2px_2px_0px_#000] text-sm text-black"
          >
            <span className="font-bold text-blue-600">
              {i + 1}.
            </span>
            {step}
          </li>
        ))}
      </ol>
    </div>

  </div>
);
}