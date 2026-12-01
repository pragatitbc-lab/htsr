
import { useState } from "react";
import { story } from "./data/story";
import Frame from "./components/Frame";
import Question from "./components/Question";
import FinalScreen from "./components/FinalScreen";
import PoemSlide from "./components/poemslide";

function App() {
  const [current, setCurrent] = useState(0);
  const [showPoem, setShowPoem] = useState(false);
  const [showQuestion, setShowQuestion] = useState(false);
  const [showFinal, setShowFinal] = useState(false);

  const replay = () => {
    setCurrent(0);
    setShowPoem(false);
    setShowQuestion(false);
    setShowFinal(false);
  };

  return (
    <div className="min-h-screen bg-[#172536]">

      {/* Detective story slides */}
      {!showPoem && !showQuestion && !showFinal && (
        <Frame
  emoji={story[current].emoji}
  title={story[current].title}
  text={story[current].text}
  currentStep={current + 1}
  totalSteps={story.length}
          onNext={() => {
            if (current === story.length - 1) {
              setShowPoem(true);
            } else {
              setCurrent((previous) => previous + 1);
            }
          }}
        />
      )}

      {/* Personal welding poem */}
      {showPoem && !showQuestion && !showFinal && (
        <PoemSlide
          onNext={() => setShowQuestion(true)}
        />
      )}

      {/* Coffee invitation */}
{showQuestion && !showFinal && (
  <Question
    onYes={() => {
      window.open(
        "https://wa.me/917709004527?text=Pragati%2C%20mission%20accepted!%20%E2%98%95%20When%20are%20we%20going%3F",
        "_blank"
      );
      setShowFinal(true);
    }}
  />
)}

      {/* Final screen */}
      {showFinal && (
        <FinalScreen onReplay={replay} />
      )}

    </div>
  );
}

export default App;
