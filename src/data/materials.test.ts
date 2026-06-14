import { describe, it, expect } from "@jest/globals";
import { normalize, findMaterial, getMaterialColor, listMaterials, materials } from "./materials";

describe("normalize", () => {
  it("converte para minúsculas", () => {
    expect(normalize("PLÁSTICO")).toBe("plastico");
  });

  it("remove acentos", () => {
    expect(normalize("óleo")).toBe("oleo");
    expect(normalize("papelão")).toBe("papelao");
    expect(normalize("LÂMPADA")).toBe("lampada");
  });

  it("colapsa espaços e remove espaços nas pontas", () => {
    expect(normalize("  garrafa   pet  ")).toBe("garrafa pet");
  });

  it("retorna string vazia para entrada só com espaços", () => {
    expect(normalize("   ")).toBe("");
  });
});

describe("findMaterial", () => {
  it("encontra por chave exata", () => {
    expect(findMaterial("plastico")?.name).toBe("Plástico");
    expect(findMaterial("vidro")?.name).toBe("Vidro");
  });

  it("é insensível a acentos e caixa", () => {
    expect(findMaterial("óleo")?.name).toBe("Óleo de Cozinha");
    expect(findMaterial("PLÁSTICO")?.name).toBe("Plástico");
    expect(findMaterial("LÂMPADA")?.name).toBe("Lâmpadas");
  });

  it("encontra os materiais dedicados adicionados", () => {
    expect(findMaterial("isopor")?.name).toBe("Isopor (EPS)");
    expect(findMaterial("lampada")?.name).toBe("Lâmpadas");
    expect(findMaterial("remedio")?.name).toBe("Medicamentos");
    expect(findMaterial("tetra pak")?.name).toBe("Embalagem Longa Vida (Tetra Pak)");
    expect(findMaterial("fralda")?.name).toBe("Fraldas e Absorventes");
    expect(findMaterial("mascara")?.name).toBe("Máscaras Descartáveis");
    expect(findMaterial("sofa")?.name).toBe("Móveis e Volumosos");
    expect(findMaterial("entulho")?.name).toBe("Entulho e Resíduos de Construção");
    expect(findMaterial("capsula de cafe")?.name).toBe("Cápsulas de Café");
  });

  it("encontra por sinônimo", () => {
    expect(findMaterial("pet")?.name).toBe("Plástico");
    expect(findMaterial("garrafa pet")?.name).toBe("Plástico");
    expect(findMaterial("sacola")?.name).toBe("Plástico");
  });

  it("encontra por exemplo", () => {
    expect(findMaterial("celular")?.name).toBe("Eletrônico");
  });

  it("encontra dentro das listas de recicláveis/não-recicláveis", () => {
    expect(findMaterial("cobre")?.name).toBe("Metal");
    expect(findMaterial("tomada")?.name).toBe("Plástico");
  });

  it("prioriza o sinônimo exato sobre referências cruzadas nas listas", () => {
    // "pilha" aparece em nonRecyclables do metal, mas tem material dedicado
    expect(findMaterial("pilha")?.name).toBe("Pilhas e Baterias");
    expect(findMaterial("bateria")?.name).toBe("Pilhas e Baterias");
  });

  it("tolera erros de digitação (Levenshtein)", () => {
    expect(findMaterial("platico")?.name).toBe("Plástico");
    expect(findMaterial("garafa")?.name).toBe("Vidro");
  });

  it("retorna null para termo desconhecido", () => {
    expect(findMaterial("xyzqualquercoisa")).toBeNull();
  });

  it("retorna null para termo vazio ou só espaços", () => {
    expect(findMaterial("")).toBeNull();
    expect(findMaterial("   ")).toBeNull();
  });
});

describe("listMaterials", () => {
  it("retorna um atalho para cada material", () => {
    expect(listMaterials()).toHaveLength(Object.keys(materials).length);
  });

  it("expõe key e name de cada material", () => {
    for (const { key, name } of listMaterials()) {
      expect(materials[key]).toBeDefined();
      expect(materials[key].name).toBe(name);
    }
  });

  it("cada key gerado é encontrável pela busca", () => {
    for (const { key, name } of listMaterials()) {
      expect(findMaterial(key)?.name).toBe(name);
    }
  });
});

describe("getMaterialColor", () => {
  it("retorna o conjunto de classes para uma cor conhecida", () => {
    const blue = getMaterialColor("blue");
    expect(blue.bg).toBe("bg-blue-50");
    expect(blue.text).toBe("text-blue-600");
    expect(blue.icon).toContain("blue");
  });

  it("faz fallback para verde quando a cor é desconhecida", () => {
    expect(getMaterialColor("inexistente")).toEqual(getMaterialColor("green"));
  });

  it("cobre todas as cores usadas pelos materiais", () => {
    for (const material of Object.values(materials)) {
      const colors = getMaterialColor(material.color);
      // fallback retorna verde; garante que a cor do material está mapeada
      if (material.color !== "green") {
        expect(colors).not.toEqual(getMaterialColor("inexistente"));
      }
    }
  });
});
