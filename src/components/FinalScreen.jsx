
import { useEffect, useState } from "react";

const FinalScreen = ({ onReplay }) => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShow(true), 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center px-5 py-12 bg-[#172536]">

      <div
        className={`max-w-2xl w-full bg-[#FFF8ED] rounded-[2rem] p-8 md:p-14 shadow-2xl text-center transition-all duration-700 ${
          show ? "opacity-100 scale-100" : "opacity-0 scale-95"
        }`}
      >

        <div className="text-7xl mb-8 animate-pulse">
          ☕🫶
        </div>

        <p className="text-xs tracking-[0.3em] text-amber-700 mb-5">
          CASE FILE 001 • FINAL 
        </p>

        <h1 className="text-3xl md:text-4xl font-serif text-[#263445] mb-8">
          Thank you for hearing me out. ❤️
        </h1>

        <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-8">
          No grand promises. No pressure.
          Just one coffee, an honest conversation
          and hopefully some better memories ahead.
        </p>

<div className="mt-6 mb-8 p-5 bg-amber-50 rounded-2xl border border-amber-200">
  <p className="text-xs tracking-[0.25em] text-amber-700 mb-3">
    A SECRET NOTE FOR HRISHIKESH
  </p>
  <p className="text-lg leading-relaxed text-[#45515D] italic font-serif">
    Hrishikesh, if you're still reading this, just know that behind all these stupid jokes, there is someone who genuinely values having you around.
  </p>
</div>

        <p className="text-xl font-serif italic text-[#A66A55] mb-10">
          Some bonds are worth repairing.
        </p>

        <p className="text-sm tracking-widest text-[#A66A55] font-semibold">
  MADE WITH A LITTLE GUILT, LOTS OF COURAGE & ❤️
</p>
<p className="mt-3 text-xs tracking-widest text-gray-500">
  — PRAGATI
</p>

        <button
          onClick={onReplay}
          className="mt-9 px-9 py-4 bg-[#263445] text-white rounded-full text-lg hover:bg-amber-700 hover:scale-105 transition-all duration-300"
        >
          Revisit the case 🔍
        </button>

      </div>
    </div>
  );
};

export default FinalScreen;
