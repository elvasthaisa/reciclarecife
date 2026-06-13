export interface Material {
  name: string;
  recyclable: boolean;
  color: string;
  description: string;
  instructions: string[];
  examples: string[];
  recyclables?: string[];
  nonRecyclables?: string[];
  synonyms?: string[];
}

export const materials: Record<string, Material> = {
  papel: {
    name: "Papel e Papelão",
    recyclable: true,
    color: "blue",
    description: "Papel e papelão são altamente recicláveis e devem ser descartados limpos e secos.",
    instructions: [
      "Remova clips, grampos e fitas adesivas",
      "Mantenha o papel limpo e seco",
      "Não amasse o papel, mantenha-o liso",
      "Separe papéis engordurados (não são recicláveis)"
    ],
    examples: ["Jornais", "Revistas", "Caixas de papelão", "Cadernos", "Papel de escritório"],
    recyclables: [
      "Jornais",
      "Revistas",
      "Caixas",
      "Papelão",
      "Papel de fax",
      "Formulários de computador",
      "Folhas de caderno",
      "Cartolinas",
      "Cartões",
      "Envelopes",
      "Fotocópias",
      "Folhetos e impressos em geral"
    ],
    nonRecyclables: [
      "Adesivos",
      "Etiquetas",
      "Fita crepe",
      "Papel carbono",
      "Fotografias",
      "Papel toalha",
      "Papel higiênico",
      "Papéis e guardanapos engordurados",
      "Papéis metalizados",
      "Papéis celofane",
      "Papéis parafinados",
      "Papéis plastificados"
    ],
    synonyms: ["papelao", "caixa", "jornal", "revista", "caderno", "folha", "envelope"]
  },
  vidro: {
    name: "Vidro",
    recyclable: true,
    color: "green",
    description: "O vidro é 100% reciclável e pode ser reciclado infinitas vezes sem perder qualidade.",
    instructions: [
      "Lave as embalagens antes de descartar",
      "Remova tampas e rótulos quando possível",
      "Não misture vidros diferentes (como espelhos ou vidros temperados)",
      "Cuidado com vidros quebrados - embale adequadamente"
    ],
    examples: ["Garrafas", "Potes", "Frascos", "Embalagens de alimentos"],
    recyclables: [
      "Tampas",
      "Potes",
      "Frascos",
      "Garrafas de bebidas",
      "Copos",
      "Embalagens"
    ],
    nonRecyclables: [
      "Espelhos",
      "Cristal",
      "Ampolas de medicamentos",
      "Cerâmicas",
      "Louças",
      "Lâmpadas",
      "Vidros temperados planos",
      "Óculos",
      "Tubos de TV e monitores",
    ],
    synonyms: ["caco", "garrafa de vidro", "espelho", "pote de vidro", "frasco"]
  },
  plastico: {
    name: "Plástico",
    recyclable: true,
    color: "red",
    description: "Muitos tipos de plástico são recicláveis. Verifique o símbolo de reciclagem na embalagem.",
    instructions: [
      "Lave e seque as embalagens",
      "Remova rótulos quando possível",
      "Verifique o número de identificação do plástico (1-7)",
      "Amasse garrafas PET para economizar espaço"
    ],
    examples: ["Garrafas PET", "Embalagens de produtos de limpeza", "Potes", "Sacolas plásticas", "Tampas"],
    recyclables: [
      "Tampas",
      "Potes de alimentos",
      "Frascos",
      "Utilidades domésticas",
      "Embalagens de refrigerante",
      "Garrafas de água mineral",
      "Recipientes para produtos de higiene e limpeza",
      "PVC",
      "Tubos e conexões",
      "Sacos plásticos em geral",
      "Peças de brinquedos",
      "Engradados de bebidas",
      "Baldes"
    ],
    nonRecyclables: [
      "Cabos de panela",
      "Tomadas",
      "Isopor",
      "Adesivos",
      "Espuma",
      "Teclados de computador",
      "Acrílicos"
    ],
    synonyms: ["pet", "garrafa pet", "copo descartavel", "sacola", "saco plastico", "sacola de plastico", "embalagem"]
  },
  metal: {
    name: "Metal",
    recyclable: true,
    color: "yellow",
    description: "Metais como alumínio e aço são altamente recicláveis e economizam energia na produção.",
    instructions: [
      "Lave as latas antes de descartar",
      "Amasse latas de alumínio para economizar espaço",
      "Separe tampas metálicas",
      "Metais podem ser misturados na coleta seletiva"
    ],
    examples: ["Latas de alumínio", "Latas de aço", "Tampas metálicas", "Embalagens metálicas", "Arames"],
    recyclables: [
      "Latas de alumínio",
      "Latas de aço",
      "Tampas de metal",
      "Embalagens metálicas",
      "Arames",
      "Pregos e parafusos",
      "Cobre",
      "Ferragens",
      "Esquadrias",
      "Panelas sem cabo",
      "Ferramentas"
    ],
    nonRecyclables: [
      "Clipes",
      "Grampos",
      "Esponjas de aço",
      "Latas de tinta",
      "Latas de verniz",
      "Latas de solvente",
      "Latas de inseticidas",
      "Aerossóis",
      "Pilhas e baterias",
    ],
    synonyms: ["lata", "latinha", "aluminio", "aco", "tampa de metal", "arame"]
  },
  organico: {
    name: "Orgânico",
    recyclable: false,
    color: "brown",
    description: "Resíduos orgânicos podem ser compostados para produzir adubo natural.",
    instructions: [
      "Separe restos de alimentos",
      "Considere fazer compostagem doméstica",
      "Não misture com materiais recicláveis",
      "Use para adubo ou descarte no lixo orgânico"
    ],
    examples: ["Restos de frutas e vegetais", "Cascas de ovo", "Borra de café", "Folhas secas"],
    synonyms: ["resto de comida", "casca", "compostagem", "adubo", "lixo organico"]
  },
  eletronico: {
    name: "Eletrônico",
    recyclable: true,
    color: "purple",
    description: "Lixo eletrônico requer descarte especial devido a componentes tóxicos.",
    instructions: [
      "Não descarte no lixo comum",
      "Procure pontos de coleta especializados",
      "Apague dados pessoais antes de descartar",
      "Considere doação se ainda funcionar"
    ],
    examples: ["Celulares", "Computadores", "Pilhas", "Baterias", "Eletrodomésticos pequenos"],
    synonyms: ["eletronico", "lixo eletronico", "celular", "computador", "notebook", "carregador", "cabo", "eletrodomestico", "fone de ouvido", "headphone"]
  },
  bateria: {
    name: "Pilhas e Baterias",
    recyclable: true,
    color: "orange",
    description: "Pilhas e baterias contêm metais pesados e devem ter descarte especial.",
    instructions: [
      "NUNCA descarte no lixo comum",
      "Leve para pontos de coleta especializados",
      "Farmácias e supermercados geralmente aceitam",
      "Isole os terminais com fita adesiva"
    ],
    examples: ["Pilhas alcalinas", "Baterias de celular", "Baterias de laptop", "Baterias de carro"],
    synonyms: ["pilha", "bateria", "pilha alcalina", "bateria de celular"]
  },
  oleo: {
    name: "Óleo de Cozinha",
    recyclable: true,
    color: "amber",
    description: "Óleo de cozinha usado pode ser reciclado para produzir biodiesel e sabão.",
    instructions: [
      "NUNCA descarte na pia ou ralo",
      "Armazene em garrafa PET",
      "Leve para pontos de coleta específicos",
      "1 litro de óleo contamina 1 milhão de litros de água"
    ],
    examples: ["Óleo de fritura", "Óleo vegetal usado"],
    synonyms: ["oleo", "oleo de fritura", "oleo usado", "gordura", "oleo vegetal"]
  },
  isopor: {
    name: "Isopor (EPS)",
    recyclable: false,
    color: "cyan",
    description: "O isopor é tecnicamente reciclável, mas raramente aceito na coleta seletiva comum. Procure pontos específicos.",
    instructions: [
      "Mantenha limpo e seco",
      "Verifique se há ponto de coleta específico que aceite EPS",
      "Não recicla na coleta seletiva convencional",
      "Reduza o uso optando por alternativas reutilizáveis"
    ],
    examples: ["Bandejas de isopor", "Caixas térmicas", "Embalagens de eletrônicos", "Copos de isopor"],
    synonyms: ["isopor", "eps", "poliestireno", "bandeja de isopor", "caixa termica"]
  },
  lampada: {
    name: "Lâmpadas",
    recyclable: true,
    color: "teal",
    description: "Lâmpadas fluorescentes contêm mercúrio e exigem descarte especial. Nunca jogue no lixo comum.",
    instructions: [
      "Não descarte no lixo comum",
      "Leve a pontos de coleta específicos (lojas e ecopontos)",
      "Transporte com cuidado para não quebrar",
      "Lâmpadas fluorescentes contêm mercúrio (tóxico)"
    ],
    examples: ["Lâmpadas fluorescentes", "Lâmpadas LED", "Lâmpadas incandescentes"],
    synonyms: ["lampada", "lampada fluorescente", "lampada led", "fluorescente"]
  },
  medicamento: {
    name: "Medicamentos",
    recyclable: false,
    color: "pink",
    description: "Medicamentos vencidos exigem logística reversa. Devolva em farmácias que fazem a coleta.",
    instructions: [
      "Nunca descarte no lixo comum, na pia ou no vaso",
      "Leve a farmácias que possuem coleta de medicamentos",
      "Mantenha na embalagem original quando possível",
      "Separe a embalagem de papel/plástico para a reciclagem"
    ],
    examples: ["Remédios vencidos", "Comprimidos", "Xaropes", "Pomadas"],
    synonyms: ["medicamento", "remedio", "remedio vencido", "comprimido", "xarope"]
  },
  longavida: {
    name: "Embalagem Longa Vida (Tetra Pak)",
    recyclable: true,
    color: "blue",
    description: "As embalagens longa vida são recicláveis, mas exigem separação por serem feitas de papel, plástico e alumínio.",
    instructions: [
      "Esvazie e enxágue a embalagem",
      "Deixe secar antes de descartar",
      "Amasse para economizar espaço",
      "Descarte na coleta seletiva"
    ],
    examples: ["Caixas de leite", "Caixas de suco", "Embalagens de creme de leite"],
    synonyms: ["longa vida", "tetra pak", "tetrapak", "caixa de leite", "caixa de suco"]
  },
  volumoso: {
    name: "Móveis e Volumosos",
    recyclable: false,
    color: "stone",
    description: "Móveis e objetos grandes devem ser levados às EcoEstações, que recebem resíduos volumosos.",
    instructions: [
      "Leve às EcoEstações da EMLURB",
      "Não descarte em terrenos baldios ou vias públicas",
      "Considere doação se o item ainda for útil",
      "Desmonte quando possível para facilitar o transporte"
    ],
    examples: ["Sofás", "Colchões", "Armários", "Mesas", "Cadeiras"],
    synonyms: ["movel", "moveis", "volumoso", "sofa", "colchao", "armario"]
  },
  entulho: {
    name: "Entulho e Resíduos de Construção",
    recyclable: false,
    color: "stone",
    description: "Restos de obra devem ser destinados a ecopontos ou EcoEstações que recebem entulho.",
    instructions: [
      "Leve a ecopontos ou EcoEstações que aceitam entulho",
      "Não descarte em vias públicas ou terrenos baldios",
      "Separe materiais reaproveitáveis quando possível",
      "Para grandes volumes, contrate caçamba licenciada"
    ],
    examples: ["Restos de tijolo", "Cimento", "Azulejos", "Telhas", "Restos de reforma"],
    synonyms: ["entulho", "resto de obra", "construcao", "tijolo", "cimento", "calica"]
  },
  capsula: {
    name: "Cápsulas de Café",
    recyclable: true,
    color: "brown",
    description: "Cápsulas de café podem ser recicladas em programas específicos das próprias marcas.",
    instructions: [
      "Separe o pó de café (orgânico) do invólucro",
      "Verifique programas de logística reversa da marca",
      "Considere cápsulas reutilizáveis",
      "Não descarte na coleta seletiva comum sem separar"
    ],
    examples: ["Cápsulas de alumínio", "Cápsulas plásticas de café"],
    synonyms: ["capsula", "capsula de cafe", "nespresso", "dolce gusto"]
  },
  fralda: {
    name: "Fraldas e Absorventes",
    recyclable: false,
    color: "gray",
    description: "Fraldas e absorventes são rejeitos: não são recicláveis e devem ir no lixo comum.",
    instructions: [
      "Embale em saco plástico fechado antes de descartar",
      "Descarte no lixo comum (rejeito)",
      "Não misture com a coleta seletiva",
      "Nunca jogue no vaso sanitário"
    ],
    examples: ["Fraldas descartáveis", "Absorventes", "Protetores de incontinência"],
    synonyms: ["fralda", "absorvente", "fralda descartavel", "fralda geriatrica"]
  },
  mascara: {
    name: "Máscaras Descartáveis",
    recyclable: false,
    color: "gray",
    description: "Máscaras descartáveis são rejeitos e devem ir no lixo comum, por questões sanitárias.",
    instructions: [
      "Embale em saco plástico fechado",
      "Descarte no lixo comum (rejeito)",
      "Nunca descarte na coleta seletiva",
      "Considere máscaras reutilizáveis para reduzir resíduos"
    ],
    examples: ["Máscaras cirúrgicas", "Máscaras descartáveis", "Máscaras PFF2"],
    synonyms: ["mascara", "mascara descartavel", "mascara cirurgica", "pff2"]
  }
};

