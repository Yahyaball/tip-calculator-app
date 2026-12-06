type TipCardProps = {
  tipAmount: number;
  total: number;
  disabled?: boolean;
  onClick?: () => void;
};

export const TipCard = ({
  tipAmount,
  total,
  disabled,
  onClick,
}: TipCardProps) => {
  const formatCurrency = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  });

  return (
    <section className="bg-green-900 size-full flex flex-col py-3 px-4 rounded-[0.9375rem] gap-4">
      <div className="flex-1 flex flex-col gap-3">
        <div className="flex justify-between items-center">
          <span className="flex flex-col preset-5 text-white">
            Tip Amount <span className="preset-6 text-gray-400">/ person</span>
          </span>
          <span className="preset-2 md:preset-1 text-green-400">
            {formatCurrency.format(tipAmount)}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="flex flex-col preset-5 text-white">
            Total <span className="preset-6 text-gray-400">/ person</span>
          </span>
          <span className="preset-2 md:preset-1 text-green-400">
            {formatCurrency.format(total)}
          </span>
        </div>
      </div>
      <button
        type="button"
        disabled={disabled}
        className="enabled:cursor-pointer uppercase bg-green-400 py-1 px-5 rounded-[0.3125rem] text-green-900 preset-4 hover:bg-green-200 disabled:bg-green-750 disabled:text-green-800 transition-colors"
        onClick={onClick}
      >
        Reset
      </button>
    </section>
  );
};
