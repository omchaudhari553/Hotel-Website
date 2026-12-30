import { Plus, Trash2, ArrowUp, ArrowDown } from 'lucide-react';

export default function HighlightsEditor({ label = 'Highlights', items = [], onChange, placeholder = 'Enter a feature highlight...' }) {
  const updateAt = (index, val) => {
    const next = [...items];
    next[index] = val;
    onChange(next);
  };

  const removeAt = (index) => {
    onChange(items.filter((_, i) => i !== index));
  };

  const move = (index, dir) => {
    const target = index + dir;
    if (target < 0 || target >= items.length) return;
    const next = [...items];
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
  };

  const addItem = () => {
    onChange([...items, '']);
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="block text-xs font-bold uppercase text-[#64748B]">
          {label} ({items.length})
        </label>
        <button
          type="button"
          onClick={addItem}
          className="inline-flex items-center gap-1 rounded-lg border border-[#C7D2FE] bg-[#EEF2FF] px-2.5 py-1 text-[11px] font-semibold text-[#4338CA] hover:bg-[#E0E7FF] cursor-pointer"
        >
          <Plus className="h-3 w-3" /> Add Item
        </button>
      </div>

      {items.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#E2E8F0] bg-[#F8FAFC] px-3 py-3 text-center text-xs text-[#64748B]">
          No highlights yet. Click <strong>Add Item</strong> to add one.
        </div>
      ) : (
        <div className="space-y-2">
          {items.map((item, idx) => (
            <div key={idx} className="flex items-center gap-1.5">
              <span className="w-5 shrink-0 text-center text-[11px] font-bold text-[#6366F1]">
                {idx + 1}.
              </span>
              <input
                type="text"
                value={item}
                onChange={(e) => updateAt(idx, e.target.value)}
                placeholder={placeholder}
                className="flex-1 rounded-xl border border-[#E2E8F0] bg-white px-3 py-1.5 text-sm text-[#0F172A] focus:border-[#6366F1] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => move(idx, -1)}
                disabled={idx === 0}
                title="Move up"
                className="rounded-lg p-1.5 text-[#64748B] hover:bg-[#EEF2FF] disabled:opacity-30 cursor-pointer"
              >
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => move(idx, 1)}
                disabled={idx === items.length - 1}
                title="Move down"
                className="rounded-lg p-1.5 text-[#64748B] hover:bg-[#EEF2FF] disabled:opacity-30 cursor-pointer"
              >
                <ArrowDown className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => removeAt(idx)}
                title="Remove"
                className="rounded-lg p-1.5 text-red-600 hover:bg-red-50 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
