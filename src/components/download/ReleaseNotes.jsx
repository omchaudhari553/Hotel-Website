export default function ReleaseNotes({ notes }) {
  return (
    <div className="space-y-4">
      {notes.map((entry) => (
        <div
          key={entry.version}
          className="rounded-[14px] border border-[#E7E5E4] bg-[#FFFFFF] p-6 shadow-xs"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E7E5E4] pb-3">
            <h3 className="text-lg font-bold text-[#1C1917] font-display">
              Version {entry.version}
            </h3>
            <span className="text-xs font-semibold text-[#78716C]">Released {entry.date}</span>
          </div>
          <ul className="mt-4 space-y-2">
            {entry.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-[#57534E]">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#10B981]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
