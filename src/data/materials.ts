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
  }
};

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
    }
  };

  return colors[color] || colors.green;
}
