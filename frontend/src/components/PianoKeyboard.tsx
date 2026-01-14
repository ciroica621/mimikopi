"use client";

import { usePianoItems } from "../contexts/PianoContext";
import { PianoKey } from "./PianoKey";

//TODO:音声ファイルを一時的にダウンロードして，ハンドラに再生機能を組み込む

export const PianoKeyboard = () => {
  const {
    pianoKeys,
    selectedScale,
    setSelectedScale,
    shiftScale,
    rightShiftHandler,
    leftShiftHandler,
  } = usePianoItems();

  const keyDownHandler = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const key = e.code;
    //console.log(selectedScale, shiftScale);
    if (key === "ArrowLeft") {
      if (selectedScale === shiftScale - 9) {
        //キーボード左シフト
        console.log("edgeleft");
        rightShiftHandler();
        setSelectedScale(selectedScale - 1);
      } else if (selectedScale != null) {
        console.log("left");
        setSelectedScale(selectedScale - 1);
      }
    }

    if (key === "ArrowRight") {
      if (selectedScale === shiftScale + 2) {
        console.log("edgeright");
        leftShiftHandler();
        setSelectedScale(selectedScale + 1);
      } else if (selectedScale != null) {
        console.log("right");
        setSelectedScale(selectedScale + 1);
      }
    }
    if (key === "Escape") {
      setSelectedScale(null);
    }
  };

  return (
    <div
      className="container display-flex flex-col w-fit"
      tabIndex={0}
      onKeyDown={keyDownHandler}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          gap: "0px",
          height: "65vh",
          width: "100%",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: "30px",
        }}
      >
        {pianoKeys.map((k) => (
          <PianoKey key={k.scale} keyData={k} />
        ))}
      </div>
    </div>
  );
};
