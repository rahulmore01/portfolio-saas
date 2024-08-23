export function formatNumber(value: number): string {
  if (value >= 1000) {
    return (value / 1000).toFixed(value % 1000 !== 0 ? 1 : 0) + "k";
  }
  return value.toString();
}
