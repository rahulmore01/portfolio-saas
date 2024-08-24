import React from "react";

interface StyledWordProps {
  text: string;
  startIndex: number; // 0-based index of the first word to style
  endIndex: number; // 0-based index of the last word to style
  style: string; // Tailwind CSS class for styling
}

const StyledWord: React.FC<StyledWordProps> = ({
  text,
  startIndex,
  endIndex,
  style,
}) => {
  const words = text.split(" ");

  return (
    <p>
      {words.map((word, index) => (
        <React.Fragment key={index}>
          {index >= startIndex && index <= endIndex ? (
            <span className={style}>{word}</span>
          ) : (
            word
          )}
          {index < words.length - 1 && " "}
        </React.Fragment>
      ))}
    </p>
  );
};

export default StyledWord;
