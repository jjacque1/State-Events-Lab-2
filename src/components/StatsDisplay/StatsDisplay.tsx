import React from "react";
import { StatsDisplayProps } from "../../types";

export const StatsDisplay: React.FC<StatsDisplayProps> = ({ stats }) => {
  const { characterCount, wordCount, readingTime } = stats;

  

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
