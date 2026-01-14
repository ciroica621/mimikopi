import { Sawarabi_Mincho } from "next/font/google";

const sawarabiMincho = Sawarabi_Mincho({
  weight: ["400"],
  display: "swap",
});

type Props = {
  children: React.ReactNode;
};

export const BackGround = ({ children }: Props) => {
  //背景用のコンポーネント

  return (
    <div
      className={sawarabiMincho.className}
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
