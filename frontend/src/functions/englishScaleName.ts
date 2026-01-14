export default function englishScaleName(scale: number) {
  const octave =
    scale + 9 >= 0
      ? (((scale + 9) / 12) | 0) + 4
      : (((scale + 9) / 12) | 0) + 3;
  const mod = scale + 9 >= 0 ? (scale + 9) % 12 : ((scale + 9) % 12) + 12;
  const letter =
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
  return letter + octave.toString();
}
