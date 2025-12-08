import React from "react";
import { StatsDisplayProps } from "../../types";

export const StatsDisplay: React.FC<StatsDisplayProps> = ({ stats }) => {
  const { characterCount, wordCount, readingTime } = stats;

  const totalMinutes = Math.floor(readingTime);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  const formattedTime = hours + ":" + minutes.toString().padStart(2, "0");

  return (
    <div>
      <div className="statsHeaders">
        <h3>Characters</h3>
        <h3>Words</h3>
        <h3>Reading Time</h3>
      </div>
      <div className="stats">
        <h2>{characterCount}</h2>
        <h2>{wordCount}</h2>
        <h2>{formattedTime}</h2>
      </div>
    </div>
  );
};
