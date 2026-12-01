
const PoemSlide = () => {
  const lines = [
    "I know things haven't been perfectly welded between us lately.",
    "Maybe I messed up, maybe there was too much spatter, but I never wanted our connection to weaken.",
    "Like flux-cored wire, I hope we can withstand a little heat and fill the gaps where things went wrong.",
    "I'm sorry for my part in the mess.",
    "Because some bonds are worth repairing, and ours is one I'd never want to leave unfinished."
  ];

  return (
    <div className="min-h-screen flex items-center justify-center px-5 py-12 bg-[#172536]">
      <div className="max-w-xl w-full bg-[#FFF8ED] rounded-3xl p-7 md:p-10 shadow-2xl text-center">

        <div className="text-4xl mb-5">⚡❤️‍🩹</div>

        <p className="text-xs tracking-[0.3em] text-amber-700 mb-4">
          A PERSONAL LETTER
        </p>

        <h2 className="text-3xl font-serif text-[#263445] mb-8">
          Some Bonds Are Worth Repairing.
        </h2>

        <div className="space-y-6 text-[#45515D] text-lg leading-relaxed font-serif">
          {lines.map((line, index) => (
            <p
              key={index}
              className="animate-[fadeIn_1s_ease_forwards]"
              style={{ animationDelay: `${index * 1.2}s` }}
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

      </div>
    </div>
  );
};

export default PoemSlide;
