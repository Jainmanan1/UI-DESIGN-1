import { Plus } from "lucide-react";
import "./App.css";
function App() {
 
  const array = new Array(252).fill("+");

  return (
    <div className="max-w-2xl h-screen mx-auto p-3">
      <h1 className="italic font-medium text-2xl">hey,</h1>

      <div className="w-2xl flex flex-wrap justify-center">
        {array.map((value, i) => {
          return (
            <div key={i} className="w-8 h-8 inset-0 cursor-default text-3xl ">
              <div
                className={`text-center h-full w-full text-neutral-500 font-black hover:text-black hover:scale-115 transition-all duration-0 delay-[600ms] hover:delay-0 ease-in ${
                  i % 2 == 0 ? "text-neutral-500" : null
                }`}
              >
                <Plus size={30} strokeWidth={3} />
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap gap-2 font-bold text-2xl">
        We help founders launch their site in 2 weeks from{" "}
        <span className="text-sky-400">copy</span>,{" "}
        <span className="text-rose-600">brand</span>,{" "}
        <span className="text-green-500">tagline</span>,{" "}
        <span className="text-yellow-400">research</span>,{" "}
        <span className="text-fuchsia-500">visual</span> all done by us.
      </div>

      <h2 className="italic mt-3 text-gray-500">
        speed and building premium sites is our superpower
      </h2>

      <div className="flex w-100 justify-center gap-3">
        <button className="border-2 border-b-black rounded-lg w-30 text-black font-bold italic p-2 hover:shadow-xl">
          book a call
        </button>
        <button className="border-2 border-b-black rounded-lg w-30 p-2 italic text-white bg-black hover:shadow-xl">
          $9/mo
        </button>
      </div>
    </div>
  );
}

export default App;
