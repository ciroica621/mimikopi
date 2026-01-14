"use client";

import { usePianoItems } from "../contexts/PianoContext";

export const RightShiftButton = () => {
  const { selectedScale, setSelectedScale, rightShiftHandler } =
    usePianoItems();
  return (
    <button
      onClick={() => {
        rightShiftHandler();
        if (selectedScale != null) {
          setSelectedScale(selectedScale - 1);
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
      {"<"}
    </button>
  );
};
