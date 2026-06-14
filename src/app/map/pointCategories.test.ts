import { describe, it, expect } from "@jest/globals";
import { getPinCategory } from "./pointCategories";

describe("getPinCategory", () => {
  it("classifica recicláveis", () => {
    expect(getPinCategory("Materiais Recicláveis").key).toBe("recyclable");
    expect(getPinCategory("metal,isopor,papel,plastico,vidro").key).toBe("recyclable");
  });

  it("classifica eletrônicos (ignora acentos e variações)", () => {
    expect(getPinCategory("Eletroeletrônico").key).toBe("electronic");
    expect(getPinCategory("eletrônico").key).toBe("electronic");
  });

  it("classifica óleo de cozinha", () => {
    expect(getPinCategory("Óleos de Cozinha").key).toBe("oil");
  });

  it("classifica pilhas e baterias", () => {
    expect(getPinCategory("pilhas e baterias").key).toBe("battery");
  });

  it("classifica medicamentos", () => {
    expect(getPinCategory("Medicamentos").key).toBe("medication");
  });

  it("usa 'outros' para tipos não mapeados", () => {
    expect(getPinCategory("Pneu").key).toBe("other");
    expect(getPinCategory("Lampada").key).toBe("other");
  });

  it("prioriza pilhas/baterias em tipos mistos", () => {
    expect(getPinCategory("pilhas e baterias, eletronico").key).toBe("battery");
  });

  it("sempre retorna uma cor válida", () => {
    expect(getPinCategory("qualquer coisa").color).toMatch(/^#[0-9A-Fa-f]{6}$/);
  });
});
