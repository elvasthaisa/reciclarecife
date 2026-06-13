export interface Material {
  name: string;
  recyclable: boolean;
  color: string;
  description: string;
  instructions: string[];
  examples: string[];
  recyclables?: string[];
  nonRecyclables?: string[];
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
    ]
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
    ]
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
    ]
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
    ]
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
    examples: ["Restos de frutas e vegetais", "Cascas de ovo", "Borra de café", "Folhas secas"]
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
    examples: ["Celulares", "Computadores", "Pilhas", "Baterias", "Eletrodomésticos pequenos"]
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
    examples: ["Pilhas alcalinas", "Baterias de celular", "Baterias de laptop", "Baterias de carro"]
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
    examples: ["Óleo de fritura", "Óleo vegetal usado"]
  }
};

export function findMaterial(term: string): Material | null {
  const normalizedTerm = term.toLowerCase().trim();

  // Busca exata
  if (materials[normalizedTerm]) {
    return materials[normalizedTerm];
  }

  // Busca parcial
  for (const [key, material] of Object.entries(materials)) {
    if (
      key.includes(normalizedTerm) ||
      material.name.toLowerCase().includes(normalizedTerm) ||
      material.examples.some(ex => ex.toLowerCase().includes(normalizedTerm))
    ) {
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
