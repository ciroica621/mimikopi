"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, useRef } from "react";
import { Playwrite_ES, Playwrite_RO, Sawarabi_Mincho } from "next/font/google";
import React from "react";


const alphabetMusicalScale = (index: number) => {
  const octave = index >= 0 ? ((index / 12) | 0) + 4 : ((index / 12) | 0) + 3;
  const mod = index >= 0 ? index % 12 : (index % 12) + 12;
  const alphabet =
    mod === 0
      ? "C"
      : mod === 1
      ? "C#"
      : mod === 2
      ? "D"
      : mod === 3
      ? "D#"
      : mod === 4
      ? "E"
      : mod === 5
      ? "F"
      : mod === 6
      ? "F#"
      : mod === 7
      ? "G"
      : mod === 8
      ? "G#"
      : mod === 9
      ? "A"
      : mod === 10
      ? "A#"
      : "B";
  return alphabet + octave.toString();
};

const japaneseMusicalScale = (index: number) => {
  const octave = index >= 0 ? ((index / 12) | 0) + 4 : ((index / 12) | 0) + 3;
  const mod = index >= 0 ? index % 12 : (index % 12) + 12;
  const alphabet =
    mod === 0
      ? "ド"
      : mod === 1
      ? "ド#"
      : mod === 2
      ? "レ"
      : mod === 3
      ? "レ#"
      : mod === 4
      ? "ミ"
      : mod === 5
      ? "ファ"
      : mod === 6
      ? "ファ#"
      : mod === 7
      ? "ソ"
      : mod === 8
      ? "ソ#"
      : mod === 9
      ? "ラ"
      : mod === 10
      ? "ラ#"
      : "シ";
  return alphabet + octave.toString();
};

type BackGroundProps = {
  children: React.ReactNode;
};

const BackGround = ({ children }: BackGroundProps) => {
  //背景用のコンポーネント
  return (
    <div
      style={{
        backgroundColor: "white",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        width: "100%",
        padding: "20px",
        boxSizing: "border-box",
        zIndex: 0,
      }}
    >
      {children}
    </div>
  );
};

const roleImageURL = (role: string) => {
  if (role === "wolf") return "url('next.svg')";
  else if (role === "metaViewer") return "url('noonresult.png')";
  else if (role === "villager") return "url('noonresult.png')";
  else return " ";
};

const RightShiftButton = (onClick: Function) => {};

