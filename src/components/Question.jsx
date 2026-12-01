
import { useState } from "react";

const Question = ({ onYes }) => {
  const [message, setMessage] = useState("");

  return (
    <div className="min-h-screen flex items-center justify-center px-5 py-12 bg-[#172536]">

      <div className="max-w-xl w-full bg-[#FFF8ED] rounded-[2rem] p-8 md:p-12 shadow-2xl text-center">

        <div className="text-6xl mb-7">
          ☕🕵️
        </div>

        <p className="text-xs tracking-[0.3em] text-amber-700 mb-5">
          FINAL CASE FILE
        </p>

        <h2 className="text-3xl md:text-4xl font-serif text-[#263445] mb-7">
          One Last Question, Hrishikesh.
        </h2>

        <p className="text-lg text-gray-600 leading-relaxed mb-10">
          I don't expect everything to become normal
          overnight. But I would genuinely love to
          sit down, listen to you and talk things out.
        </p>

        <h3 className="text-2xl font-semibold text-[#263445] mb-8">
          Can I invite you for coffee? ❤️
        </h3>

        <div className="flex flex-col gap-4">

          <button
            onClick={onYes}
            className="w-full px-6 py-4 bg-[#263445] text-white rounded-full text-lg font-medium hover:bg-amber-700 hover:scale-105 transition-all duration-300"
          >
            Let's get that coffee, without sugar ☕
          </button>

          <button
            onClick={() => setMessage(
              "That's completely okay. Take your time. I genuinely hope you know that I'm sorry, and I respect how you feel. ❤️"
            )}
            className="w-full px-6 py-4 border-2 border-[#D8B978] text-[#263445] rounded-full text-lg hover:bg-amber-50 transition-all duration-300"
          >
            I need some time ❤️‍🩹
          </button>

        </div>

        {message && (
          <div className="mt-8 p-5 bg-amber-50 rounded-2xl">
            <p className="text-gray-600 leading-relaxed italic">
              {message}
            </p>
          </div>
        )}

        <p className="mt-9 text-xs tracking-widest text-gray-400">
          NO PRESSURE. JUST AN HONEST CONVERSATION.
        </p>

      </div>
    </div>
  );
};

export default Question;
