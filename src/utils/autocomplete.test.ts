import { describe, it, expect } from "@jest/globals";
import { resolveAutocompleteKey } from "./autocomplete";

describe("resolveAutocompleteKey", () => {
  it("ignora qualquer tecla quando não há sugestões", () => {
    expect(resolveAutocompleteKey("ArrowDown", -1, 0)).toEqual({ type: "none" });
    expect(resolveAutocompleteKey("Enter", 0, 0)).toEqual({ type: "none" });
  });

  it("ArrowDown avança e dá a volta no fim da lista", () => {
    expect(resolveAutocompleteKey("ArrowDown", -1, 3)).toEqual({ type: "move", index: 0 });
    expect(resolveAutocompleteKey("ArrowDown", 2, 3)).toEqual({ type: "move", index: 0 });
  });

  it("ArrowUp retrocede e dá a volta no início da lista", () => {
    expect(resolveAutocompleteKey("ArrowUp", 0, 3)).toEqual({ type: "move", index: 2 });
    expect(resolveAutocompleteKey("ArrowUp", -1, 3)).toEqual({ type: "move", index: 2 });
  });

  it("Enter seleciona o item ativo", () => {
    expect(resolveAutocompleteKey("Enter", 1, 3)).toEqual({ type: "select", index: 1 });
  });

  it("Enter sem item ativo não faz nada", () => {
    expect(resolveAutocompleteKey("Enter", -1, 3)).toEqual({ type: "none" });
  });

  it("Escape fecha a lista", () => {
    expect(resolveAutocompleteKey("Escape", 0, 3)).toEqual({ type: "close" });
  });

  it("teclas irrelevantes não fazem nada", () => {
    expect(resolveAutocompleteKey("a", 0, 3)).toEqual({ type: "none" });
  });
});
