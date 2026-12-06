import Logo from "./assets/images/logo.svg?react";
import { Form } from "./components/Form";
import Dollar from "./assets/images/icon-dollar.svg?react";
import Person from "./assets/images/icon-person.svg?react";
import { TipButton } from "./components/TipButton";
import {
  NumericFormat,
  type NumberFormatValues,
  type SourceInfo,
} from "react-number-format";
import { TipCard } from "./components/TipCard";
import { useRef, useState } from "react";

const App = () => {
  const [bill, setBill] = useState<number | undefined>(undefined);
  const [person, setPerson] = useState<number | undefined>(undefined);
  const [tip, setTip] = useState<number | undefined>(undefined);
  const [customTip, setCustomTip] = useState("");
  const [personError, setPersonError] = useState<string | undefined>(undefined);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleBlur = () => {
    if (person === 0) {
      setPersonError("Can't be zero");
    } else {
      setPersonError(undefined);
    }
  };

  const handlePersonChange = (value: number | undefined) => {
    setPerson(value);
    setPersonError(undefined);
  };

  const handleClick = (num: number) => {
    setCustomTip("");
    setTip(num);
  };

  const handleChange = (v: NumberFormatValues, sourceInfo: SourceInfo) => {
    if (!sourceInfo.event) return;
    setTip(v.floatValue);
    setCustomTip(v.formattedValue);
  };

  const totalTip = (bill ?? 0) * ((tip ?? 0) / 100);
  const tipAmount = person ? totalTip / person : 0;
  const total = person ? ((bill ?? 0) + totalTip) / person : 0;

  const handleReset = () => {
    setBill(undefined);
    setTip(undefined);
    setPerson(undefined);
    setCustomTip("");
    setPersonError(undefined);
  };

  return (
    <div className="bg-gray-200 min-h-dvh flex flex-col gap-[2.5625rem] md:items-center md:justify-center-safe md:gap-[2.55375rem] lg:gap-[5.49125rem]">
      <footer className="pt-6.25 flex justify-center md:mt-[-0.9375rem] lg:-mt-4.75">
        <h1>
          <Logo aria-label="Splitter" role="image" />
        </h1>
      </footer>
      <main className="bg-white rounded-t-[1.5625rem] max-md:flex-1 h-full flex md:w-76 md:min-h-100 py-4 px-3 md:px-10 md:py-6 md:rounded-[1.5625rem] md:shadow-[0_2rem_2.6875rem_0_#4fa6af35] lg:w-115 lg:min-h-60 md:h-auto lg:p-4">
        <form className="flex flex-col gap-4 items-center flex-1 md:gap-5 lg:flex-row">
          <div className="w-[calc(100%-1rem)] flex flex-col gap-4 md:gap-3 md:w-full lg:gap-5">
            <Form
              icon={Dollar}
              name="bill"
              label="Bill"
              onChange={setBill}
              value={bill}
            />
            <fieldset>
              <legend className="preset-5 text-gray-500 mb-1">
                Select Tip %
              </legend>
              <div className="grid grid-cols-2 grid-rows-3 gap-2 md:grid-cols-3 md:grid-rows-2">
                <TipButton
                  onClick={() => handleClick(5)}
                  selected={tip === 5 && customTip === ""}
                >
                  5%
                </TipButton>
                <TipButton
                  onClick={() => handleClick(10)}
                  selected={tip === 10 && customTip === ""}
                >
                  10%
                </TipButton>
                <TipButton
                  onClick={() => handleClick(15)}
                  selected={tip === 15 && customTip === ""}
                >
                  15%
                </TipButton>
                <TipButton
                  onClick={() => handleClick(20)}
                  selected={tip === 20 && customTip === ""}
                >
                  20%
                </TipButton>
                <TipButton
                  onClick={() => handleClick(25)}
                  selected={tip === 25 && customTip === ""}
                >
                  25%
                </TipButton>
                <NumericFormat
                  placeholder="Custom"
                  suffix="%"
                  className="py-1 px-2 bg-gray-50 placeholder:text-gray-550 rounded-[0.3125rem] preset-3 text-center ring-2 ring-transparent focus-visible:ring-green-400 outline-0"
                  onValueChange={handleChange}
                  getInputRef={inputRef}
                  value={customTip}
                  allowNegative={false}
                  aria-label="Custom tip"
                  inputMode="decimal"
                />
              </div>
            </fieldset>
            <Form
              icon={Person}
              name="number-of-people"
              label="Number of People"
              onChange={handlePersonChange}
              onBlur={handleBlur}
              error={personError}
              float={false}
              value={person}
              inputMode="numeric"
            />
          </div>
          <TipCard
            tipAmount={tipAmount}
            total={total}
            onClick={handleReset}
            disabled={!bill && !tip && !person && !personError}
          />
        </form>
      </main>
    </div>
  );
};

export default App;
