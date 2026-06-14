export interface DropdownOption {
  value: string;
  label: string;
}

interface DropdownProps {
  id: string;
  label: string;
  value: string;
  options: DropdownOption[];
  onChange: (value: string) => void;
  allLabel?: string;
}

export default function Dropdown({ id, label, value, options, onChange, allLabel = "Todos" }: DropdownProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-[#1a1a1a]">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-[#E0E0E0] bg-white px-4 py-2.5 text-sm text-[#1a1a1a] outline-none focus:border-[#2ECC71] md:max-w-xs cursor-pointer"
      >
        <option value="">{allLabel}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}