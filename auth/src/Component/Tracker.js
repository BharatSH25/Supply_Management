import React, { useEffect, useRef, useState } from "react";
import "./tracker.css";

const steps = ["Demand", "Issue", "Release", "Gate-Pass", "Delivery"];

// Har step ka unique color
const stepColors = [
  { done: "#f39c12", current: "#f1c40f" }, // Demand - Orange/Yellow
  { done: "#3498db", current: "#5dade2" }, // Issue - Blue
  { done: "#9b59b6", current: "#af7ac5" }, // Release - Purple
  { done: "#e74c3c", current: "#ec7063" }, // Gate-Pass - Red
  { done: "#2ecc71", current: "#58d68d" }  // Delivery - Green
];

const DemandStatusTracker = () => {
  const [userInputValue, setUserInputValue] = useState("");
  const [progress, setProgress] = useState(-1); 
  const timerRef = useRef(null);

  const handleSearchClick = () => {
    if (!userInputValue.trim()) {
      setProgress(-1);
      return;
    }
    if (timerRef.current) clearInterval(timerRef.current);
    setProgress(0);

    let step = 0;
    timerRef.current = setInterval(() => {
      step++;
      if (step >= steps.length) {
        clearInterval(timerRef.current);
        timerRef.current = null;
        return;
      }
      setProgress(step);
    }, 2000); // 2 sec per step
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  return (
    <div className="tracker-main-layout">
      <h2 className="tracker-title">Demand Status Tracker</h2>

      <div className="tracker-input-section">
        <input
          type="text"
          placeholder="Enter your Demand ID"
          className="tracker-input"
          onChange={(e) => setUserInputValue(e.target.value)}
          value={userInputValue}
        />
        <button className="tracker-button" onClick={handleSearchClick}>
          Search
        </button>
      </div>

      <div className="tracker-progress-container">
        <div className="tracker-steps">
          {steps.map((step, i) => {
            let status = "pending";
            if (i < progress) status = "done";
            else if (i === progress) status = "current";

            return (
              <React.Fragment key={i}>
                <div className={`tracker-step ${status}`}>
                  <svg className="tracker-circle" viewBox="0 0 100 100">
                    <circle className="circle-bg" cx="50" cy="50" r="45" />
                    <circle
                      className="circle-progress"
                      cx="50"
                      cy="50"
                      r="45"
                      style={{
                        stroke:
                          status === "done"
                            ? stepColors[i].done
                            : status === "current"
                            ? stepColors[i].current
                            : "#444",
                        strokeDashoffset: status === "pending" ? 282 : 0
                      }}
                    />
                  </svg>
                  <span className="step-label">{step}</span>
                </div>

                {i < steps.length - 1 && (
                  <div
                    className={`tracker-connector ${
                      progress > i ? "tracker-connector--active" : ""
                    }`}
                    style={{
                      background:
                        progress > i ? stepColors[i].done : "#333"
                    }}
                  ></div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default DemandStatusTracker;
