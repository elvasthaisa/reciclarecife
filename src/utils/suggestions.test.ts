import { describe, it, expect } from "@jest/globals";
import { getSuggestions } from "./suggestions";

describe("getSuggestions", () => {
  it("retorna lista vazia para termo vazio", () => {
    expect(getSuggestions("")).toEqual([]);
    expect(getSuggestions("   ")).toEqual([]);
  });

  it("sugere por nome, ignorando acentos e caixa", () => {
    const labels = getSuggestions("vidro").map(s => s.label);
    expect(labels).toContain("Vidro");
  });

  it("sugere por sinônimo", () => {
    const labels = getSuggestions("pet").map(s => s.label);
    expect(labels).toContain("Plástico");
  });

  it("sugere por exemplo", () => {
    const labels = getSuggestions("celular").map(s => s.label);
    expect(labels).toContain("Eletrônico");
  });

  it("respeita o limite de sugestões", () => {
    expect(getSuggestions("a", 3).length).toBeLessThanOrEqual(3);
  });

  it("retorna chaves encontráveis e únicas", () => {
    const suggestions = getSuggestions("a");
    const keys = suggestions.map(s => s.key);
    expect(new Set(keys).size).toBe(keys.length);
  });
});
