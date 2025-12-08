import React, { useState } from "react";
import { CharacterCounterProps, TextStats } from "../../types";
import { TextInput } from "../TextInput/TextInput";
import { StatsDisplay } from "../StatsDisplay/StatsDisplay";

const wordPerMinute = 200;

export const CharacterCounter: React.FC<CharacterCounterProps> = ({
  minWords,
  maxWords,
}) => {
  const [text, setText] = useState("");

  const [stats, setStats] = useState<TextStats>({
    characterCount: 0,
    wordCount: 0,
    readingTime: 0,
  });

  function handleTextChange(newText: string) {
    setText(newText);

    const characterCount = newText.length;

    let wordCount = 0;
    const trimmed = newText.trim();

    if (trimmed.length > 0) {
      wordCount = trimmed.split(/\s+/).length;
    }

    const readingTime = wordCount === 0 ? 0 : wordCount / wordPerMinute;

    setStats({
      characterCount,
      wordCount,
      readingTime,
    });
  }

  return (
    <div>
      <TextInput
        onTextChange={handleTextChange}
        placeholder="Start typing your content here..."
        initialValue={text}
      />

      <StatsDisplay stats={stats} />

      <div>
        Min: {minWords ?? 0} | Max: {maxWords ?? 0}
      </div>
    </div>
  );
};
