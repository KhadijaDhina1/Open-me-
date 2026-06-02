import { useState } from "react";
import "./App.css";

function App() {
  const [isOpen, setIsOpen] = useState(false);

  function openCard() {
    setIsOpen(true);
  }

  return (
    <div className="page">
      {!isOpen ? (
        <button className="open-button" onClick={openCard}>
          Open Me 💌
        </button>
      ) : (
        <div className="card">
          <h1>I love you ❤️</h1>

          <div className="teddy">
            <div className="ear left-ear"></div>
            <div className="ear right-ear"></div>

            <div className="head">
              <div className="eye left-eye"></div>
              <div className="eye right-eye"></div>
              <div className="nose"></div>
              <div className="mouth"></div>
            </div>

            <div className="body">
              <div className="arm left-arm"></div>
              <div className="arm right-arm"></div>
              <div className="belly"></div>
            </div>

            <div className="leg left-leg"></div>
            <div className="leg right-leg"></div>
          </div>

          <p>You make my heart dance 🧸</p>
        </div>
      )}
    </div>
  );
}

export default App;