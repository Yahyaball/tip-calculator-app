type TipCardProps = {
  tipAmount: number;
  total: number;
  disabled?: boolean;
  onClick?: () => void;
};

const formatCurrency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export const TipCard = ({
  tipAmount,
  total,
  disabled,
  onClick,
}: TipCardProps) => {
  return (
    <section
      className="bg-green-900 size-full py-3 px-4 rounded-[0.9375rem] md:min-h-37.5 flex justify-center lg:h-full"
      aria-live="polite"
    >
      <div className="flex flex-col gap-4 justify-between size-full md:w-45.25 md:gap-2 md:justify-center lg:gap-16 lg:w-[20.8125rem]">
        <div className="flex flex-col gap-3">
          <div className="flex justify-between items-center">
            <span className="flex flex-col preset-5 text-white">
              Tip Amount{" "}
              <span className="preset-6 text-gray-400">/ person</span>
            </span>
            <span className="preset-2 md:preset-1 text-green-400 break-all text-end">
              {formatCurrency.format(tipAmount)}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="flex flex-col preset-5 text-white">
              Total <span className="preset-6 text-gray-400">/ person</span>
            </span>
            <span className="preset-2 md:preset-1 text-green-400 break-all text-end">
              {formatCurrency.format(total)}
            </span>
          </div>
        </div>
        <button
          type="button"
          disabled={disabled}
          className="enabled:cursor-pointer uppercase bg-green-400 py-1 px-5 rounded-[0.3125rem] text-green-900 preset-4 hover:bg-green-200 disabled:bg-green-750 disabled:text-green-800 transition-colors ring-2 ring-transparent focus-visible:ring-green-400 outline-0"
          onClick={onClick}
        >
          Reset
        </button>
      </div>
    </section>
  );
};
