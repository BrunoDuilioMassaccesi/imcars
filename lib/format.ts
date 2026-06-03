export function toTitleCase(str: string): string {
  return str
    .split(" ")
    .map(word =>
      word.split("-").map(part => part.charAt(0).toUpperCase() + part.slice(1)).join("-")
    )
    .join(" ");
}