// Lista os materiais como atalhos (chave da busca + nome exibido).
export function listMaterials(): { key: string; name: string }[] {
  return Object.entries(materials).map(([key, material]) => ({ key, name: material.name }));
}

// Normaliza texto para busca: remove acentos, caixa e espaços extras.
export function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

// Distância de edição (Levenshtein) entre duas palavras.
function levenshtein(a: string, b: string): number {
  const rows = a.length + 1;
  const cols = b.length + 1;
  const dist = Array.from({ length: rows }, () => new Array<number>(cols).fill(0));

  for (let i = 0; i < rows; i++) dist[i][0] = i;
  for (let j = 0; j < cols; j++) dist[0][j] = j;

  for (let i = 1; i < rows; i++) {
    for (let j = 1; j < cols; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dist[i][j] = Math.min(
        dist[i - 1][j] + 1,      // remoção
        dist[i][j - 1] + 1,      // inserção
        dist[i - 1][j - 1] + cost // substituição
      );
    }
  }

  return dist[rows - 1][cols - 1];
}

export function findMaterial(term: string): Material | null {
  const query = normalize(term);
  if (!query) return null;

  const entries = Object.entries(materials);

  // Campos de identidade (descrevem o próprio material) vs. listas
  // (recicláveis/não-recicláveis costumam citar outras categorias).
  const identityFields = (key: string, material: Material) =>
    [key, material.name, ...(material.synonyms ?? []), ...material.examples].map(normalize);
  const listFields = (material: Material) =>
    [...(material.recyclables ?? []), ...(material.nonRecyclables ?? [])].map(normalize);

  // 1) Match exato pela chave (normalizada)
  for (const [key, material] of entries) {
    if (normalize(key) === query) return material;
  }

  // 2) Match exato nos campos de identidade (ex.: sinônimo "pilha")
  for (const [key, material] of entries) {
    if (identityFields(key, material).some(item => item === query)) return material;
  }

  // 3) Match parcial nos campos de identidade
  for (const [key, material] of entries) {
    if (identityFields(key, material).some(item => item.includes(query) || query.includes(item))) {
      return material;
    }
  }

  // 4) Match parcial nas listas de recicláveis/não-recicláveis
  for (const [, material] of entries) {
    if (listFields(material).some(item => item.includes(query) || query.includes(item))) {
      return material;
    }
  }

  // 5) Tolerância a erro de digitação (Levenshtein por palavra)
  for (const [key, material] of entries) {
    const tokens = identityFields(key, material).flatMap(value => value.split(" "));
    if (tokens.some(token => token.length >= 5 && levenshtein(token, query) <= 2)) {
      return material;
    }
  }

  return null;
}

