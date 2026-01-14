"use client";

import { ReactJsxRuntime } from "next/dist/server/route-modules/app-page/vendored/rsc/entrypoints";
import { createContext, useState, useContext, ReactNode } from "react";

type ItemsContextType = {
  selectedScale: number | null;
  setSelectedScale: Function;
  pianoKeys: Array<pianoKeyData>;
  rightShiftHandler: Function;
  leftShiftHandler: Function;
  upOctaveHandler: Function;
  downOctaveHandler: Function;
  shiftScale: number;
};

const ItemsContext = createContext<ItemsContextType | undefined>(undefined);

type ItemsProviderProps = {
  children: ReactNode;
};

export type pianoKeyData = {
  color: string;
  scale: number;
};

export const ItemsProvider = ({ children }: ItemsProviderProps) => {
  const [selectedScale, setSelectedScale] = useState<number | null>(null);
  const [pianoKeys, setPianoKeys] = useState<Array<pianoKeyData>>([
    { color: "white", scale: -9 },
    { color: "black", scale: -8 },
    { color: "white", scale: -7 },
    { color: "black", scale: -6 },
    { color: "white", scale: -5 },
    { color: "white", scale: -4 },
    { color: "black", scale: -3 },
    { color: "white", scale: -2 },
    { color: "black", scale: -1 },
    { color: "white", scale: 0 },
    { color: "black", scale: 1 },
    { color: "white", scale: 2 },
  ]);

  //TODO:scaleのsetterが変域を超えないようにする

  const maxScale = 51;

  const minScale = -57;

  const [shiftScale, setShiftScale] = useState(0);

  const rightShiftHandler = () => {
    if (shiftScale === maxScale - 3 && selectedScale === maxScale) {
      return;
    }
    setPianoKeys(
      pianoKeys.map((_, index) => {
        return index === 0
          ? {
              color: pianoKeys[pianoKeys.length - 1].color,
              scale: index - 9 + shiftScale - 1,
            }
          : {
              color: pianoKeys[index - 1].color,
              scale: index - 9 + shiftScale - 1,
            };
      })
    );
    setShiftScale(shiftScale - 1);
  };

  const leftShiftHandler = () => {
    if (shiftScale === minScale + 9 && selectedScale === maxScale) {
      return;
    }
    setPianoKeys(
      pianoKeys.map((_, index) => {
        return index === pianoKeys.length - 1
          ? {
              color: pianoKeys[0].color,
              scale: index - 9 + shiftScale + 1,
            }
          : {
              color: pianoKeys[index + 1].color,
              scale: index - 9 + shiftScale + 1,
            };
      })
    );
    setShiftScale(shiftScale + 1);
  };

  const upOctaveHandler = () => {
    setPianoKeys(
      pianoKeys.map((value, index) => {
        return {
          ...value,
          scale: index - 9 + shiftScale + 12,
        };
      })
    );
    setShiftScale(shiftScale + 12);
  };

  const downOctaveHandler = () => {
    setPianoKeys(
      pianoKeys.map((value, index) => {
        return {
          ...value,
          scale: index - 9 + shiftScale - 12,
        };
      })
    );
    setShiftScale(shiftScale - 12);
  };

  return (
    <ItemsContext.Provider
      value={{
        selectedScale,
        setSelectedScale,
        pianoKeys,
        rightShiftHandler,
        leftShiftHandler,
        upOctaveHandler,
        downOctaveHandler,
        shiftScale,
      }}
    >
      {children}
    </ItemsContext.Provider>
  );
};

export const usePianoItems = () => {
  const context = useContext(ItemsContext);
  if (context === undefined) {
    throw new Error("useItems must be used within an ItemsProvider");
  }
  return context;
};
