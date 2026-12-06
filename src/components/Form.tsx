import { NumericFormat } from "react-number-format";
import type { SvgComponent } from "../types";
import { useRef } from "react";

interface FormProps {
  label: string;
  icon: SvgComponent;
  name: string;
  error?: string;
}

export const Form = ({ label, icon: Icon, name, error }: FormProps) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleImageClick = () => {
    inputRef.current?.focus();
  };

  return (
    <div className="flex flex-col gap-1">
      <label
        htmlFor={name}
        className="preset-5 text-gray-500 flex justify-between"
      >
        {label}
        {error ? (
          <span className="text-orange-400" id={`${name}-error`}>
            {error}
          </span>
        ) : undefined}
      </label>
      <div
        className="flex items-center bg-gray-50 rounded-[0.3125rem] gap-1 py-0.75 px-[1.0625rem] md:py-1 md:px-2 cursor-text ring-2 ring-inset ring-transparent hover:ring-green-400 has-focus-visible:ring-green-400 transition-shadow has-aria-invalid:ring-orange-400"
        onClick={handleImageClick}
      >
        <Icon />
        <NumericFormat
          getInputRef={inputRef}
          id={name}
          name={name}
          aria-describedby={`${name}-error`}
          aria-invalid={Boolean(error)}
          className="w-full text-end preset-3 text-green-900 placeholder:text-green-900/35 outline-0"
          placeholder="0"
        />
      </div>
    </div>
  );
};
