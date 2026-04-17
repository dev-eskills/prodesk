// ============================================================
// ProDash — TaskRow Component
// ============================================================
// COURSE NOTE (Section 4):
//   Edit and Delete buttons currently do nothing.
//   In Section 4 we will create a Zustand taskStore and wire:
//     Delete → useTaskStore.getState().deleteTask(task.id)
//     Edit   → useTaskStore.getState().setEditingTask(task)
// ============================================================

const STATUS_STYLES = (isLightTheme) => ({
  "In Progress": `before:bg-indigo-400 ${isLightTheme ? "bg-indigo-50 text-indigo-600" : "bg-indigo-500/10 text-indigo-400"}`,
  "Pending":     `before:bg-amber-400  ${isLightTheme ? "bg-amber-50  text-amber-700"  : "bg-amber-400/10  text-amber-400"}`,
  "Completed":   `before:bg-emerald-400 ${isLightTheme ? "bg-emerald-50 text-emerald-700" : "bg-emerald-500/10 text-emerald-400"}`,
});

const PRIORITY_DOT = {
  high: "bg-rose-400",
  mid:  "bg-amber-400",
  low:  "bg-emerald-400",
};

const IconEdit = () => (
  <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);
const IconTrash = () => (
  <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
    <path d="M10 11v6" /><path d="M14 11v6" />
    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
  </svg>
);

export default function TaskRow({ task, isLightTheme = true }) {
  const { name, meta, status, priority } = task;
  const statusStyle = STATUS_STYLES(isLightTheme)[status] ?? "";
  const dotColor = PRIORITY_DOT[priority] ?? "bg-slate-400";

  // TODO (Section 4): Replace with useTaskStore actions
  const handleEdit   = () => console.log("TODO: wire useTaskStore — setEditingTask(task)");
  const handleDelete = () => console.log("TODO: wire useTaskStore — deleteTask(task.id)");

  return (
    <tr className={`group transition-colors ${isLightTheme ? "hover:bg-slate-50" : "hover:bg-white/5"}`}>

      {/* Task name + meta */}
      <td className={`px-4 py-3.5 border-b ${isLightTheme ? "border-slate-100" : "border-white/5"}`}>
        <div className="flex items-start gap-2">
          <span className={`mt-1.5 w-2 h-2 rounded-full flex-shrink-0 ${dotColor}`} />
          <div>
            <p className={`text-sm font-semibold ${isLightTheme ? "text-slate-800" : "text-white"}`}>{name}</p>
            <p className={`text-xs mt-0.5 ${isLightTheme ? "text-slate-400" : "text-slate-500"}`}>{meta}</p>
          </div>
        </div>
      </td>

      {/* Status pill */}
      <td className={`px-4 py-3.5 border-b ${isLightTheme ? "border-slate-100" : "border-white/5"}`}>
        <span
          className={`
            inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full
            before:content-[''] before:w-1.5 before:h-1.5 before:rounded-full
            ${statusStyle}
          `}
        >
          {status}
        </span>
      </td>

      {/* Action buttons */}
      <td className={`px-4 py-3.5 border-b ${isLightTheme ? "border-slate-100" : "border-white/5"}`}>
        <div className="flex items-center gap-2">
          <button
            onClick={handleEdit}
            className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-lg border transition-all ${
              isLightTheme 
                ? "border-slate-200 text-slate-600 bg-white hover:border-indigo-300 hover:text-indigo-600 hover:bg-indigo-50" 
                : "border-slate-700 text-slate-400 bg-slate-800 hover:border-indigo-500/50 hover:text-indigo-400 hover:bg-indigo-500/10"
            }`}
          >
            <IconEdit /> Edit
          </button>
          <button
            onClick={handleDelete}
            className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-lg border transition-all ${
              isLightTheme 
                ? "border-slate-200 text-slate-500 bg-white hover:border-rose-300 hover:text-rose-400 hover:bg-rose-50" 
                : "border-slate-700 text-slate-500 bg-slate-800 hover:border-rose-500/50 hover:text-rose-400 hover:bg-rose-500/10"
            }`}
          >
            <IconTrash /> Delete
          </button>
        </div>
      </td>
    </tr>
  );
}
