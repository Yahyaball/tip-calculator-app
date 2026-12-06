import type { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  selected?: boolean;
  onClick?: () => void;
};

export const TipButton = ({ children, selected, onClick }: ButtonProps) => {
  return (
    <button
      type="button"
      aria-pressed={selected}
      className="cursor-pointer py-1 px-2 bg-green-900 rounded-[0.3125rem] preset-3 text-gray-50 hover:text-green-900 hover:bg-green-200 ring-2 ring-transparent focus-visible:ring-green-400 outline-0 aria-pressed:bg-green-400 aria-pressed:text-green-900 transition-colors"
      onClick={onClick}
    >
      {children}
    </button>
  );
};
