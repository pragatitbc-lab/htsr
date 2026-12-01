
const PoemSlide = ({ onNext }) => {
  const lines = [
    "I know things haven't been perfectly welded between us lately.",
    "I messed up, there was too much spatter, but I never wanted our connection to weaken.",
    "Like flux-cored wire, I hope we can withstand a little heat and fill the gaps where things went wrong.",
    "I'm really sorry Hrishikesh, please forgive me.",
    "Because some bonds are worth repairing, and ours is one I'd never want to leave unfinished."
  ];

  return (
    <div className="min-h-screen flex items-center justify-center px-5 py-12 bg-[#172536]">
      <div className="max-w-xl w-full bg-[#FFF8ED] rounded-3xl p-7 md:p-10 shadow-2xl text-center">

        <div className="text-5xl mb-5 animate-pulse">
          ⚡❤️‍🩹
        </div>

        <p className="text-xs tracking-[0.3em] text-amber-700 mb-4">
          PLEASEEEEEE READ THIS
        </p>

        <h2 className="text-3xl font-serif text-[#263445] mb-8">
          Some Bonds Are Worth Repairing.
        </h2>

        <div className="space-y-6 text-[#45515D] text-lg leading-relaxed font-serif">
          {lines.map((line, index) => (
            <p
              key={index}
              style={{ animationDelay: `${index * 1.2}s` }}
              className="animate-pulse"
            >
              {line}
            </p>
          ))}
        </div>

        <div className="my-8 border-t border-amber-200" />

        <p className="text-2xl md:text-3xl text-[#A66A55] font-serif italic">
          Can we please strike an arc again? ❤️
        </p>

        <p className="mt-6 text-xs tracking-widest text-gray-500">
          FROM SOMEONE WHO VALUES THIS FRIENDSHIP
        </p>

        <button
          onClick={onNext}
          className="mt-8 px-10 py-4 bg-[#263445] text-white rounded-full hover:bg-amber-700 transition-all"
        >
          Continue ☕
        </button>

      </div>
    </div>
  );
};

export default PoemSlide;
