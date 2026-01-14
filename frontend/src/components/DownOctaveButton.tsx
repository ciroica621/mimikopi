"use client";

import { usePianoItems } from "../contexts/PianoContext";

export const DownOctaveButton = () => {
  const { selectedScale, setSelectedScale, downOctaveHandler } =
    usePianoItems();
  return (
    <button
      onClick={() => {
        downOctaveHandler();
        if (selectedScale != null) {
          setSelectedScale(selectedScale - 12);
        }
      }}
      style={{
        display: "block",
        height: "3rem",
        width: "3rem",
        padding: "1rem",
        background: "#ef6179",
        textAlign: "center",
        letterSpacing: "0.5px",
        textDecoration: "none",
        borderRadius: "5px",
        fontSize: "10px",
        color: "black",
        whiteSpace: "nowrap",
      }}
    >
      {"<<"}
    </button>
  );
};
