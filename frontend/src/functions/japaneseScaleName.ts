export default function japaneseScaleName(scale: number) {
  const octave =
    scale + 9 >= 0
      ? (((scale + 9) / 12) | 0) + 4
      : (((scale + 9) / 12) | 0) + 3;
  const mod = scale + 9 >= 0 ? (scale + 9) % 12 : ((scale + 9) % 12) + 12;
  const letter =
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
  return letter + octave.toString();
}
