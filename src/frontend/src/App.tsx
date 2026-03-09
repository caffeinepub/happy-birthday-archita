import { useState } from "react";
import { LandingPage } from "./components/LandingPage";
import { RevealPage } from "./components/RevealPage";

export default function App() {
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="min-h-screen">
      {revealed ? (
        <RevealPage />
      ) : (
        <LandingPage onReveal={() => setRevealed(true)} />
      )}
    </div>
  );
}
