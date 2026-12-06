import Logo from "./assets/images/logo.svg?react";
import { Form } from "./components/Form";
import Dollar from "./assets/images/icon-dollar.svg?react";
import Person from "./assets/images/icon-person.svg?react";
import { TipButton } from "./components/TipButton";
import { NumericFormat } from "react-number-format";
import { TipCard } from "./components/TipCard";

const App = () => {
  return (
    <div className="bg-gray-200 min-h-dvh flex flex-col gap-[2.5625rem]">
      <footer className="pt-6.25 flex justify-center">
        <Logo aria-label="Splitter" role="image" />
      </footer>
      <main className="bg-white rounded-t-[1.5625rem] flex-1 h-full flex">
        <form className="py-4 px-3 flex flex-col gap-4 items-center flex-1">
          <div className="w-[calc(100%-1rem)] flex flex-col gap-4">
            <Form icon={Dollar} name="bill" label="Bill" />
            <fieldset>
              <legend className="preset-5 text-gray-500 mb-1">
                Select Tip %
              </legend>
              <div className="grid grid-cols-2 grid-rows-3 gap-2">
                <TipButton>5%</TipButton>
                <TipButton>10%</TipButton>
                <TipButton>15%</TipButton>
                <TipButton>20%</TipButton>
                <TipButton>25%</TipButton>
                <NumericFormat
                  placeholder="Custom"
                  suffix="%"
                  className="py-1 px-2 bg-gray-50 placeholder:text-gray-550 rounded-[0.3125rem] preset-3 text-center "
                />
              </div>
            </fieldset>
            <Form
              icon={Person}
              name="number-of-people"
              label="Number of People"
            />
          </div>
          <TipCard tipAmount={0} total={0} />
        </form>
      </main>
    </div>
  );
};

export default App;