const MainPage = () => {
  const router = useRouter();

  const [winner] = useState<string>("wolf");

  const [selectedKey, setSelectedKey] = useState<keyboardKeyObj>({
    color: "undefined",
    index: 0,
  });

  const [keyboardArray, setKeyboardArray] = useState([
    { color: "white", index: 0 },
    { color: "black", index: 1 },
    { color: "white", index: 2 },
    { color: "black", index: 3 },
    { color: "white", index: 4 },
    { color: "white", index: 5 },
    { color: "black", index: 6 },
    { color: "white", index: 7 },
    { color: "black", index: 8 },
    { color: "white", index: 9 },
    { color: "black", index: 10 },
    { color: "white", index: 11 },
  ]);

  const [shifted, setShifted] = useState(0);

  const isFirstRender = useRef(true);
  /*
  useEffect(() => {
    if (isFirstRender.current) {
      return;
    }
  }, [shifted]);*/

  //console.log(keyboardArray);

  const rightShift = () => {
    console.log(shifted, "s");
    console.log(keyboardArray, "ka");
    return keyboardArray.map((value, index) => {
      return index === 0
        ? {
            color: keyboardArray[keyboardArray.length - 1].color,
            index: index + shifted - 1,
          }
        : {
            color: keyboardArray[index - 1].color,
            index: index + shifted - 1,
          };
    });
  };

  const leftShift = () => {
    return keyboardArray.map((value, index) => {
      return index === keyboardArray.length - 1
        ? {
            color: keyboardArray[0].color,
            index: index + shifted + 1,
          }
        : {
            color: keyboardArray[index + 1].color,
            index: index + shifted + 1,
          };
    });
  };

  const keyDownHandler = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const key = e.code;
    console.log(selectedKey.index, shifted, "e");
    if (key === "ArrowLeft") {
      if (selectedKey.index === shifted) {
        console.log(rightShift(), "r");
        setKeyboardArray(() => rightShift());
        setShifted(shifted - 1);
        setSelectedKey({
          color: keyboardArray[keyboardArray.length - 1].color,
          index: selectedKey.index - 1,
        });
      } else {
        setSelectedKey(keyboardArray[selectedKey.index - shifted - 1]);
      }
    }

    if (key === "ArrowRight") {
      if (selectedKey.index === shifted + 11) {
        setKeyboardArray(() => leftShift());
        setShifted(shifted + 1);
        setSelectedKey({
          color: keyboardArray[0].color,
          index: selectedKey.index + 1,
        });
        console.log(selectedKey.index, "!f");
      } else {
        setSelectedKey(keyboardArray[selectedKey.index - shifted + 1]);
        console.log(selectedKey.index, "!f");
      }
    }
    if (key === "Escape") {
      setSelectedKey({ color: "undefined", index: 0 });
    }
  };

  const KeyboardKey = ({ keyData }: KeyboardKeyProps) => {
    console.log(selectedKey, keyData, "a");
    return (
      <button
        key={keyData.index}
        onClick={() => setSelectedKey(keyData)}
        style={{
          display: "block",
          height: "10rem",
          width: "3rem",
          padding: "1rem", //半袖セーラー服半袖セーラー服の乗り越えて半袖セーラー服
          background: "#ef6179",
          // keyData.colorにアクセス
          backgroundColor: keyData.color === "black" ? "#696969" : "#FFFFFF",
          textAlign: "center",
          letterSpacing: "0.5px",
          textDecoration: "none",
          border:
            selectedKey.index === keyData.index &&
            selectedKey.color != "undefined"
              ? "3px solid red"
              : "2px solid #000000",
          borderRadius: "5px",
          fontSize: "10px",
          color: "black",
          whiteSpace: "nowrap",
        }}
      >
        {alphabetMusicalScale(keyData.index)}
        <br />
        {japaneseMusicalScale(keyData.index)}
      </button>
    );
  };

  type keyboardKeyObj = {
    color: string;
    index: number;
  };

  // プロパティ名を`keyData`に変更
  type KeyboardKeyProps = {
    keyData: keyboardKeyObj;
  };

  // ParentComponent.tsx (Keyboard)
  type KeyboardProps = {
    keyboardArray: Array<keyboardKeyObj>;
  };

  const Keyboard = ({ keyboardArray }: KeyboardProps) => {
    // gap変数を定義
    console.log(keyboardArray, "b");
    return (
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
        {keyboardArray.map((k) => (
          <KeyboardKey key={k.index} keyData={k} />
        ))}
      </div>
    );
  };
  console.log(selectedKey);
  console.log(keyboardArray);

  return (
    <div className="container" tabIndex={0} onKeyDown={keyDownHandler}>
      <BackGround>
        <h1 className="text-5xl text-blue-100 font-extrabold mb-8 tracking-wide drop-shadow-[0_0_20px_rgba(180,220,255,0.8)]">
          耳コピサイト
        </h1>
        <Keyboard keyboardArray={keyboardArray} />
        <button
          onClick={() => {}}
          className="bg-white text-black px-6 py-2 rounded shadow"
        >
          答えを表示
        </button>
        <button
          onClick={() => {}}
          className="bg-white text-black px-6 py-2 rounded shadow"
        >
          次へ
        </button>
        <button
          onClick={() => {}}
          className="bg-white text-black px-6 py-2 rounded shadow"
        >
          もう一度再生
        </button>
      </BackGround>
    </div>
  );
};

export default MainPage;
