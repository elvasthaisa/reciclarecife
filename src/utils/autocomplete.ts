export type AutocompleteAction =
  | { type: "move"; index: number }
  | { type: "select"; index: number }
  | { type: "close" }
  | { type: "none" };

export function resolveAutocompleteKey(
  key: string,
  activeIndex: number,
  count: number
): AutocompleteAction {
  if (count === 0) return { type: "none" };

  switch (key) {
    case "ArrowDown":
      return { type: "move", index: (activeIndex + 1) % count };
    case "ArrowUp":
      return { type: "move", index: activeIndex <= 0 ? count - 1 : activeIndex - 1 };
    case "Enter":
      return activeIndex >= 0 ? { type: "select", index: activeIndex } : { type: "none" };
    case "Escape":
      return { type: "close" };
    default:
      return { type: "none" };
  }
}
