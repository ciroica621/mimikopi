"use client";

import { usePianoItems, pianoKeyData } from "../contexts/PianoContext";
import englishScaleName from "@/functions/englishScaleName";
import japaneseScaleName from "@/functions/japaneseScaleName";

type Props = {
  keyData: pianoKeyData;
};

export const PianoKey = ({ keyData }: Props) => {
  const { selectedScale, setSelectedScale } = usePianoItems();
  return (
    <button
      key={keyData.scale}
      onClick={() => {
        setSelectedScale(keyData.scale);
        console.log(keyData, selectedScale);
      }}
      style={{
        display: "block",
        height: "10rem",
        width: "3rem",
        padding: "1rem",
        background: "#ef6179",
        backgroundColor: keyData.color === "black" ? "#696969" : "#FFFFFF",
        textAlign: "center",
        letterSpacing: "0.5px",
        textDecoration: "none",
        border:
          selectedScale === keyData.scale && selectedScale != null
            ? "3px solid red"
            : "2px solid #000000",
        borderRadius: "5px",
        fontSize: "10px",
        color: "black",
        whiteSpace: "nowrap",
      }}
    >
      {englishScaleName(keyData.scale)}
      <br />
      {japaneseScaleName(keyData.scale)}
    </button>
  );
};
