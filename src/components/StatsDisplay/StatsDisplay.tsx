import React from "react";
import { StatsDisplayProps } from "../../types";
import './App.css'

export const StatsDisplay: React.FC<StatsDisplayProps> = ({
  stats,
  showReadingTime = true,
}) => {
    
  const { characterCount, wordCount, readingTime } = stats;

  const wholeMinutes = Math.floor(readingTime);
  const seconds = Math.floor((readingTime - wholeMinutes) * 60);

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
            <h2>{readingTime}</h2>
        </div>
    </div>
  )
};
