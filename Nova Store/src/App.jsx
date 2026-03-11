import Navbar from "./components/navbar/navbar";
import Footer from "./components/footer/Footer";
import { useState, useRef, useEffect } from "react";
import "./App.css";

function App() {

  const [time, setTime] = useState(0);
  const [targetTime, setTargetTime] = useState("");

  const intervalRef = useRef(null);
  const inputRef = useRef(null);

  // Focus input when page loads
  useEffect(() => {
    inputRef.current.focus();
  }, []);

  // Timer logic
  const startTimer = () => {

    if (!targetTime) {
      alert("Please enter target time in HH:MM:SS format");
      return;
    }

    const targetSeconds = convertToSeconds(targetTime);

    if (intervalRef.current === null) {
      intervalRef.current = setInterval(() => {

        setTime((prev) => {

          if (prev + 1 >= targetSeconds) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;

            alert("🎉 Great Job! Target time completed successfully!");

            return targetSeconds;
          }

          return prev + 1;
        });

      }, 1000);
    }
  };

  const stopTimer = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  };

  const resetTimer = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
    setTime(0);
  };

  // Convert HH:MM:SS to seconds
  const convertToSeconds = (timeString) => {

    const parts = timeString.split(":");

    if (parts.length !== 3) return 0;

    const hours = parseInt(parts[0]) || 0;
    const minutes = parseInt(parts[1]) || 0;
    const seconds = parseInt(parts[2]) || 0;

    return hours * 3600 + minutes * 60 + seconds;
  };

  // Format seconds to HH:MM:SS
  const formatTime = (time) => {

    const hours = Math.floor(time / 3600);
    const minutes = Math.floor((time % 3600) / 60);
    const seconds = time % 60;

    return (
      String(hours).padStart(2, "0") + " : " +
      String(minutes).padStart(2, "0") + " : " +
      String(seconds).padStart(2, "0")
    );
  };

  return (
    <div className="app-layout">

      <Navbar />

      <main className="main-content">

        <div className="container">

          <h1 className="title">Stopwatch</h1>

          {/* Target Time Input */}
          <input
            ref={inputRef}
            type="text"
            placeholder="Enter time (HH:MM:SS)"
            value={targetTime}
            onChange={(e) => setTargetTime(e.target.value)}
            className="time-input"
          />

          {/* Timer Display */}
          <div className="timer">
            {formatTime(time)}
          </div>

          {/* Buttons */}
          <div className="buttons">
            <button className="start" onClick={startTimer}>Start</button>
            <button className="stop" onClick={stopTimer}>Stop</button>
            <button className="reset" onClick={resetTimer}>Reset</button>
          </div>

        </div>

      </main>

      <Footer />

    </div>
  );
}

export default App;