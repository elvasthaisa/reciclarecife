export interface ChipOption {
  value: string;
  label: string;
  color?: string;
}

interface MultiSelectChipsProps {
  label?: string;
  options: ChipOption[];
  value: string[];
  onChange: (values: string[]) => void;
  allLabel?: string;
}

export default function MultiSelectChips({
  label,
  options,
  value,
  onChange,
  allLabel = "Todos",
}: MultiSelectChipsProps) {
  const allSelected = value.length === 0;

  const toggle = (item: string) => {
    if (value.includes(item)) {
      onChange(value.filter((val) => val !== item));
    } else {
      onChange([...value, item]);
    }
  };

  return (
    <div>
      {!!label && <p className="mb-2 text-sm font-semibold text-[#1a1a1a]">{label}</p>}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => onChange([])}
          className={`cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
            allSelected ? "bg-[#2ECC71] text-white" : "bg-[#F2F2F2] text-[#4F4F4F] hover:bg-[#E8F5E9]"
          }`}
        >
          {allLabel}
        </button>
        {options.map((option) => {
          const selected = value.includes(option.value);
          return (
            <button
              key={option.value}
              onClick={() => toggle(option.value)}
              className={`flex cursor-pointer items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                selected ? "text-white" : "bg-[#F2F2F2] text-[#4F4F4F] hover:bg-[#E8F5E9]"
              }`}
              style={selected ? { backgroundColor: option.color ?? "#2ECC71" } : undefined}
            >
              {option.color && (
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: option.color }} />
              )}
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
