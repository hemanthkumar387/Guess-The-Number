import React, { useState, useEffect } from "react";
import ReactDOM from "react-dom";
import "./Guess.css";

export default function GuessTheNumber() {
  const [randomNumber, setRandomNumber] = useState(null);
  const [guess, setGuess] = useState("");
  const [message, setMessage] = useState("");
  const [attempts, setAttempts] = useState(0);
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");

  // Generate random number on mount
  useEffect(() => {
    setRandomNumber(Math.floor(Math.random() * 100) + 1);
  }, []);

  const checkGuess = () => {
    const userGuess = Number(guess);

    if (!userGuess || userGuess < 1 || userGuess > 100) {
      setMessage("Please enter a number between 1 and 100.");
      return;
    }

    setAttempts((prev) => prev + 1);

    if (userGuess === randomNumber) {
      setPopupMessage(
        `You guessed the number in ${attempts + 1} attempt${
          attempts + 1 > 1 ? "s" : ""
        }!`
      );
      setShowPopup(true);
      setMessage(""); // Clear main message
      return;
    } else if (userGuess < randomNumber) {
      setMessage(`📈 Greater than ${userGuess}.`);
    } else {
      setMessage(`📉 Less than ${userGuess}.`);
    }
  };

  const resetGame = () => {
    setRandomNumber(Math.floor(Math.random() * 100) + 1);
    setGuess("");
    setMessage("");
    setAttempts(0);
    setShowPopup(false);
    setPopupMessage("");
  };

  // Popup component
  const Popup = (
    <div className="popup-overlay">
      <div className="popup">
        <h3>🎉 Congratulations!</h3>
        <p>{popupMessage}</p>
        <button onClick={resetGame}>🔄 Try Again</button>
      </div>
    </div>
  );

  return (
    <>
      <div className="container">
        <h2>Guess the Number</h2>
        <p>Enter a number between 1 and 100</p>
        <input
          type="number"
          value={guess}
          onChange={(e) => setGuess(e.target.value)}
          min="1"
          max="100"
        />
        <br />
        <button onClick={checkGuess}>Submit Guess</button>
        <div className="message">{message}</div>
      </div>

      {/* Render popup in a portal to avoid container flicker */}
      {showPopup &&
        ReactDOM.createPortal(
          Popup,
          document.getElementById("popup-root")
        )}
    </>
  );
}
