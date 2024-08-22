export function truncateStringAfterWords(str: string, numWords: number) {
  const wordsArray = str.split(" ");
  if (wordsArray.length <= numWords) {
    return str;
  }
  const truncated = wordsArray.slice(0, numWords).join(" ");
  return truncated + "...";
}
