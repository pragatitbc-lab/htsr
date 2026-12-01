
const Frame = ({ emoji, title, text, onNext, currentStep, totalSteps }) => {
  return (
    <div className="relative min-h-screen flex items-center justify-center px-5 py-12 overflow-hidden bg-[#172536]">

      {/* Floating decorative emojis */}
      <div className="absolute top-12 left-8 text-4xl opacity-30 animate-bounce">
        🔍
      </div>

      <div className="absolute bottom-20 right-10 text-5xl opacity-30 animate-pulse">
        ✨
      </div>

      <div className="absolute top-1/4 right-10 text-3xl opacity-20">
        🗂️
      </div>

      {/* Main card */}
      <div className="relative max-w-2xl w-full bg-[#FFF8ED] rounded-[2rem] p-8 md:p-14 shadow-2xl text-center">

       <div className="text-sm tracking-[0.3em] text-amber-700 mb-3">CLASSIFIED CASE FILE</div>
<div className="text-xs tracking-widest text-gray-400">
  THE HRISHIKESH FILES • CASE {String(currentStep).padStart(2, "0")} OF {String(totalSteps).padStart(2, "0")}
</div>
        {/* Emoji illustration */}
        <div className="text-7xl md:text-8xl mb-8 animate-bounce">
          {emoji}
        </div>

        {/* Heading */}
        <h1 className="text-3xl md:text-5xl font-serif font-bold text-[#263445] mb-8">
          {title}
        </h1>

        {/* Story */}
        <p className="text-lg md:text-2xl leading-relaxed text-gray-700 whitespace-pre-line mb-12">
          {text}
        </p>

        {/* Next button */}
        <button
          onClick={onNext}
          className="px-10 py-4 bg-[#263445] text-[#FFF8ED] rounded-full text-lg font-semibold shadow-lg hover:bg-amber-700 hover:scale-105 transition-all duration-300"
        >
          {title.includes("Talawade MIDC") ? "Accept Mission 🚗" : "Next Clue 🔍"}
        </button>

        <div className="mt-8 text-xs tracking-widest text-gray-400">
          THE HRISHIKESH FILES • BHANDAN 002
        </div>

      </div>
    </div>
  );
};

export default Frame;
