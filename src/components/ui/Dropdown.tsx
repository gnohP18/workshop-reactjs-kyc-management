import type { ChangeEvent, FC } from "react";

interface Option {
  label: string;
  value: string | number;
}

interface DropdownProps {
  options: Option[];
  value?: string | number;
  onChange?: (value: string | number) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
}

const Dropdown: FC<DropdownProps> = ({
  options,
  value,
  onChange,
  placeholder,
  className = "",
  disabled = false,
}) => {
  const baseClass =
    "bg-white border focus:bg-white duration-300 border-gray-300 focus:border-cyan-300 text-sm rounded-md block w-full px-3 py-2.5 shadow-xs";

  const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
    if (onChange) onChange(e.target.value);
  };

  return (
    <select
      className={`${baseClass} ${className}`}
      value={value ?? ""}
      onChange={handleChange}
      disabled={disabled}
    >
      {placeholder && (
        <option value="" disabled>
          {placeholder}
        </option>
      )}
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
};

export default Dropdown;
