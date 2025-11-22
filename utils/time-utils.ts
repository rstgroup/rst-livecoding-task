// number -> "HH:mm" (e.g. 1535 => "15:35")
export function numberToTimeString(num: number) {
  const hh = Math.floor(num / 100);
  const mm = num % 100;
  return `${hh.toString().padStart(2, "0")}:${mm.toString().padStart(2, "0")}`;
}
