import { describe, it, expect } from "@jest/globals";
import { filterPoints } from "./filterPoints";
import { CollectionPoint } from "@/data/points";

const sample: CollectionPoint[] = [
  { type: "Materiais Recicláveis", kind: "PEV", neighborhood: "Barro", address: "Rua A", lat: -8, lng: -34 },
  { type: "Eletroeletrônico", kind: "", neighborhood: "Boa Viagem", address: "Rua B", lat: -8, lng: -34 },
  { type: "Óleos de Cozinha", kind: "", neighborhood: "Barro", address: "Rua C", lat: -8, lng: -34 },
];

describe("filterPoints", () => {
  it("sem filtros retorna todos os pontos", () => {
    expect(filterPoints(sample, { neighborhood: null, categories: [] })).toHaveLength(3);
  });

  it("filtra por bairro", () => {
    const result = filterPoints(sample, { neighborhood: "Barro", categories: [] });
    expect(result).toHaveLength(2);
    expect(result.every((point) => point.neighborhood === "Barro")).toBe(true);
  });

  it("filtra por uma categoria de material", () => {
    const result = filterPoints(sample, { neighborhood: null, categories: ["recyclable"] });
    expect(result).toHaveLength(1);
    expect(result[0].type).toBe("Materiais Recicláveis");
  });

  it("filtra por várias categorias (OR)", () => {
    const result = filterPoints(sample, { neighborhood: null, categories: ["recyclable", "oil"] });
    expect(result).toHaveLength(2);
    expect(result.map((p) => p.type)).toEqual(["Materiais Recicláveis", "Óleos de Cozinha"]);
  });

  it("combina bairro e categorias", () => {
    const result = filterPoints(sample, { neighborhood: "Barro", categories: ["oil"] });
    expect(result).toHaveLength(1);
    expect(result[0].type).toBe("Óleos de Cozinha");
  });

  it("retorna vazio quando nada casa", () => {
    expect(filterPoints(sample, { neighborhood: "Boa Viagem", categories: ["oil"] })).toHaveLength(0);
  });
});
