import { BackGround } from "@/components/BackGround";
import { DownOctaveButton } from "@/components/DownOctaveButton";
import { LeftShiftButton } from "@/components/LeftShiftButton";
import { PianoKeyboard } from "@/components/PianoKeyboard";
import { RightShiftButton } from "@/components/RightShiftButton";
import { UpOctaveButton } from "@/components/UpOctaveButton";
import { ItemsProvider } from "@/contexts/PianoContext";
import React from "react";

//TODO:モダンなデザインをなんとかして作る midi読み取り機能の実装

const MainPage = () => {
  return (
    <BackGround>
      <h1 className="text-5xl text-blue-100 font-extrabold mb-8 tracking-wide drop-shadow-[0_0_20px_rgba(180,220,255,0.8)]">
        ピアノ
      </h1>
      <ItemsProvider>
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            columnGap: "50px",
            height: "65vh",
            width: "100%",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: "30px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              rowGap: "10px",
            }}
          >
            <RightShiftButton />
            <DownOctaveButton />
          </div>
          <PianoKeyboard />
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              rowGap: "10px",
            }}
          >
            <LeftShiftButton />
            <UpOctaveButton />
          </div>
        </div>
      </ItemsProvider>
    </BackGround>
  );
};

export default MainPage;
