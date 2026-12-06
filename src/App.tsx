import Logo from "./assets/images/logo.svg?react";
import { Form } from "./components/Form";
import Dollar from "./assets/images/icon-dollar.svg?react";

const App = () => {
  return (
    <div className="bg-gray-200 min-h-dvh flex flex-col gap-[2.5625rem]">
      <footer className="pt-6.25 flex justify-center">
        <Logo aria-label="Splitter" role="image" />
      </footer>
      <main className="bg-white rounded-t-[1.5625rem] flex-1 py-4 px-3 flex flex-col gap-4">
        <Form icon={Dollar} name="bill" label="Bill" />
      </main>
    </div>
  );
};

export default App;