export function getMaterialColor(color: string): { bg: string; text: string; icon: string } {
  const colors: Record<string, { bg: string; text: string; icon: string }> = {
    blue: {
      bg: "bg-blue-50",
      text: "text-blue-600",
      icon: "bg-gradient-to-br from-blue-500 to-blue-600"
    },
    green: {
      bg: "bg-green-50",
      text: "text-green-600",
      icon: "bg-gradient-to-br from-green-500 to-green-600"
    },
    red: {
      bg: "bg-red-50",
      text: "text-red-600",
      icon: "bg-gradient-to-br from-red-500 to-red-600"
    },
    yellow: {
      bg: "bg-yellow-50",
      text: "text-yellow-600",
      icon: "bg-gradient-to-br from-yellow-500 to-yellow-600"
    },
    brown: {
      bg: "bg-amber-50",
      text: "text-amber-700",
      icon: "bg-gradient-to-br from-amber-600 to-amber-700"
    },
    purple: {
      bg: "bg-purple-50",
      text: "text-purple-600",
      icon: "bg-gradient-to-br from-purple-500 to-purple-600"
    },
    orange: {
      bg: "bg-orange-50",
      text: "text-orange-600",
      icon: "bg-gradient-to-br from-orange-500 to-orange-600"
    },
    amber: {
      bg: "bg-amber-50",
      text: "text-amber-600",
      icon: "bg-gradient-to-br from-amber-500 to-yellow-600"
    },
    cyan: {
      bg: "bg-cyan-50",
      text: "text-cyan-600",
      icon: "bg-gradient-to-br from-cyan-500 to-cyan-600"
    },
    teal: {
      bg: "bg-teal-50",
      text: "text-teal-600",
      icon: "bg-gradient-to-br from-teal-500 to-teal-600"
    },
    pink: {
      bg: "bg-pink-50",
      text: "text-pink-600",
      icon: "bg-gradient-to-br from-pink-500 to-pink-600"
    },
    stone: {
      bg: "bg-stone-100",
      text: "text-stone-600",
      icon: "bg-gradient-to-br from-stone-500 to-stone-600"
    },
    gray: {
      bg: "bg-gray-100",
      text: "text-gray-600",
      icon: "bg-gradient-to-br from-gray-500 to-gray-600"
    }
  };

  return colors[color] || colors.green;
}
