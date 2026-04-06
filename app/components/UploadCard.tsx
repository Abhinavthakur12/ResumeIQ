interface Props {
  file: File | null;
  loading: boolean;
  onFileChange: (file: File | null) => void;
  onSubmit: () => void;
  buttonLabel?: string;
  children?: React.ReactNode;
}

export default function UploadCard({
  file,
  loading,
  onFileChange,
  onSubmit,
  buttonLabel = "Analyze Resume",
  children,
}: Props) {
  return (
    <div className="bg-[#fef6ff] rounded-3xl p-6 sm:p-8 space-y-5 shadow-[8px_8px_0px_#000] border-2 border-black">

      {/* Upload Zone */}
      <label className="flex flex-col items-center justify-center border-2 border-black rounded-2xl p-8 sm:p-10 cursor-pointer bg-white hover:-translate-y-1 hover:shadow-[4px_4px_0px_#000] transition-all">
        <input
          type="file"
          accept="application/pdf"
          className="hidden"
          onChange={(e) => onFileChange(e.target.files?.[0] || null)}
        />
        <svg className="w-10 h-10 text-purple-500 mb-3 sm:w-10 sm:h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
            d="M12 16v-8m0 0l-3 3m3-3l3 3M6 20h12a2 2 0 002-2V8l-6-6H6a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
        <p className="text-base font-bold text-gray-800 text-center">
  Upload Your Resume 🚀
</p>
<p className="text-xs text-gray-500 mt-1">
  PDF only
</p>
      </label>

      {/* File Name */}
      {file && (
        <div className="flex items-center gap-2 text-sm text-black bg-yellow-200 px-4 py-2 rounded-xl border-2 border-black shadow-[3px_3px_0px_#000]">
          <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          <span className="truncate">{file.name}</span>
        </div>
      )}

      {/* Extra content (e.g. role input) */}
      {children}

      {/* Button */}
      <button
  onClick={onSubmit}
  disabled={loading || !file}
  className="w-full bg-purple-500 text-white py-3 rounded-2xl text-base font-bold border-2 border-black shadow-[4px_4px_0px_#000] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all disabled:opacity-40 disabled:cursor-not-allowed"
>
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
            </svg>
            Analyzing your resume... 🤖
          </span>
        ) : buttonLabel}
      </button>

    </div>
  );
}